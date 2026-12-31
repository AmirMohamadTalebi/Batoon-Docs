# نمونهٔ آفلاین: سفارش آزمایشی با دکمه‌های نسخه‌دار

ربات یک پیش‌نویس با تعداد ۱ می‌سازد. کاربر می‌تواند تعداد را به ۲ تغییر دهد، دوباره منو را باز کند، لغو کند یا یک پیش‌نویس تازه را تأیید کند. دکمه‌های منوی قبلی نباید پیش‌نویس تازه را تغییر دهند. این نمونه یک تمرین کنترل نسخهٔ وضعیت گفتگو در Batoon 1.0.2 است، نه ثبت سفارش یا انجام پرداخت واقعی.

کد را با نام order_demo.py در پوشهٔ پروژه ذخیره کنید و با پایتون محیط نصب‌شده اجرا کنید. تابع run_demo به‌طور پیش‌فرض بله و حافظه را استفاده می‌کند؛ در آزمون، تلگرام، SQLite با مسیر موقت و پاسخ ازدست‌رفته نیز بررسی می‌شوند. تمام شناسه‌ها، پیام‌ها و پاسخ‌های HTTP ساختگی‌اند. در محیط واقعی مجوز کاربر، تعلق گفتگو و پیامِ فعال را جداگانه بررسی کنید؛ شمارهٔ بازبینی جایگزین احراز هویت نیست.

