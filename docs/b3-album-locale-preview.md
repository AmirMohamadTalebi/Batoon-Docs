# آلبوم سند و صوت، و بررسی قالب چندزبانه

> **برای Batoon 1.0.2.** این نسخه در GitHub Releases و PyPI منتشر و فایل‌ها تأیید شده‌اند؛ [نسخه و هش بسته‌ها](releases.md). مثال‌ها آفلاین و ساختگی‌اند؛ آن‌ها را به نسخه‌های قدیمی‌تر تعمیم ندهید.

## آلبوم سند یا صوت (فقط تلگرام)

دو مدل محلی تازه، `bt.AlbumDocument(media: str | Path, caption: str | None = None)` و `bt.AlbumAudio(media: str | Path, caption: str | None = None)`، به رابط‌های ارسال آلبوم اضافه شده‌اند. در تلگرام هر آلبوم ۲ تا ۱۰ آیتم دارد: عکس و ویدیو طبق قواعد قبلی قابل ترکیب‌اند، اما سند فقط با سند و صوت فقط با صوت گروه می‌شود. بله سند/صوت گروهی را پیش از بازکردن فایل یا ارسال رد می‌کند؛ روش قبلی عکس/ویدیو باقی است. برای فایل محلی Path و برای شناسه یا URL رشتهٔ معتبر بدهید. قالب/نوع واقعی فایل یا پذیرش زندهٔ سرویس تضمین نمی‌شود؛ caption اختیاری حداکثر ۱۰۲۴ نویسه و رشتهٔ خالی مقدار صریح است.

```python
import asyncio

import batoon as bt


async def main():
    telegram = bt.OfflineBotScenario(platform="telegram")
    for kind in ("document", "audio"):
        media = [{"type": kind, "media": "demo-one", "caption": "اول"},
                 {"type": kind, "media": "demo-two"}]
        result = []
        for index in range(2):
            attachment = {"file_id": f"demo-id-{index}", "file_unique_id": f"demo-unique-{index}"}
            if kind == "audio":
                attachment["duration"] = 0
            result.append({"message_id": 30 - index, "chat": {"id": 42, "type": "private"},
                           kind: attachment})
        telegram.expect("sendMediaGroup", {
            "chat_id": 42, "media": media, "reply_parameters": {"message_id": 14},
        }, result=result)
    async with telegram.bot() as bot:
        documents = await bot.send_media_group(42, [bt.AlbumDocument("demo-one", "اول"),
                                                   bt.AlbumDocument("demo-two")], reply_to_message_id=14)
        audio = await bot.send_media_group(42, [bt.AlbumAudio("demo-one", "اول"),
                                               bt.AlbumAudio("demo-two")], reply_to_message_id=14)
        assert [m.message_id for m in documents] == [30, 29]
        assert all("audio" in m.media_types for m in audio)
        try:
            await bot.send_media_group(42, [bt.AlbumDocument("demo"), bt.AlbumAudio("demo")])
        except ValueError:
            pass
        else:
            raise AssertionError("Mixed document/audio albums are invalid")
    assert telegram.matched_count == 2
    bale = bt.OfflineBotScenario(platform="bale")
    async with bale.bot() as bot:
        try:
            await bot.send_media_group(42, [bt.AlbumDocument("demo-one"), bt.AlbumDocument("demo-two")])
        except ValueError:
            pass
        else:
            raise AssertionError("Bale must reject document albums")
    assert bale.matched_count == 0


asyncio.run(main())
```

