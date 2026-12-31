# نمونهٔ آفلاین: پیش‌نویس تغییرپذیر بعد از راه‌اندازی دوباره

این تمرین در Batoon 1.0.0b2 معرفی شد و با 1.0.2 نیز آزموده شده است و روی بله و تلگرام با دادهٔ ساختگی اجرا می‌شود. کاربر در گفتگوی خصوصی `/draft` می‌فرستد، دسته و تعداد را پر می‌کند و می‌تواند با `/edit` تعداد را دوباره وارد کند، بدون از دست دادن دسته. `/cancel` فقط همان نسخهٔ پیش‌نویس را حذف می‌کند. فایل را مثلاً `draft_demo.py` بنامید و با پایتون محیط پروژه اجرا کنید. این نمونه سفارش ثبت نمی‌کند و دادهٔ شخصی یا توکن واقعی نمی‌خواند.

```python
import asyncio
import json
from pathlib import Path
from tempfile import TemporaryDirectory

import batoon as bt
import httpx

SCHEMA_VERSION = 1
STAGE = "support-draft"
SCHEMA = bt.FormSchema({
    "category": bt.FormField.choice(("فنی", "حساب")),
    "quantity": bt.FormField.integer(minimum=1, maximum=5, trim=True),
})
CHAT = {"id": 42, "type": "private"}
ACTOR = {"id": 7, "is_bot": False, "first_name": "کاربر نمونه"}
PROMPT = {"category": "دسته: فنی یا حساب؟", "quantity": "تعداد: ۱ تا ۵؟"}


def restore(snapshot):
    if snapshot.data.get("schema_version") != SCHEMA_VERSION:
        return None
    values = snapshot.data.get("form")
    if not isinstance(values, dict):
        return None
    try:
        return bt.FormDraft(SCHEMA, values=values)
    except (TypeError, ValueError):
        return None


def description(draft):
    if draft.next_key is not None:
        return PROMPT[draft.next_key]
    return f"پیش‌نویس کامل: {draft.values['category']} / {draft.values['quantity']}"


def build_app(http, db_path, platform):
    # برای حساب‌های واقعی، کلید ثابت جداگانهٔ هر حساب را قرار دهید.
    store = bt.SQLiteStateStore(db_path, project_key=f"support-demo-{platform}")
    bot = bt.Bot("SYNTHETIC_ONLY", http_client=http, platform=platform)
    app = bt.App(bot, state_store=store)

    @app.command("draft", filter=bt.filters.private)
    async def open_draft(message):
        state = app.state_for(message)
        opened = await state.open_revisioned(
            STAGE, data={"schema_version": SCHEMA_VERSION, "form": {}},
        )
        draft = restore(opened.snapshot) if opened is not None else None
        await message.reply(description(draft) if draft else "پیش‌نویس قابل خواندن نیست.")

    async def change(message, action):
        state = app.state_for(message)
        current = await state.get()
        if current is None or current.state != STAGE:
            await message.reply("ابتدا /draft را بفرستید.")
            return
        revision = current.data.get("revision")
        draft = restore(current)
        if draft is None or type(revision) is not int:
            await message.reply("پیش‌نویس قابل خواندن نیست.")
            return

        if action == "cancel":
            cleared = await state.clear_match(STAGE, expected_data={"revision": revision})
            await message.reply("لغو شد." if cleared else "پیش‌نویس تغییر کرده است.")
            return

        if action == "edit":
            if "quantity" not in draft.values:
                await message.reply(description(draft))
                return
            next_draft = draft.rewind("quantity")
        else:
            if draft.complete:
                await message.reply("فرم کامل است؛ برای تغییر /edit را بفرستید.")
                return
            step = draft.submit(message.text)
            if step.draft is None:
                await message.reply("ورودی معتبر نیست. " + description(draft))
                return
            next_draft = step.draft

        saved = await state.revise_draft(STAGE, revision=revision,
                                        data={"form": next_draft.values})
        await message.reply(description(next_draft) if saved else "پیش‌نویس تغییر کرده است.")

    @app.command("edit", filter=bt.filters.private)
    async def edit(message):
        await change(message, "edit")

    @app.command("cancel", filter=bt.filters.private)
    async def cancel(message):
        await change(message, "cancel")

    @app.on_message(bt.filters.private & bt.filters.ordinary_text)
    async def answer(message):
        await change(message, "answer")

    return app


async def check(platform, db_path):
    replies = []

    def fake(request):
        assert request.url.path.endswith("/sendMessage")
        text = json.loads(request.content)["text"]
        replies.append(text)
        return httpx.Response(200, json={"ok": True, "result": {
            "message_id": 100, "chat": CHAT, "date": 1, "text": text,
        }})

    async with httpx.AsyncClient(transport=httpx.MockTransport(fake), trust_env=False) as http:
        app = build_app(http, db_path, platform)
        state = app.state_for_ids(CHAT["id"], ACTOR["id"])
        events = ["/draft", "نامعتبر", "فنی", "/draft", "۱۰", "۲",
                  "۳", "/edit", "۴", "/cancel", "/draft"]
        for index, text in enumerate(events, 1):
            if index == 4:
                before_restart = await state.get()
                app = build_app(http, db_path, platform)
                state = app.state_for_ids(CHAT["id"], ACTOR["id"])
                assert await state.get() == before_restart
            await app.dispatch({"update_id": index, "message": {
                "message_id": index, "chat": CHAT, "date": 1, "from": ACTOR, "text": text,
            }})
            current = await state.get()
            if index in (3, 4, 5, 8):
                assert current.data["form"] == {"category": "فنی"}
            if index == 4:
                assert current == before_restart
            if index in (6, 7):
                assert current.data["form"] == {"category": "فنی", "quantity": 2}
            if index == 9:
                assert current.data["form"] == {"category": "فنی", "quantity": 4}
            if index == 10:
                assert current is None
            if index == 11:
                assert current.data["form"] == {}

    assert replies == [PROMPT["category"], "ورودی معتبر نیست. " + PROMPT["category"],
        PROMPT["quantity"], PROMPT["quantity"], "ورودی معتبر نیست. " + PROMPT["quantity"],
        "پیش‌نویس کامل: فنی / 2", "فرم کامل است؛ برای تغییر /edit را بفرستید.",
        PROMPT["quantity"], "پیش‌نویس کامل: فنی / 4", "لغو شد.", PROMPT["category"]]
    print(platform, len(replies))


async def main():
    with TemporaryDirectory() as tmp:
        db_path = Path(tmp) / "support.sqlite3"
        await check("bale", db_path)
        await check("telegram", db_path)


if __name__ == "__main__":
    asyncio.run(main())
```

خروجی `bale 11` و `telegram 11` است. بعد از ساخت App جدید، `/draft` همان پرسش تعداد را ادامه می‌دهد. مقدار «۱۰» رد می‌شود، ولی «۲» به عدد استاندارد `2` تبدیل می‌شود. ورود «۳» فرم کامل را تغییر نمی‌دهد؛ `/edit` فقط تعداد را باز می‌کند و «۴» جایگزین می‌شود. کنار هم بودن فایل‌های SQLite دلیلی برای اشتراک دادهٔ دو بازو نیست؛ محدودهٔ `project_key`، کاربر و گفتگو باید درست انتخاب شوند. این تمرین برای چت خصوصی است؛ در برنامهٔ واقعی مجوز و انتخاب بازیگر را خود برنامه بررسی می‌کند، و شکست ارسال پیام تضمین نمی‌کند نوشتن SQLite انجام نشده است. [راهنمای فرم و وضعیت](../state-data.md)
