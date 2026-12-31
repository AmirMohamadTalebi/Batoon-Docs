# قابلیت‌های Batoon 1.0.2

> **برای Batoon 1.0.2.** این نسخه در GitHub Releases و PyPI منتشر و فایل‌ها تأیید شده‌اند؛ [نسخه و هش بسته‌ها](releases.md). مثال‌ها آفلاین و ساختگی‌اند؛ آن‌ها را به نسخه‌های قدیمی‌تر تعمیم ندهید.

## فرم، فرمان و متن (بله و تلگرام)

| قابلیت | کاربرد عملی |
| --- | --- |
| `CommandArguments(fields).parse(message.command_tokens())` | دریافت فرمان مثل `/reserve "Tehran Center" ۲ 2027-01-02` با سه فیلد نوع‌دار؛ نتیجه فقط اگر همهٔ فیلدها، تعداد آرگومان‌ها و توکن‌ها معتبر باشند `ok` است و `values` دیکشنری تازه‌ای است. اگر اول `CommandOptions.parse` را اجرا کردید، نتیجهٔ معتبر آن را برای موقعیت‌های باقی‌مانده بدهید. |
| `draft.revise("quantity", "۳")` | اصلاح فقط یک پاسخ پرشدهٔ فرم، بدون حذف پاسخ‌های بعدی. در موفقیت `step.draft` جدید است؛ قبلی ثابت می‌ماند. در شکست `step.draft` برابر None است. بررسی وابستگی بین پاسخ‌ها، مجوز و ذخیرهٔ SQLite همچنان با برنامه است. |
| `PromptBinding.from_message(prompt, user_id=7, field=rule)` | بعد از دریافت مدل پیامِ سؤال قبلی، آن پیام و کاربر صریح مورد انتظار را به یک فیلد معتبر متصل کنید؛ زمینهٔ گفتگو، پیام و تاپیک از رسید استخراج می‌شود. در این سازنده نبود تاپیک یعنی فقط پیام بدون تاپیک (نه wildcard). فقط خواندن محلی است؛ هیچ ارسال، اثبات هویت یا ثبت خودکار پاسخ نیست. |
| `catalog.render("hello", {"name": "امیر"}, language_code="fa-IR")` | جای‌گذاری نام در ترجمهٔ منتخب با fallback موجود. جایگاه نام‌دار ساده مانند `{name}`؛ مقدار جای‌گذاری‌شده دوباره تفسیر نمی‌شود. این قالب‌ساز HTML یا Markdown و مکانیزم escaping آن‌ها نیست. |
| `message.entity_spans("mention")` | جفت `(MessageEntity, text)` با برش دقیق UTF-16 متن اصلی و ترتیب دادهٔ ورودی، حتی بعد از ایموجی و در منشن‌های تکراری. با `caption=True` از کپشن بخوانید؛ قطعهٔ نامعتبر کنار گذاشته می‌شود. |
| `InlineKeyboard.from_callback_choices(choices, namespace="support", columns=2)` | برای پشتیبانی، برچسب «ساعت کاری» را به کلید ثابت `support:hours` متصل کنید؛ تغییر ترجمه برچسب کلید را تغییر نمی‌دهد. فقط کیبورد می‌سازد، هندلر ثبت نمی‌کند. |

مثال آفلاینِ این قابلیت‌ها (بدون Bot واقعی):

