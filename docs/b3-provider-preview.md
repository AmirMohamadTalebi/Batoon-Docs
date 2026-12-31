# تغییرات Batoon 1.0.2: بله و تلگرام

> **برای Batoon 1.0.2.** این نسخه در GitHub Releases و PyPI منتشر و فایل‌ها تأیید شده‌اند؛ [نسخه و هش بسته‌ها](releases.md). مثال‌ها آفلاین و ساختگی‌اند؛ آن‌ها را به نسخه‌های قدیمی‌تر تعمیم ندهید.

## انتقال چند پیام و گزینه‌های انتقال (فقط تلگرام)

`bot.copy_messages(chat_id, from_chat_id, message_ids, *, message_thread_id=None, disable_notification=None, protect_content=None, remove_caption=None)` و `bot.forward_messages(...)` (بدون remove_caption)، ۱ تا ۱۰۰ شناسهٔ صحیح مثبت و صعودی را در **یک درخواست** می‌فرستند. برای مثال، پس از بررسی اجازهٔ کاربر و مقصد، سه پیام انتخابیِ کانال را با `await bot.copy_messages(destination, source, [5, 8, 13], protect_content=True)` منتقل کنید. نتیجه فهرست شناسه‌های گزارش‌شده است؛ ممکن است کوتاه‌تر یا خالی باشد و شناسهٔ صفر (پیام زمان‌بندی‌شده) قابل استفادهٔ فوری نیست. SDK رابطهٔ موقعیتی خروجی با ورودی را حدس نمی‌زند و خطا را با حلقهٔ ارسال‌های جداگانه یا تکرار خودکار جبران نمی‌کند.

گزینه‌های اختیاری `disable_notification` و `protect_content` در نسخهٔ 1.0.2 برای انتقال تکی `bot.copy_message`، `bot.forward_message`، `message.copy_to/forward_to` و `MessageHandle.copy_to/forward_to` نیز وجود دارند. `None` یعنی فیلد ارسال نشود؛ `False` مقدار صریح است و ارسال می‌شود. در بله این گزینه‌ها حتی با False رد می‌شوند، نه اینکه بی‌صدا حذف شوند. کپشن را فقط با گزینهٔ صریح مربوط به کپی دسته‌ای بردارید. پذیرش درخواست، تحویل کامل، نمایش یا جلوگیری قطعی از اشتراک‌گذاری را تأیید نمی‌کند.

## عکس فعلی گفتگو (بله و تلگرام)

پس از انتخاب و بررسی مجوز گفتگو و مقصد، `await bot.download_chat_photo(chat_id, approved_path, size="small", max_size=100_000)` ابتدا فرادادهٔ فعلی گفتگو را می‌خواند، فقط شناسهٔ فایل گزارش‌شدهٔ همان اندازه و شناسهٔ یکتا را بررسی می‌کند، سپس دانلود را با سقف واقعی انجام می‌دهد. `size` فقط small یا big (پیش‌فرض big) است. شناسهٔ یکتا فقط برای بررسی هویت گزارش‌شدهٔ فایل است، نه دانلود.

`None` یعنی getChat عکس گزارش نکرده (فیلد غایب یا null)، نه اینکه عکس قطعاً وجود ندارد. برخلاف خواندن سادهٔ `get_chat().photo`، این مسیر دادهٔ صریح غیر‌دیکشنری یا ناقص را هم با `ResponseError` رد می‌کند؛ مقصد موجود بازنویسی نمی‌شود و در صورت تغییر عکس یا خرابی فایل تلاش مجدد یا جایگزینی اندازه رخ نمی‌دهد.

## درخواست نظر و نشانهٔ کلاینت قدیمی (فقط بله)

- `await message.ask_review(delay_seconds=0)`: در هندلر مناسب پس از پایان خدمت، با یک درخواست صریح فرم نظرخواهی بله را برای فرستندهٔ انسانیِ همان پیام خصوصی می‌خواهد. شناسهٔ کاربر و گفتگوی خصوصی باید منطبق باشند؛ دادهٔ فوروارد، پیام از طرف گفتگو یا ربات و زمینهٔ نامعتبر رد می‌شوند. هیچ درخواست خودکاری بعد از پاسخ ساخته نمی‌شود، و نتیجهٔ bool به معنی دیدن یا تکمیل فرم نیست.
- `callback.bale_legacy_answer_client`: نشانهٔ سه‌حالتی روی شناسهٔ گزارش‌شدهٔ معتبر و سازگار Bale؛ فقط پیشوند ASCII `1` True، شناسهٔ معتبر دیگر False و دادهٔ نامعتبر یا Telegram مقدار None دارد. این فقط نشانهٔ محلیِ گزارش‌شده است، نه بررسی نسخهٔ واقعی کلاینت؛ هیچ پیام یا پاسخ اضافه‌ای نمی‌فرستد و مانع answer هم نمی‌شود.

