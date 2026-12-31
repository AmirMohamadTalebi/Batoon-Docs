# نمونهٔ آفلاین: انتخاب زبانِ ماندگار ربات

> این مثال برای **Batoon 1.0.2** است و از `LocaleCatalog.render` و `InlineMenuBinding.allowed_values` استفاده می‌کند. نسخهٔ نصب‌شدهٔ خود را پیش از اجرای نمونه بررسی کنید.

ربات پشتیبانی دوزبانه‌ای را در نظر بگیرید: کاربر با `/language` فارسی یا English را انتخاب می‌کند، سپس `/hello` به زبان انتخاب‌شده جواب می‌دهد؛ حتی اگر برنامه بسته و دوباره اجرا شود. برچسب‌ها برای نمایش‌اند، شناسه‌های قدیمی کلیک نباید انتخاب تازه را تغییر دهند، و زبان هر کاربر خصوصی جداگانه نگه‌داری می‌شود.

منطق ربات در تابع `build_app` است؛ بقیهٔ کد فقط شبیه‌سازی و آزمون آفلاین آن است. کد را با نام `language_demo.py` ذخیره کنید و با همان پایتون محیطِ نسخهٔ 1.0.2 اجرا کنید. برنامۀ زیر به حساب بله/تلگرام یا توکن واقعی نیاز ندارد: همهٔ درخواست‌ها ساختگی‌اند و فایل SQLite در پوشهٔ موقت ساخته می‌شود. برای توضیح بیشتر، [LocaleCatalog و مسیرها](../routing.md) و [ذخیرهٔ وضعیت گفتگو](../state-data.md) را ببینید.

