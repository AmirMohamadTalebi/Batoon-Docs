# دانلود گروهی از پیام‌های انتخاب‌شده

> **برای Batoon 1.0.2.** این نسخه در GitHub Releases و PyPI منتشر و فایل‌ها تأیید شده‌اند؛ [نسخه و هش بسته‌ها](releases.md). مثال‌ها آفلاین و ساختگی‌اند؛ آن‌ها را به نسخه‌های قدیمی‌تر تعمیم ندهید.

## انتخاب چند پیوست و ذخیره در یک مرحله

فرض کنید کاربر عکس رسید و یک فایل گزارش را در پیام‌های جداگانه فرستاده است. به جای استخراج دستی شناسهٔ فایل، با `bt.FileDownloadBatch.from_messages(bot, rows, max_total_size=...)` یک برنامهٔ دانلود مرتب بسازید. هر ردیف یک تاپل `(message, kind, destination, max_size)` است. فقط نوع مشخص‌شده انتخاب می‌شود: photo، video، document، audio، voice، animation یا sticker. برای photo همان بهترین عکس طبق بررسی بومی SDK انتخاب می‌شود (بزرگ‌ترین مساحت پیکسلی معتبر، نه بزرگ‌ترین اندازهٔ بایتی؛ حداکثر ۱۲۸ گونهٔ گزارش‌شده بررسی می‌شود). اگر رسانهٔ منتخب قابل استفاده نیست، آماده‌سازی رد می‌شود؛ نوع جایگزین، نام فایل یا file_unique_id برای دانلود حدس زده نمی‌شود.

```python
import asyncio
import json
from pathlib import Path
from tempfile import TemporaryDirectory

import batoon as bt
import httpx


async def main():
    for platform in ("bale", "telegram"):
        calls = []

        def transport(request):
            if request.method == "POST" and request.url.path.endswith("/getFile"):
                file_id = json.loads(request.content)["file_id"]
                calls.append(("getFile", file_id))
                return httpx.Response(200, json={"ok": True, "result": {
                    "file_id": file_id, "file_unique_id": "not-download-id",
                    "file_path": "media/" + file_id,
                }})
            if request.method == "GET":
                file_id = request.url.path.rsplit("/", 1)[-1]
                calls.append(("GET", file_id))
                return httpx.Response(200, content=file_id.encode("ascii"))
            raise AssertionError("Unexpected mock request")

        async with httpx.AsyncClient(transport=httpx.MockTransport(transport),
                                     trust_env=False) as http:
            bot = bt.Bot("SYNTHETIC_ONLY", platform=platform, http_client=http)
            chat = {"id": 42, "type": "private"}
            def message(number, **media):
                return bt.Message.from_dict(bot, {"message_id": number,
                    "chat": chat, "date": 1, **media})
            receipt = message(1, photo=[
                {"file_id": "small", "file_unique_id": "u1", "width": 1, "height": 1},
                {"file_id": "best", "file_unique_id": "u2", "width": 5, "height": 5},
            ])
            report = message(2, document={"file_id": "report", "file_unique_id": "u3"})
            later = message(3, document={"file_id": "later", "file_unique_id": "u4"})
            with TemporaryDirectory() as folder:
                paths = [Path(folder) / name for name in ("receipt.jpg", "report.pdf", "later.pdf")]
                batch = bt.FileDownloadBatch.from_messages(bot, [
                    (receipt, "photo", paths[0], 4),
                    (report, "document", paths[1], 2),
                    (later, "document", paths[2], 5),
                ], max_total_size=11)
                assert batch.progress == bt.FileDownloadProgress("idle", 3, 0, 0)
                assert not calls and not any(p.exists() for p in paths)
                try:
                    await batch.save()
                except bt.FileTooLargeError:
                    pass
                else:
                    raise AssertionError("The mock report exceeds its cap")
                assert batch.progress == bt.FileDownloadProgress("uncertain", 3, 2, 1)
                assert batch.receipts[0].path == paths[0]
                assert paths[0].read_bytes() == b"best"
                assert not paths[1].exists() and not paths[2].exists()
            assert calls == [
                ("getFile", "best"), ("GET", "best"),
                ("getFile", "report"), ("GET", "report"),
            ]


asyncio.run(main())
```

مثال در هر بستر چهار درخواست ساختگی دارد و فایل‌ها فقط موقت‌اند؛ بایت‌های نمونه تصویر یا PDF واقعی نیستند. تابع سازنده فقط دادهٔ پیام‌های بومی با مختصات گزارش‌شدهٔ سازگار و دقیقاً همان شیء Bot را می‌پذیرد. یک list یا tuple معمولی با ۱ تا ۳۲ ردیف صریح بدهید، مقصدهای مجزا و سقف اندازهٔ هر فایل و مجموع را مشخص کنید. هر پیام فقط یک بار بررسی می‌شود؛ برنامهٔ حاصل پیام‌های اصلی را نگه نمی‌دارد و فقط اطلاعات لازم برای دانلود را دارد. هنگام آماده‌سازی اطلاعات پیام را هم‌زمان تغییر ندهید. هیچ درخواست شبکه، ساخت فایل/پوشه یا بررسی وجود مقصد در این مرحله نیست.

فقط `save()` صریح عملیات را شروع می‌کند. ابتدا مقصدها را بررسی می‌کند و اگر مقصد نامعتبر یا موجود باشد، قبل از درخواست متوقف می‌شود؛ سپس به ترتیب انتخاب دانلود می‌کند. در مثال گزارش از سقف رزروشده بزرگ‌تر است؛ دانلود بعدی شروع نمی‌شود، فایل قبلی و رسید آن باقی می‌ماند. حالت uncertain شامل شکست یا لغو در مرحلهٔ دانلود است؛ همهٔ نتایج ممکن یا تک‌تک بایت‌ها را تضمین نمی‌کند. همان batch یک بار مصرف است؛ بدون بررسی وضعیت و دسترسی و تصمیم صریح برنامه، عملیات نامطمئن را دوباره اجرا یا فایل‌های موفق را حذف نکنید. شناسهٔ گزارش‌شده یا مختصات معتبر مدل، اثبات مالکیت، مجوز دانلود، دسترسی زنده یا امن بودن فایل نیست. این کنترل‌ها همچنان با برنامه‌اند.

[دانلود و محدودیت‌ها](media.md) · [پیشرفت و خطا در نسخهٔ 1.0.2](b3-rate-progress-http-preview.md)