## خواندن یک صفحهٔ تراکنش کیف پول (فقط بله)

`await bot.get_wallet_transactions(provider_token, page_number=1, page_size=20)` یک صفحه از دادهٔ کیف پول را می‌خواند. از توکن مستقل پرداخت استفاده کنید، نه توکن Bot؛ مقدار را لاگ یا در کد قرار ندهید. شمارهٔ صفحه و اندازهٔ صفحهٔ اختیاری باید عدد صحیح ۱ تا ۱۰۰ باشند؛ بازهٔ تاریخ اختیاری، هر دو حد `from_date` و `to_date` بر حسب میلی‌ثانیهٔ یونیکس و مرتب است. مقدارهای گزارش‌نشده را حدس نزنید.

خروجی `list[WalletTransaction]`، شامل amount (ریال ایران)، transaction_type، date (میلی‌ثانیه Unix)، approval_code و credit_debit با مقدار ۰، ۱ یا در نبود فیلد None است. این متد فقط خواندنی است؛ صفحهٔ بعد، تاریخچهٔ کامل، تایید مستقل مانده، برداشت، پرداخت یا بازپرداخت انجام نمی‌دهد. برای نمایش محدود داده و تصمیم دسترسی، سیاست خود برنامه لازم است. [مرجع سرویس بله](https://docs.bale.ai/#getwallettransactions).

## اجرای آفلاین مثال‌ها

کد زیر درخواست‌های ساختگی را در حافظه می‌سنجد و فایل موقت می‌سازد؛ هیچ درخواست واقعی یا دادهٔ مالی واقعی ندارد.

```python
import asyncio
import json
from pathlib import Path
from tempfile import TemporaryDirectory

import batoon as bt
import httpx


async def main():
    seen = []
    chat = {"id": -42, "type": "channel", "username": "demo", "photo": {
        "small_file_id": "S", "small_file_unique_id": "US",
        "big_file_id": "B", "big_file_unique_id": "UB",
    }}

    def fake(req):
        method = req.url.path.rsplit("/", 1)[-1]
        body = json.loads(req.content) if req.method == "POST" else {}
        seen.append((req.url.host, method, body))
        if method in ("copyMessages", "forwardMessages"):
            result = [{"message_id": 80}, {"message_id": 0}]
        elif method == "copyMessage":
            result = {"message_id": 80}
        elif method == "forwardMessage":
            result = {"message_id": 80, "chat": {"id": -42, "type": "channel"}}
        elif method == "getChat":
            result = chat
        elif method == "getFile":
            assert body == {"file_id": "S"}
            result = {"file_path": "demo/photo.bin", "file_unique_id": "US"}
        elif req.method == "GET":
            return httpx.Response(200, content=b"synthetic bytes")
        elif method == "askReview":
            result = True
        elif method == "getWalletTransactions":
            result = {"records": [{"amount": 2100, "date": 1685000000000,
                         "transaction_type": 178, "approval_code": 70123}]}
        else:
            raise AssertionError(method)
        return httpx.Response(200, json={"ok": True, "result": result})

    async with httpx.AsyncClient(transport=httpx.MockTransport(fake), trust_env=False) as http:
        telegram = bt.Bot("SYNTHETIC_TG", platform="telegram", http_client=http)
        bale = bt.Bot("SYNTHETIC_BALE", http_client=http)
        assert await telegram.copy_messages(-42, 21, [5, 8, 13], protect_content=True) == [80, 0]
        assert await telegram.forward_messages(-42, 21, [5, 8, 13]) == [80, 0]
        await telegram.copy_message(-42, 21, 5, disable_notification=False)
        await telegram.forward_message(-42, 21, 5, protect_content=True)
        assert seen[:4] == [
            ("api.telegram.org", "copyMessages", {"chat_id": -42, "from_chat_id": 21,
                 "message_ids": [5, 8, 13], "protect_content": True}),
            ("api.telegram.org", "forwardMessages", {"chat_id": -42, "from_chat_id": 21,
                 "message_ids": [5, 8, 13]}),
            ("api.telegram.org", "copyMessage", {"chat_id": -42, "from_chat_id": 21,
                 "message_id": 5, "disable_notification": False}),
            ("api.telegram.org", "forwardMessage", {"chat_id": -42, "from_chat_id": 21,
                 "message_id": 5, "protect_content": True}),
        ]
        for bot in (bale, telegram):
            with TemporaryDirectory() as folder:
                target = Path(folder) / "photo.bin"
                assert await bot.download_chat_photo(-42, target, size="small", max_size=100) == target
                assert target.read_bytes() == b"synthetic bytes"
        assert seen[4:10] == [
            (host, method, body)
            for host in ("tapi.bale.ai", "api.telegram.org")
            for method, body in (("getChat", {"chat_id": -42}), ("getFile", {"file_id": "S"}), ("photo.bin", {}))
        ]
        # The explicit False flag is still Telegram-only.
        try:
            await bale.copy_message(-42, 21, 5, disable_notification=False)
        except (ValueError, TypeError):
            pass
        else:
            raise AssertionError("Bale must reject this flag")
        assert len(seen) == 10
        message = bt.Message.from_dict(bale, {"message_id": 3,
            "chat": {"id": 142, "type": "private"}, "from": {"id": 142, "is_bot": False}})
        assert await message.ask_review() is True
        query = bt.CallbackQuery.from_dict(bale, {"id": "1-demo"})
        assert query.bale_legacy_answer_client is True
        page = await bale.get_wallet_transactions("SYNTHETIC_PAYMENT", page_number=1, page_size=20)
        assert page[0].amount == 2100 and page[0].credit_debit is None
        assert seen[-2:] == [
            ("tapi.bale.ai", "askReview", {"user_id": 142, "delay_seconds": 0}),
            ("tapi.bale.ai", "getWalletTransactions",
                {"provider_token": "SYNTHETIC_PAYMENT", "page_number": 1, "page_size": 20}),
        ]


asyncio.run(main())
```

[پیش‌نمایش ابزارهای محلی نسخهٔ 1.0.2](b3-preview.md) · [تفاوت بله و تلگرام در نسخهٔ فعلی](telegram-comparison.md)

[فرادادهٔ عکس‌های پروفایل کاربر در تلگرام و ماندهٔ کیف پول بله در نسخهٔ 1.0.2](b3-accepted-refinements.md)

## پایداری مسیرهای موجود در نسخهٔ 1.0.2

- اگر HTTPX خطای `DecodingError` مربوط به کدگذاری پاسخ بدهد، SDK آن را به `ResponseError` تبدیل می‌کند؛ آن را خطای شبکهٔ موقت یا مجوز ارسال مجدد تلقی نکنید.
- در دانلود خامِ جریان‌دار با دقیقاً یک Content-Encoding از نوع gzip یا x-gzip، اعتبار کامل عضوهای gzip (از جمله چند عضوِ پیوسته) پیش از انتشار فایل بررسی می‌شود. این بررسی برای پاسخ از پیش decode‌شدهٔ سفارشی، یا کدگذاری مرکب، ادعا نمی‌شود.
- تعداد رویدادهای native getUpdates بیش از limit پیش از پردازش و تغییر نشانگر رد می‌شود؛ اگر limit صریح داده نشود، سقف ۱۰۰ است.
- نوشتن‌های هم‌زمان منوی فرمان بله در همان Bot رد می‌شوند؛ این قفل در نمونه‌های دیگر Bot، فرایندهای دیگر یا سرویس بیرونی اعمال نمی‌شود. وضعیت نامعلوم را قبل از تکرار بررسی کنید.

## پاسخ نامعتبر فهرست مدیران

در نسخهٔ 1.0.2، اگر `await bot.get_chat_administrators(chat_id)` از شیء بومی و معمول Bot، در پاسخ JSON عادی سرویس عضو با نقش غیرمدیر یا نقش ناشناخته گزارش کند، به جای تحویل فهرست مدیران نامعتبر، ResponseError رخ می‌دهد. نقش‌های creator و administrator در بله و تلگرام معتبرند. بررسی‌های قبلی ساخت مدل عضو اول انجام می‌شوند؛ ترتیب و شمار اعضای معتبر از جمله شناسه‌های تکراری تغییر نمی‌کنند. یک درخواست خواندنی است؛ استعلام اضافی، تغییر نقش یا تکرار تازه ندارد.

```python
import asyncio

import batoon as bt


async def main():
    for platform in ("bale", "telegram"):
        scenario = bt.OfflineBotScenario(platform=platform)
        members = [
            {"status": "creator", "user": {"id": 7, "first_name": "Synthetic"}},
            {"status": "administrator", "user": {"id": 9, "first_name": "Synthetic"}},
        ]
        invalid = [members[0],
                   {"status": "member", "user": {"id": 12, "first_name": "Synthetic"}}]
        scenario.expect("getChatAdministrators", {"chat_id": -42}, result=members)
        scenario.expect("getChatAdministrators", {"chat_id": -42}, result=invalid)
        scenario.expect("getChatAdministrators", {"chat_id": -42}, result=invalid)
        async with scenario.bot() as bot:
            admins = await bot.get_chat_administrators(-42)
            assert [item.user.id for item in admins] == [7, 9]
            try:
                await bot.get_chat_administrators(-42)
            except bt.ResponseError:
                pass
            else:
                raise AssertionError("Non-administrator in typed admin list")
            assert await bot.call("getChatAdministrators", chat_id=-42) == invalid
        assert scenario.matched_count == 3


asyncio.run(main())
```

این مثال سه درخواست خواندنیِ کاملاً ساختگی در هر بستر دارد. مسیر خام bot.call، متد get_chat_member و مسیرهای اختصاصی سازگارکننده/زیرکلاس سفارشی رفتار قبلی خود را دارند. این اصلاح فقط برای پاسخ‌های عادیِ مسیر بومیِ قابل تشخیص اعمال می‌شود، نه تضمین اجرای همین کنترل در هر کلاینت سفارشی. حتی فهرست معتبر یا خالی به معنای اثبات هویت فرد، دسترسی مدیریتی فعلی، همهٔ اعضا یا مجوز انجام عمل نیست. [بله](https://docs.bale.ai/#getchatadministrators) · [تلگرام](https://core.telegram.org/bots/api#getchatadministrators).

## درخواست صریح مدیران ربات در تلگرام

`await bot.get_chat_administrators(chat_id: int | str, *, return_bots: bool | None = None) -> list[ChatMember]` و `await message.get_chat_administrators(*, return_bots: bool | None = None) -> list[ChatMember]` همان فهرست گفتگو را می‌خوانند (نه فقط تاپیک پیام). در تلگرام True به سرویس می‌گوید علاوه بر فهرست پیش‌فرض، مدیران ربات را هم گزارش کند؛ False صریح رفتار مستند حذف سایر ربات‌ها را درخواست می‌کند. None یا ندادن گزینه، کلید را از بدنهٔ درخواست حذف می‌کند و رفتار قبلی را نگه می‌دارد. بله هیچ مقدار غیرNone، حتی False را برای این گزینه قبول نمی‌کند.

```python
import asyncio

import batoon as bt


async def main():
    human = {"status": "creator", "user": {"id": 7, "first_name": "Demo", "is_bot": False}}
    robot = {"status": "administrator", "user": {"id": 9, "first_name": "Bot", "is_bot": True}}
    telegram = bt.OfflineBotScenario(platform="telegram")
    telegram.expect("getChatAdministrators", {"chat_id": -42}, result=[human])
    telegram.expect("getChatAdministrators", {"chat_id": -42, "return_bots": True},
                    result=[human, robot])
    telegram.expect("getChatAdministrators", {"chat_id": -42, "return_bots": False},
                    result=[human])
    async with telegram.bot() as bot:
        assert [m.user.id for m in await bot.get_chat_administrators(-42)] == [7]
        message = bt.Message.from_dict(bot, {"message_id": 1, "date": 1,
            "chat": {"id": -42, "type": "supergroup"}, "message_thread_id": 3})
        assert [m.user.id for m in await message.get_chat_administrators(return_bots=True)] == [7, 9]
        assert [m.user.id for m in await message.get_chat_administrators(return_bots=False)] == [7]
    assert telegram.matched_count == 3

    bale = bt.OfflineBotScenario(platform="bale")
    bale.expect("getChatAdministrators", {"chat_id": -42}, result=[human])
    async with bale.bot() as bot:
        assert len(await bot.get_chat_administrators(-42, return_bots=None)) == 1
        for flag in (True, False):
            try:
                await bot.get_chat_administrators(-42, return_bots=flag)
            except TypeError:
                pass
            else:
                raise AssertionError("Unsupported Bale option")
    assert bale.matched_count == 1


asyncio.run(main())
```

هر بار یک درخواست فقط‌خواندنیِ ساختگی است. کتابخانه برای True رباتی اضافه یا برای False رباتی را به‌صورت محلی حذف نمی‌کند؛ فقط درخواست و پاسخ معتبر گزارش‌شدهٔ سرویس را پردازش می‌کند. کامل بودن فهرست، حضور کنونی هر مدیر یا مجوز انجام عمل ثابت نمی‌شود. کنترل نقش بومیِ بالا باقی است. گزینهٔ None حتی برای مسیرهای Message با سازگارکننده‌های قدیمی، همان فراخوانی قبلی را بدون کلید جدید اجرا می‌کند؛ اگر override سفارشی می‌نویسید و می‌خواهید از گزینهٔ جدید استفاده کنید، امضا و پیاده‌سازی آن را هم بررسی کنید. [مرجع تلگرام](https://core.telegram.org/bots/api#getchatadministrators).