```python
import asyncio
import json

import batoon as bt
import httpx

CHAT_ID, USER_ID = 42, 7
CHAT = {"id": CHAT_ID, "type": "private"}
USER = {"id": USER_ID, "first_name": "کاربر آزمایشی", "is_bot": False}
BOT = {"id": 9000, "first_name": "بازو", "is_bot": True}


def build_app(bot, store, outcomes):
    app = bt.App(bot, state_store=store)
    active_message_id = None

    def allowed(message, actor):
        return (
            message is not None
            and message.chat.type == "private"
            and message.chat.id == CHAT_ID
            and actor is not None and type(actor.id) is int
            and actor.id == USER_ID and actor.is_bot is False
        )

    async def show_menu(message, draft):
        nonlocal active_message_id
        quantity = draft.snapshot.data.get("quantity")
        if type(quantity) is not int or quantity not in (1, 2):
            outcomes.append("invalid_draft")
            return False
        codec = bt.CallbackRevision("order", revision=draft.revision, minimum=0, maximum=3)
        keyboard = bt.InlineKeyboard(
            bt.InlineRow(
                bt.InlineButton.callback("تعداد ۱", codec.encode(1)),
                bt.InlineButton.callback("تعداد ۲", codec.encode(2)),
            ),
            bt.InlineRow(
                bt.InlineButton.callback("تأیید", codec.encode(3)),
                bt.InlineButton.callback("لغو", codec.encode(0)),
            ),
        )
        try:
            sent = await message.answer(f"تعداد سفارش آزمایشی: {quantity}", reply_markup=keyboard)
        except bt.BatoonError:
            # نتیجهٔ شبکه نامشخص است؛ نسخهٔ ثبت‌شدهٔ محلی را به عقب برنمی‌گردانیم.
            outcomes.append("menu_unknown")
            return False
        active_message_id = sent.message_id
        outcomes.append("menu_sent")
        return True

    @app.command("order")
    async def open_order(message):
        if not allowed(message, message.sender):
            return
        draft = await app.state_for(message).open_revisioned("draft", data={"quantity": 1})
        if draft is None:
            outcomes.append("other_stage")
            return
        outcomes.append("created" if draft.created else "resumed")
        await show_menu(message, draft)

    @app.callback_group("order")
    async def act(callback, _suffix):
        nonlocal active_message_id
        attached = callback.message
        if not allowed(attached, callback.sender):
            outcomes.append("denied_actor")
            await callback.answer("دسترسی ندارید")
            return
        if attached.message_id != active_message_id:
            outcomes.append("stale_target")
            await callback.answer("دکمه قدیمی است")
            return
        token = bt.CallbackRevision.inspect(callback.data, namespace="order", minimum=0, maximum=3)
        if token is None:
            outcomes.append("invalid_selection")
            await callback.answer("انتخاب نامعتبر است")
            return
        state = app.state_for(callback)
        if token.value in (1, 2):
            # تغییر معتبر در همان عملیات اتمی، نسخهٔ تازه تولید می‌کند.
            draft = await state.revise_draft("draft", revision=token.revision,
                                            data={"quantity": token.value})
            if draft is None:
                outcomes.append("stale_revision")
                await callback.answer("منو قدیمی است")
                return
            outcomes.append("edited")
            sent = await show_menu(attached, draft)
            await callback.answer("تغییر ثبت شد" if sent else "تغییر ثبت شد؛ دوباره منو را باز کنید")
            return
        guard = {"revision": token.revision}
        if token.value == 3:
            ok = await state.transition_match("draft", "confirmed", expected_data=guard)
            action = "confirmed"
        else:
            ok = await state.clear_match("draft", expected_data=guard)
            action = "cancelled"
        if ok:
            active_message_id = None
        outcomes.append(action if ok else "stale_revision")
        await callback.answer("انجام شد" if ok else "منو قدیمی است")

    return app


async def run_demo(platform="bale", store=None, *, lose_menu_response=False):
    if store is None:
        store = bt.MemoryStateStore()
    outcomes, requests, menus = [], [], []
    lose_next = False

    def fake_api(request):
        nonlocal lose_next
        method = request.url.path.rsplit("/", 1)[-1]
        body = json.loads(request.content)
        requests.append((method, body))
        if method == "sendMessage":
            if lose_next:
                lose_next = False
                raise httpx.ReadTimeout("synthetic response lost", request=request)
            message = {"message_id": 100 + len(menus), "date": 12,
                       "chat": CHAT, "from": BOT, "text": body["text"]}
            menus.append((message, body["reply_markup"]))
            result = message
        elif method == "answerCallbackQuery":
            result = True
        else:
            raise AssertionError(f"Unexpected synthetic operation: {method}")
        return httpx.Response(200, json={"ok": True, "result": result})

    async with httpx.AsyncClient(transport=httpx.MockTransport(fake_api), trust_env=False) as http:
        app = build_app(bt.Bot("SYNTHETIC_ONLY", platform=platform, http_client=http), store, outcomes)

        async def open_order(index):
            await app.dispatch({"update_id": index, "message": {
                "message_id": index, "date": 12, "chat": CHAT, "from": USER, "text": "/order",
            }})

        async def click(index, menu, action, *, source=None, actor=USER):
            message, markup = menu
            if source is not None:
                _, markup = source
            buttons = {int(button["callback_data"].rsplit(":", 1)[1]): button["callback_data"]
                       for row in markup["inline_keyboard"] for button in row}
            await app.dispatch({"update_id": index, "callback_query": {
                "id": f"click-{index}", "from": actor, "message": message, "data": buttons[action],
            }})

        await open_order(1)
        first = menus[-1]
        lose_next = lose_menu_response
        await click(2, first, 2)  # تعداد از ۱ به ۲
        edited = await app.state_for_ids(CHAT_ID, USER_ID).get()
        current = menus[-1]
        # حتی اگر دادهٔ دکمهٔ قدیمی روی پیام فعال قرار گیرد، گارد نسخه ردش می‌کند.
        await click(3, current, 3, source=first)
        await click(4, current, 0, source=first)
        await click(5, current, 3, actor={**USER, "id": 8})
        await open_order(6)  # همان مقدار ۲، همان نسخهٔ تازه
        resumed = menus[-1]
        await click(7, resumed, 0)
        await open_order(8)  # پیش‌نویس تازه با مقدار ۱
        last = menus[-1]
        await click(9, last, 3)
        final = await app.state_for_ids(CHAT_ID, USER_ID).get()

    return outcomes, requests, menus, edited, final


if __name__ == "__main__":
    events, _, _, edited, final = asyncio.run(run_demo())
    print(events)
    print("تعداد پس از ویرایش:", edited.data["quantity"])
    print("وضعیت نهایی محلی:", final.state)
```

## نتیجهٔ تمرین

مقدار تعداد پس از ویرایش ۲ است؛ کلیک‌های قدیمی یا بازیگر دیگر ثبت سفارش را تغییر نمی‌دهند. درخواست دوبارهٔ /order همان پیش‌نویس محلی را نشان می‌دهد. بعد از لغو و ایجاد پیش‌نویس جدید، وضعیت نهایی محلی confirmed با تعداد ۱ است. در آزمون پاسخ ازدست‌رفته، تغییر ثبت‌شدهٔ محلی به عقب برنمی‌گردد و منو خودکار دوباره ارسال نمی‌شود؛ کاربر آگاهانه آن را باز می‌کند. عبارت confirmed در این مثال فقط حالت محلی است، نه تأیید سفارش در سرویس خارجی. [محدودیت‌های ذخیرهٔ وضعیت](../state-data.md) · [دکمه و callback](../callbacks.md)