```python
import asyncio

import batoon as bt
import httpx


def no_network(request):
    raise AssertionError("Local-only example")


async def main():
    catalog = bt.LocaleCatalog({
        "en": {"hello": "Hello {name}"},
        "fa": {"hello": "سلام {name}"},
    }, default="en")
    assert catalog.render("hello", {"name": "امیر"}, language_code="fa-IR") == "سلام امیر"
    menu = bt.InlineKeyboard.from_callback_choices(
        {"hours": "ساعت کاری", "contact": "تماس"}, namespace="support",
    )
    assert menu.to_dict()["inline_keyboard"][0][0]["callback_data"] == "support:hours"
    fields = {
        "city": bt.FormField.text(),
        "quantity": bt.FormField.integer(minimum=1, maximum=4),
        "date": bt.FormField.iso_date(),
    }
    draft = bt.FormDraft(bt.FormSchema(fields), values={
        "city": "Tehran Center", "quantity": 2, "date": "2027-01-02",
    })
    corrected = draft.revise("quantity", "۳")
    assert corrected.ok and corrected.draft is not None
    assert corrected.draft.values["quantity"] == 3 and draft.values["quantity"] == 2
    assert corrected.draft.values["date"] == "2027-01-02"

    async with httpx.AsyncClient(transport=httpx.MockTransport(no_network), trust_env=False) as http:
        for platform in ("bale", "telegram"):
            bot = bt.Bot("SYNTHETIC_ONLY", platform=platform, http_client=http)
            chat = {"id": 42, "type": "private"}
            command = bt.Message.from_dict(bot, {"message_id": 1, "chat": chat, "date": 1,
                "text": '/reserve "Tehran Center" ۲ 2027-01-02'})
            args = bt.CommandArguments(fields).parse(command.command_tokens())
            assert args.ok and args.values == draft.values
            prompt = bt.Message.from_dict(bot, {"message_id": 5, "chat": chat, "date": 1,
                "from": {"id": 99, "first_name": "Bot", "is_bot": True}, "text": "تعداد؟"})
            binding = bt.PromptBinding.from_message(prompt, user_id=7, field=fields["quantity"])
            reply = bt.Message.from_dict(bot, {"message_id": 6, "chat": chat, "date": 1,
                "from": {"id": 7, "first_name": "Test", "is_bot": False}, "text": "۲",
                "reply_to_message": prompt.raw})
            assert binding.decode(reply).value == 2
            message = bt.Message.from_dict(bot, {"message_id": 7, "chat": chat, "date": 1,
                "text": "😀 @sam @sam", "entities": [
                    {"type": "mention", "offset": 3, "length": 4},
                    {"type": "mention", "offset": 8, "length": 4},
                    {"type": "mention", "offset": 1, "length": 1},
                ]})
            assert [text for _, text in message.entity_spans("mention")] == ["@sam", "@sam"]


asyncio.run(main())
```

## فهرست و کنترل کلیک

- `InlineMultiSelect.replace_items(items, next_revision=3)`: برچسب‌ها، ترتیب و گزینه‌ها را به صورت یک منوی تازه تغییر دهید. تمام شناسه‌های انتخاب‌شده باید همچنان موجود باشند و محدودیت تعداد حفظ شود؛ حذف انتخاب‌شده یا revision قدیمی رد می‌شود. دکمه‌های revision قبلی stale هستند.
- `InlineMenuBinding(..., allowed_values=(5, 91, 200))`: حتی اگر محدودۀ codec از ۱ تا ۲۵۶ است، کلیک روی ۸ با `unknown_item` رد می‌شود. این لیست جایگزین بررسی مالکیت منو، دسترسی، وجود زندهٔ منو یا تأیید کلیک نیست. بدون آرگومان، رفتار قبل حفظ می‌شود.

## دادهٔ گزارش‌شده و ابزارهای آماده‌سازی

| قابلیت | کاربرد و حد |
| --- | --- |
| `contact.normalized_phone_number` | نمونهٔ ساختگی «۰۰۰-۱۲۳» به `000123`؛ شمارهٔ اصلی دست‌نخورده است. ورودی نامعتبر None؛ حدس کشور، مالکیت، هویت، معتبر بودن شماره یا امکان تماس انجام نمی‌شود. |
| `location.distance_meters_to(latitude, longitude)` | فاصلهٔ خط مستقیم تقریبی برحسب متر بین دو مختصات با مدل کروی زمین. مسیریابی خیابان، GPS فعلی و ردیابی نیست. |
| `change.membership_transition` | فقط دادهٔ Telegram `update.telegram_chat_member_change()`؛ از دو وضعیت گزارش‌شده، `joined`، `left`، `unchanged` یا None برای دادهٔ مبهم. استعلام عضویت یا مجوز زنده نیست. |
| `buffer.prepare_album(72, 71, chat_id=..., media_group_id=..., captions={72: "راهنما"})` | عکس/ویدیوهای نگه‌داشته‌شده و انتخاب‌شده (۲ تا ۱۰ آیتم متمایز) را به همان ترتیب آماده می‌کند؛ کپشن باید صریح باشد. آلبوم را ارسال نمی‌کند و بافر را خالی نمی‌کند؛ ارسال صریح بعدی با `bot.send_media_group`. |
| `handle.prepare_reply_text_batch(text, max_chars=2000)` | آماده‌سازی محلی قطعه‌های پاسخ با همان پیام ذخیره‌شده، گفتگو و تاپیک. بعد از بررسی مقصد، فقط `await batch.send()` ارسال را شروع می‌کند؛ نتیجهٔ نامطمئن تکرار خودکار نمی‌شود. |
| `FileDownloadBatch.from_messages(bot, rows, max_total_size=...)` | از ۱ تا ۳۲ انتخاب صریح پیام و نوع رسانه برنامه‌ای مرتب بسازید؛ فقط save صریح دانلود را شروع می‌کند. [مثال و بازیابی نتیجهٔ نامطمئن](b3-download-batch-preview.md). |
| `batch.progress` | تصویر فقط‌خواندنیِ phase و planned_count، attempted_count، completed_count برای FileDownloadBatch؛ بدون درصد مبتنی بر بایت، شناسهٔ فایل یا درخواست تازه. این شمارها تضمین تحویل/دانلود تمام فایل‌ها نیستند. |
| `gate.inspect_update(update)` | پیش‌نمایش همان بودجهٔ نرخ برای پیام، ویرایش یا کلیک معتبر، بدون مصرف سهمیه. رزرو سهمیه نیست؛ تصمیم مصرف با `admit_update` و کنترل زمانی و مجوز جداست. |