این آزمون دو درخواست JSON ساختگی در تلگرام و هیچ درخواست در بله دارد؛ هیچ فایل واقعی آپلود یا دانلود نمی‌شود. نوع ورودی `media` در Bot.send_media_group، Message.answer_media_group، Message.reply_media_group و MessageHandle.reply_media_group اینک `Sequence[AlbumPhoto | AlbumVideo | AlbumDocument | AlbumAudio]` است و خروجی همچنان list[Message] است. مقصد عادی و تاپیک پشتیبانی‌شدهٔ تلگرام با قرارداد قبلی حفظ می‌شوند. MediaGroupBuffer به سند/صوت توسعه نیافته است. اگر زیرکلاس سفارشی با override و annotation فقط عکس/ویدیو دارید، نوع ورودی و پشتیبانی override را برای استفاده از قرارداد جدید بررسی کنید. خرابی رسید به معنی ارسال‌نشدن قطعی نیست؛ خودکار تکرار نکنید. [مرجع تلگرام](https://core.telegram.org/bots/api#sendmediagroup).

## پیدا کردن اشتباه نام متغیر در ترجمه‌ها

برای کلید مشخصی از کاتالوگ، `catalog.inspect_template(key: str, *, names: tuple[str, ...]) -> tuple[LocaleTemplateIssue, ...]` بررسی می‌کند آیا قالب‌های تعریف‌شده در زبان‌های مختلف دقیقاً همان نام‌های موردانتظار را دارند. مثلاً مترجم فارسی به اشتباه {nam} نوشته و برنامه بعداً {name} را جای‌گذاری خواهد کرد. به جای تلاش برای render با دادهٔ واقعی، خطای ساختاری را محلی پیدا کنید.

```python
import batoon as bt

translations = {
    "en": {"greeting": "Hello {name}, total {total}", "other": "{broken"},
    "fa": {"greeting": "سلام {nam}، مبلغ {total}"},
    "fa-IR": {"other": "literal"},
    "ar": {"greeting": "{name} {"},
}
catalog = bt.LocaleCatalog(translations, default="en")
issues = catalog.inspect_template("greeting", names=("name", "total"))
assert [(i.locale, i.reason, i.missing_names, i.unexpected_names) for i in issues] == [
    ("fa", "placeholder_mismatch", ("name",), ("nam",)),
    ("ar", "malformed", (), ()),
]

translations["fa"]["greeting"] = "سلام {name}، مبلغ {total}"
translations["ar"]["greeting"] = "{name} {total}"
fixed = bt.LocaleCatalog(translations, default="en")
assert fixed.inspect_template("greeting", names=("name", "total")) == ()
assert fixed.render("greeting", {"name": "Sara", "total": "20"}, language_code="fa-IR") == "سلام Sara، مبلغ 20"
assert catalog.inspect_template("greeting", names=("name", "total")) == issues
```

names تاپل معمولی از ۰ تا ۱۲۸ نام متمایز سادهٔ ASCII (حداکثر ۶۴ نویسه مطابق قواعد render) است. {{ و }} آکولاد عادی‌اند و تکرار نام فقط یک بار حساب می‌شود. گزارش زبان‌های دارای کلید تعریف‌شده به ترتیب تنظیم است؛ کلید غایب fa-IR از مسیر fallback معتبر تعریف‌شدهٔ قبلی می‌آید، پس گزارش جدا برای آن لازم نیست. خطای malformed اولویت دارد و نام‌های ناقص را نشان نمی‌دهد؛ در mismatch نام‌های گمشده طبق ترتیب درخواست و نام‌های اضافه طبق اولین حضور مرتب‌اند. نتیجهٔ خالی تطبیق ساختاری همان کلید است، نه تضمین دقت ترجمه، طول پیام، امنیت markup یا پذیرش سرویس. هیچ متن قالب، مقدار render، زبان استنباط‌شده یا درخواست شبکه در گزارش نیست.

## رد صریح پاسخ توسط HTTP client سفارشی

اگر خودتان response hook روی HTTPX گذاشته‌اید که **عمداً** حتی یک پاسخ موفق 2xx و JSON معتبر ok:true را با HTTPStatusError رد کند، SDK نسخهٔ 1.0.2 آن را موفقیت تأییدشده اعلام نمی‌کند: در حالت پاسخ موفقِ خوانده‌شده (buffered)، ResponseError عمومی با نتیجهٔ نامطمئن می‌دهد. این مثال مربوط به رد صریح سفارشی است؛ raise_for_status عادی روی 2xx چنین خطایی ایجاد نمی‌کند.

```python
import asyncio
import json

import batoon as bt
import httpx


async def reject(response):
    await response.aread()
    raise httpx.HTTPStatusError("synthetic policy rejection",
                                request=response.request, response=response)


async def main():
    for platform in ("bale", "telegram"):
        calls = []

        def transport(request):
            calls.append((request.url.path.rsplit("/", 1)[-1], json.loads(request.content)))
            return httpx.Response(200, json={"ok": True, "result": {
                "message_id": 9, "date": 1, "chat": {"id": 42, "type": "private"},
            }})

        async with httpx.AsyncClient(transport=httpx.MockTransport(transport), trust_env=False,
                                     event_hooks={"response": [reject]}) as http:
            bot = bt.Bot("SYNTHETIC_ONLY", platform=platform, http_client=http)
            try:
                await bot.send_text(42, "نمونه")
            except bt.ResponseError as error:
                assert "operation outcome is uncertain" in str(error)
            else:
                raise AssertionError("The explicit client rejection must not become success")
        assert calls == [("sendMessage", {"chat_id": 42, "text": "نمونه"})]


asyncio.run(main())
```

در این آزمون یک درخواست ساختگی در هر بستر داریم، بدون رسید تأییدشده یا تکرار خودکار. در محیط واقعی ممکن است عملیات پیش از رد سمت HTTP client انجام شده باشد؛ دوباره فرستادن بدون بررسی نتیجه ممکن است اثر تکراری بسازد. طبقه‌بندی خطاهای قبلی، retry_after، نشانهٔ مستقل هدر HTTP و تشخیص پاسخ ناقص یا خراب حفظ شده‌اند. SDK برای نادیده گرفتن خطای hook بدنهٔ خوانده‌نشده را دوباره نمی‌خواند. این اصلاح گزارش‌های سفارشی HTTP یا داده‌های ثبت‌شدهٔ بیرون SDK را پاک یا محرمانه نمی‌کند.

[منوی چندزبانهٔ نسخهٔ 1.0.2](b3-form-menu-webhook-preview.md) · [آزمون آفلاین نسخهٔ 1.0.2](offline-scenario-preview.md)