```python
import asyncio
import json
from pathlib import Path
from tempfile import TemporaryDirectory

import batoon as bt
import httpx

CATALOG = bt.LocaleCatalog({
    "en": {"hello": "Hello {name}!", "choose": "Choose a language.", "saved": "Language saved."},
    "fa": {"hello": "سلام {name}!", "choose": "زبان را انتخاب کنید.", "saved": "زبان ذخیره شد."},
}, default="en")
LANGUAGES = {5: "fa", 91: "en"}
STAGE = "language-settings"


def language_of(record):
    if record is None:
        return "en"
    value = record.data.get("language")
    return value if value in ("fa", "en") else "en"


def allowed(message, actor):
    return (
        message is not None and actor is not None and actor.is_bot is False
        and type(actor.id) is int and actor.id > 0
        and message.chat.type == "private" and message.chat.id == actor.id
        and message.raw.get("message_thread_id") is None
        and message.raw.get("sender_chat") is None
    )


def build_app(bot, path, platform):
    store = bt.SQLiteStateStore(path, project_key=f"language-demo-{platform}")
    app = bt.App(bot, state_store=store)

    @app.command("hello", filter=bt.filters.private)
    async def hello(message):
        if not allowed(message, message.sender):
            return
        state = app.state_for(message)
        language = language_of(await state.get())
        name = message.sender.first_name or "friend"
        await message.reply(CATALOG.render("hello", {"name": name}, language_code=language))

    @app.command("language", filter=bt.filters.private)
    async def menu(message):
        if not allowed(message, message.sender):
            return
        state = app.state_for(message)
        opened = await state.open_revisioned(STAGE, data={"language": "en", "menu_message_id": None})
        if opened is None:
            return
        language = language_of(opened.snapshot)
        # Invalidate the previous menu before making an external send.
        fresh = await state.revise_draft(STAGE, revision=opened.revision,
                                        data={"menu_message_id": None})
        if fresh is None:
            return
        codec = bt.CallbackRevision("lang", revision=fresh.revision, minimum=1, maximum=100)
        keyboard = bt.InlineKeyboard().row(
            bt.InlineButton.callback("فارسی", codec.encode(5)),
            bt.InlineButton.callback("English", codec.encode(91)),
        )
        try:
            sent = await message.reply(CATALOG.text("choose", language_code=language),
                                       reply_markup=keyboard)
        except (bt.NetworkError, bt.APIError, bt.ResponseError):
            # Delivery may have happened. Keep the menu inactive; don't automatically retry.
            return
        if type(sent.message_id) is not int or sent.message_id <= 0:
            return
        await state.update_match(STAGE, expected_data={"revision": fresh.revision, "menu_message_id": None},
                                 data={"menu_message_id": sent.message_id})

    @app.callback_group("lang")
    async def choose(callback, value):
        message, actor = callback.message, callback.sender
        if not allowed(message, actor):
            await callback.answer("Not available.")
            return
        state = app.state_for(callback)
        current = await state.get()
        if current is None or current.state != STAGE:
            await callback.answer("Open /language again.")
            return
        revision = current.data.get("revision")
        message_id = current.data.get("menu_message_id")
        if type(revision) is not int or type(message_id) is not int:
            await callback.answer("Open /language again.")
            return
        codec = bt.CallbackRevision("lang", revision=revision, minimum=1, maximum=100)
        binding = bt.InlineMenuBinding(
            bot, chat_id=actor.id, message_id=message_id, user_id=actor.id,
            codec=codec, allowed_values=(5, 91),
        )
        result = binding.decode(callback)
        if not result.ok:
            await callback.answer("Open /language again.")
            return

        language = LANGUAGES[result.value]
        saved = await state.revise_draft(STAGE, revision=revision,
                                        data={"language": language, "menu_message_id": None})
        if saved is None:
            await callback.answer("Open /language again.")
            return
        await callback.answer(CATALOG.text("saved", language_code=language))

    return app


async def run_demo(platform, path, *, lose_menu_response=False):
    requests, menus = [], []
    message_number = 100
    lose_next_menu = False

    def fake_api(request):
        nonlocal message_number, lose_next_menu
        method = request.url.path.rsplit("/", 1)[-1]
        payload = json.loads(request.content)
        requests.append((request.url.host, method, payload))
        if method == "answerCallbackQuery":
            result = True
        else:
            assert method == "sendMessage"
            message_number += 1
            result = {
                "message_id": message_number,
                "chat": {"id": payload["chat_id"], "type": "private"},
                "date": 1, "text": payload["text"],
                "from": {"id": 9000, "first_name": "Bot", "is_bot": True},
            }
            if "reply_markup" in payload:
                result["reply_markup"] = payload["reply_markup"]
                menus.append(result.copy())
                if lose_next_menu:
                    lose_next_menu = False
                    raise httpx.ReadError("Synthetic missing response", request=request)
        return httpx.Response(200, json={"ok": True, "result": result})

    async with httpx.AsyncClient(transport=httpx.MockTransport(fake_api), trust_env=False) as http:
        bot = bt.Bot("SYNTHETIC_ONLY", platform=platform, http_client=http)
        app = build_app(bot, path, platform)
        update_id = 0

        async def command(text, *, user=42, name="امیر"):
            nonlocal update_id
            update_id += 1
            await app.dispatch({"update_id": update_id, "message": {
                "message_id": update_id, "date": 1, "chat": {"id": user, "type": "private"},
                "from": {"id": user, "first_name": name, "is_bot": False}, "text": text,
            }})

        async def click(menu, data, *, user=42):
            nonlocal update_id
            update_id += 1
            await app.dispatch({"update_id": update_id, "callback_query": {
                "id": f"click-{update_id}", "data": data, "message": menu,
                "from": {"id": user, "first_name": "User", "is_bot": False},
            }})

        def selection(menu, column):
            return menu["reply_markup"]["inline_keyboard"][0][column]["callback_data"]

        def state_for_owner():
            return app.state_for_ids(42, 42)

        await command("/hello")
        assert await state_for_owner().get() is None
        await command("/language")
        old_menu = menus[-1]
        old_fa = selection(old_menu, 0)
        app = build_app(bot, path, platform)  # recreated app and store
        before = await state_for_owner().get()
        assert before.data["menu_message_id"] == old_menu["message_id"]
        undefined = old_fa.rsplit(":", 1)[0] + ":8"
        await click(old_menu, undefined)
        await click(old_menu, old_fa, user=99)
        assert await state_for_owner().get() == before
        await click(old_menu, old_fa)
        selected = await state_for_owner().get()
        assert selected.data["language"] == "fa" and selected.data["menu_message_id"] is None
        await click(old_menu, old_fa)
        assert await state_for_owner().get() == selected

        app = build_app(bot, path, platform)
        await command("/hello")
        await command("/hello", user=99, name="Other")
        assert await app.state_for_ids(99, 99).get() is None

        lose_next_menu = lose_menu_response
        await command("/language")
        if lose_menu_response:
            failed = menus[-1]
            # The synthetic server stored a menu but returned no receipt.
            await click(failed, selection(failed, 1))
            assert (await state_for_owner().get()).data["language"] == "fa"
            assert (await state_for_owner().get()).data["menu_message_id"] is None
            await command("/language")
        new_menu = menus[-1]
        await click(old_menu, selection(old_menu, 1))
        await click(new_menu, selection(new_menu, 1))
        app = build_app(bot, path, platform)
        await command("/hello")
        final = await state_for_owner().get()
        assert final.data["language"] == "en" and final.data["menu_message_id"] is None
    return requests, menus


async def main():
    with TemporaryDirectory() as folder:
        path = Path(folder) / "language.sqlite3"
        for platform in ("bale", "telegram"):
            calls, menus = await run_demo(platform, path, lose_menu_response=True)
            print(platform, "OK:", len(calls), "synthetic requests")


if __name__ == "__main__":
    asyncio.run(main())
```