چند بررسی محلی برای رفتارهای بالا:

```python
import asyncio
from pathlib import Path
from tempfile import TemporaryDirectory

import batoon as bt
import httpx


def no_network(request):
    raise AssertionError("No I/O allowed")


async def main():
    options = bt.InlineMultiSelect({1: "یک", 5: "پنج", 91: "۹۱"}, namespace="shop",
        selected=(5,), revision=2)
    refreshed = options.replace_items({91: "تازه", 5: "عنوان تازه", 1: "یک"}, next_revision=3)
    assert refreshed.selected == (5,) and refreshed.revision == 3
    assert bt.Contact("۰۰۰-۱۲۳", "Test").normalized_phone_number == "000123"
    assert 110_000 < bt.Location(0, 0).distance_meters_to(0, 1) < 112_000

    async with httpx.AsyncClient(transport=httpx.MockTransport(no_network), trust_env=False) as http:
        for platform in ("bale", "telegram"):
            bot = bt.Bot("SYNTHETIC_ONLY", http_client=http, platform=platform)
            codec = bt.CallbackRevision("shop", revision=3, minimum=1, maximum=256)
            binding = bt.InlineMenuBinding(bot, chat_id=-42, message_id=7, user_id=4,
                                          codec=codec, allowed_values=(5, 91, 200))
            actor = {"id": 4, "is_bot": False, "first_name": "Test"}
            chat = {"id": -42, "type": "group"}
            callback = bt.CallbackQuery.from_dict(bot, {"id": "demo", "data": codec.encode(8),
                "from": actor, "message": {"message_id": 7, "chat": chat, "date": 1}})
            assert binding.decode(callback).reason == "unknown_item"

            gate = bt.MessageRateGate(max_events=1, window_seconds=30)
            update = bt.Update.from_dict(bot, {"update_id": 5, "message": {
                "message_id": 7, "date": 1, "chat": chat, "from": actor}})
            assert gate.inspect_update(update).status == "permitted"
            assert gate.inspect_update(update).status == "permitted"

            buffer = bt.MediaGroupBuffer()
            for mid, fid in ((71, "P1"), (72, "P2")):
                message = bt.Message.from_dict(bot, {"message_id": mid, "chat": chat,
                    "date": 1, "media_group_id": "demo",
                    "photo": [{"file_id": fid, "file_unique_id": "U"+fid, "width": 2, "height": 2}]})
                buffer.collect(message, attachment=message.best_photo)
            album = buffer.prepare_album(72, 71, chat_id=-42, media_group_id="demo", captions={72: "راهنما"})
            assert album == (bt.AlbumPhoto("P2", "راهنما"), bt.AlbumPhoto("P1"))
            handle = bt.MessageHandle(bot, chat_id=-42, message_id=7)
            assert handle.prepare_reply_text_batch("سلام", max_chars=2).phase == "idle"
            with TemporaryDirectory() as folder:
                batch = bt.FileDownloadBatch(bot, [("P1", Path(folder)/"a", 10)], max_total_size=10)
                info = batch.progress
                assert (info.phase, info.planned_count, info.attempted_count, info.completed_count) == ("idle", 1, 0, 0)

            raw = {"update_id": 6, "chat_member": {"chat": chat, "date": 1, "from": actor,
                   "old_chat_member": {"status": "left", "user": {"id": 7}},
                   "new_chat_member": {"status": "member", "user": {"id": 7}}}}
            changed = bt.Update.from_dict(bot, raw).telegram_chat_member_change()
            if platform == "telegram":
                assert changed is not None and changed.membership_transition == "joined"
            else:
                assert changed is None


asyncio.run(main())
```

[فیلد شماره تلفن، پیش‌فرض آرگومان‌ها و ابزارهای تازهٔ بسترها](b3-accepted-refinements.md) · [آزمون خودکار با OfflineBotScenario (نسخهٔ 1.0.2)](offline-scenario-preview.md) · [تغییرات مربوط به سرویس‌ها](b3-provider-preview.md) · [نسخهٔ فعلی](releases.md)