- **موقع انتخاب:** کلیدهای ۵ و ۹۱ ثابت‌اند؛ عدد ۸ با وجود واقع‌شدن در بازهٔ ۱–۱۰۰، در فهرست مجاز نیست. `InlineMenuBinding` قبل از ذخیره مقصد، کاربر و revision را تطبیق می‌دهد. `revise_draft` همان revision را در یک نوشتن اتمی بررسی و عوض می‌کند؛ کلیک دوباره نمی‌تواند انتخاب جدید را پاک کند.
- **بعد از شروع دوباره:** زبان و شناسهٔ پیام فعال را از SQLite می‌خوانیم، نه حافظهٔ فرایند. اگر ارسال منو نتیجهٔ نامشخص داشته باشد، کلید منو فعال نمی‌شود؛ کاربر خودش با `/language` دوباره درخواست می‌دهد.
- **محدوده:** این تمرین برای گفتگوی خصوصی عادی بدون تاپیک است. برای منوی مشترک گروه، وب‌هوک، هویت و مجوز واقعی سیاست جدا لازم است. revision یا دادهٔ callback راز و جایگزین احراز نیست. در برنامهٔ واقعی کلید ثابت و جداگانهٔ هر **حساب بازو** را بدهید، پایگاه داده را محافظت کنید و نام خام کاربر را ذخیره نکنید. کد نمونه بدون parse mode متن می‌فرستد؛ برای تغییر به HTML/Markdown، escaping مناسب لازم است.
- **تفاوت بسترها:** دو App جدا، کلیدهای ذخیرهٔ جدا و میزبان mock جدا دارند. `Message.reply` قالب نقل پاسخ بله را به `reply_to_message_id` و تلگرام را به `reply_parameters` تبدیل می‌کند. هیچ شناسه یا وضعیت بین سرویس‌ها منتقل نمی‌شود. موفق‌بودن ثبت زبان و موفق‌بودن پاسخ کلیک دو عمل جدا هستند؛ قطع پاسخ شبکه ذخیرهٔ انجام‌شده را برنمی‌گرداند. پاسخ موفق محلی callback به‌معنی دیده‌شدن پیام در تمام کلاینت‌ها نیست.

[قابلیت‌های نسخهٔ 1.0.2](../b3-preview.md) · [مقایسهٔ بله و تلگرام](../telegram-comparison.md)
