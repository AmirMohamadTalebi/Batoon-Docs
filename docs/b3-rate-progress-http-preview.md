# بودجهٔ محلی، پیشرفت ارسال و نشانهٔ خطای HTTP

> **برای Batoon 1.0.2.** این نسخه در GitHub Releases و PyPI منتشر و فایل‌ها تأیید شده‌اند؛ [نسخه و هش بسته‌ها](releases.md). مثال‌ها آفلاین و ساختگی‌اند؛ آن‌ها را به نسخه‌های قدیمی‌تر تعمیم ندهید.

## کلیک با فرستندهٔ مبهم، سهمیهٔ کاربر را مصرف نمی‌کند

در مسیر native بله (Bot و CallbackQuery معمولی)، اگر در خود callback فیلد sender_chat غیر None باشد، User گزارش‌شده در from به تنهایی برای تعیین کلیک‌کنندهٔ فعلی کافی نیست. admit_callback، admit_update و inspect_update در این حالت no_current_actor می‌دهند، بدون مصرف سهمیه یا ایجاد کلید بودجه. در بله، sender_chat غایب یا null همچنان طبق قواعد قبلی بررسی می‌شود. sender_chat در پیام متصل، فرستندهٔ همان پیام است، نه کلیک‌کننده؛ آن را با فیلد سطح callback اشتباه نگیرید. تلگرام قواعد قبلی خود (رد حضور sender_chat سطح callback، حتی null) را دارد. adapterهای سفارشی با این اصلاح تغییر رفتار تازه پیدا نمی‌کنند.

```python
import asyncio

import batoon as bt


async def main():
    scenario = bt.OfflineBotScenario(platform="bale")
    async with scenario.bot() as bot:
        gate = bt.MessageRateGate(max_events=1, window_seconds=10)

        def event(outer):
            return bt.Update.from_dict(bot, {"update_id": 1, "callback_query": {
                "id": "demo", "data": "menu:1",
                "from": {"id": 7, "is_bot": False, "first_name": "Fixture"},
                "sender_chat": outer,
                "message": {"message_id": 8, "date": 1, "chat": {"id": 42, "type": "private"}},
            }})

        ambiguous = event({"id": 99})
        assert gate.inspect_update(ambiguous).status == "no_current_actor"
        assert gate.admit_callback(ambiguous.callback_query).status == "no_current_actor"
        assert gate.admit_update(ambiguous).status == "no_current_actor"
        assert gate.inspect_budget(chat_id=42, user_id=7).used == 0
        assert gate.admit_update(event(None)).status == "permitted"
    assert scenario.matched_count == 0


asyncio.run(main())
```

این یک اصلاح در سیاست بودجهٔ محلی است، نه تغییر sender_id عمومی یا Update.context، نه احراز هویت کلیک، مجوز مدیریت، جلوگیری از replay یا تأیید callback. پاسخ permitted فقط نتیجهٔ بودجهٔ محلی است؛ تطبیق هویت و اختیار را جداگانه بررسی کنید.

## مشاهدهٔ یکپارچهٔ پیشرفت ارسال چندبخشی

`batch.progress -> TextSendProgress` یک snapshot تازه و تغییرناپذیر شامل phase، planned_count، attempted_count و completed_count است. اعداد از همان وضعیت محلی و هم‌زمان خوانده می‌شوند. planned تعداد بخش‌های اولیه، attempted تعداد تلاش‌های آغازشده، completed تعداد رسیدهای معتبر ثبت‌شده است؛ هیچ متن، شناسهٔ مقصد یا دادهٔ خصوصی پیام در این مدل نیست. هنگام idle همهٔ شمارها جز planned صفرند؛ هنگام sending ممکن است یک تلاش بدون رسید در جریان باشد. بعد از خطا یا لغو، phase برابر uncertain است و تعداد اولیه حفظ می‌شود؛ بعد از موفقیت complete است.

```python
import asyncio

import batoon as bt


async def main():
    for platform in ("bale", "telegram"):
        scenario = bt.OfflineBotScenario(platform=platform)
        scenario.expect("sendMessage", {"chat_id": 42, "text": "a"}, result={
            "message_id": 51, "date": 1, "chat": {"id": 42, "type": "private"},
        })
        scenario.expect_network_error("sendMessage", {"chat_id": 42, "text": "b"})
        async with scenario.bot() as bot:
            batch = bt.TextSendBatch.from_text(bot, chat_id=42, text="abc", max_chars=1)
            before = batch.progress
            assert before == bt.TextSendProgress("idle", 3, 0, 0)
            try:
                await batch.send()
            except bt.NetworkError:
                assert batch.progress == bt.TextSendProgress("uncertain", 3, 2, 1)
            else:
                raise AssertionError("Expected synthetic loss")
            assert before.attempted_count == 0  # previous snapshot unchanged
            assert tuple(h.message_id for h in batch.completed_handles) == (51,)
        assert scenario.matched_count == 2


asyncio.run(main())
```

خواندن progress چیزی ارسال نمی‌کند یا نتیجهٔ تحویل را اثبات نمی‌کند. مثلاً ۱ از ۳ رسید ثبت‌شده به معنی ۱ پیامِ قطعاً دیده‌شده توسط کاربر نیست. اگر پاسخ بخش دوم نیامده، ممکن است در واقعیت ارسال شده باشد؛ همان batch یک‌بارمصرف است و خودکار تکرار نمی‌شود. [آدرس‌های محلی بخش‌های تکمیل‌شده](b3-actions-preview.md).

## نشانهٔ زمان انتظار از هدر HTTP

`APIError.http_retry_after_seconds: int | None` جدا از retry_after موجود است. روی مسیرهای native خصوصی نوع‌دار و دانلود فایل با HTTP 429/503، اگر یک هدر Retry-After معتبر از نوع delay-seconds گزارش شود، آن عدد مثبت تا ۹٬۹۹۹٬۹۹۹٬۹۹۹ را نگه می‌دارد. فاصله/تب ابتدا و انتها و صفرهای پیشرو مجازند؛ مقدار صفر، تکراری حتی برابر، تاریخ HTTP، نامعتبر یا بزرگ‌تر از سقف None است. پاسخ/نمایش سفارشی یا ناشناختهٔ HTTPX ممکن است None بدهد؛ مسیر معمول HTTPX 0.28/0.29 بررسی شده است. این نشانه در فراخوانی خام call یا get_me استخراج نمی‌شود؛ مقدار قبلی retry_after در مسیرهای قبلی حفظ شده است.

```python
import asyncio

import batoon as bt
import httpx


async def main():
    for platform in ("bale", "telegram"):
        calls = []

        def gateway(request):
            calls.append(request.url.path.rsplit("/", 1)[-1])
            return httpx.Response(503, content=b"synthetic gateway outage",
                                  headers={"Retry-After": " 00017 "})

        async with httpx.AsyncClient(transport=httpx.MockTransport(gateway), trust_env=False) as http:
            bot = bt.Bot("SYNTHETIC_ONLY", platform=platform, http_client=http)
            try:
                await bot.get_me_user()
            except bt.APIError as error:
                assert error.status_code == 503
                assert error.http_retry_after_seconds == 17
                assert error.retry_after is None
            else:
                raise AssertionError("Expected synthetic HTTP error")
        assert calls == ["getMe"]


asyncio.run(main())
```

پاسخ خطای ساختگی HTML/متن لزوماً JSON یا retry_after ندارد. در پاسخ JSON، دو نشانه می‌توانند هم‌زمان مقادیر متفاوت داشته باشند؛ آن‌ها را بی‌صدا جایگزین یکدیگر نکنید. HTTP-retry hint به سیاست polling قبلی اضافه نشده و نه زمان قطعیت بهبود سرویس، نه مجوز تکرار عملیات و نه وجود cooldown را تضمین می‌کند. در عملیات نامطمئن، ابتدا نتیجه و امکان تکرار را جداگانه بررسی کنید. [مرجع Retry-After](https://www.rfc-editor.org/rfc/rfc9110#section-10.2.3).

[سایر ابزارهای نسخهٔ 1.0.2](b3-preview.md) · [سناریوهای آفلاین](offline-scenario-preview.md)

## کیبورد اینلاین فقط برای آخرین بخش متن

فرض کنید متن طولانی راهنمای خرید به سه پیام تقسیم می‌شود و دکمهٔ «ادامه» فقط باید همراه آخرین بخشِ برنامه‌ریزی‌شده ارسال شود، نه هر سه بخش. آرگومان اختیاری `final_inline_keyboard: InlineKeyboard | None = None` در سازندهٔ بومی TextSendBatch و `TextSendBatch.from_text(...)` همین کار را می‌کند. هنگام آماده‌سازی، کیبورد بومی معتبر به شکل مستقل و محدود snapshot می‌شود؛ تغییر بعدی کیبورد اصلی روی برنامهٔ ارسال اثر نمی‌گذارد. هیچ پیام یا هندلر تازه‌ای در مرحلهٔ آماده‌سازی ایجاد نمی‌شود.

```python
import asyncio

import batoon as bt


async def main():
    for platform in ("bale", "telegram"):
        scenario = bt.OfflineBotScenario(platform=platform)
        keyboard = bt.InlineKeyboard().row(bt.InlineButton.callback("ادامه", "next"))
        expected_markup = keyboard.to_dict()
        quote = ({"reply_parameters": {"message_id": 8}} if platform == "telegram"
                 else {"reply_to_message_id": 8})

        def body(part, final=False):
            payload = {"chat_id": 42, "text": part, **quote}
            if final:
                payload["reply_markup"] = expected_markup
            return payload

        def receipt(message_id):
            return {"message_id": message_id, "date": 1,
                    "chat": {"id": 42, "type": "private"}}

        for part, message_id in (("a", 10), ("b", 11), ("c", 12)):
            scenario.expect("sendMessage", body(part, final=(part == "c")),
                            result=receipt(message_id))
        scenario.expect("sendMessage", body("a"), result=receipt(20))
        scenario.expect_response("sendMessage", body("b"), status_code=400,
                                 response={"ok": False, "description": "synthetic failure"})

        async with scenario.bot() as bot:
            batch = bt.TextSendBatch.from_text(
                bot, chat_id=42, text="abc", max_chars=1, reply_to_message_id=8,
                final_inline_keyboard=keyboard,
            )
            assert scenario.matched_count == 0
            keyboard.row(bt.InlineButton.callback("Later", "later"))
            await batch.send()
            assert [handle.message_id for handle in batch.completed_handles] == [10, 11, 12]
            assert batch.progress == bt.TextSendProgress("complete", 3, 3, 3)

            interrupted = bt.TextSendBatch(
                bot, chat_id=42, texts=("a", "b", "c"), reply_to_message_id=8,
                final_inline_keyboard=keyboard,
            )
            try:
                await interrupted.send()
            except bt.APIError:
                pass
            else:
                raise AssertionError("Expected synthetic middle-part failure")
            assert interrupted.progress == bt.TextSendProgress("uncertain", 3, 2, 1)
            assert [h.message_id for h in interrupted.completed_handles] == [20]
        assert scenario.matched_count == 5


asyncio.run(main())
```

پنج درخواست ساختگی در هر بستر: سه بخش اول به ترتیب ارسال شده‌اند و تنها بخش c کیبورد دارد. در مرتبهٔ دوم، پس از شکست بخش b، بخش c و کیبورد آن تلاش نمی‌شوند؛ کیبورد روی بخش a یا b منتقل نمی‌شود. هیچ تکرار خودکار یا انتساب رسید ساختگی به بخش تکمیل‌نشده وجود ندارد. اگر شکست هنگام خود بخش پایانی رخ دهد، ممکن است پیام یا کیبورد در سرویس اثر گذاشته باشد؛ نتیجهٔ نامطمئن را موفق یا شکست قطعی فرض نکنید.

None (پیش‌فرض) رفتار قبلیِ بدون markup را حفظ می‌کند؛ کیبورد اینلاین خالی نیز مقدار صریح است. کیبورد پاسخ (ReplyKeyboardMarkup) یا دیکشنری خام، زیرکلاس سفارشی و دادهٔ نامعتبر برای این گزینه پذیرفته نمی‌شوند. قواعد snapshot بومی، حداکثر ۶۴ ردیف، ۴ دکمه در هر ردیف و محدودیت‌های متن و بایت را محلی بررسی می‌کند. مقصد، تاپیک و پیام نقل‌قول‌شدهٔ همهٔ بخش‌ها طبق تنظیم صریح قبلی ثابت‌اند؛ شناسهٔ completed_handles از رسید هر بخش می‌آید، نه شناسهٔ پیام نقل‌قول. میان‌بر `MessageHandle.prepare_reply_text_batch` امضای قبلی را حفظ کرده است؛ برای کیبورد نهایی، مستقیماً TextSendBatch را با مختصات صریح بسازید. هیچ تضمینی دربارهٔ تحویل، نمایش دکمه‌ها، پشتیبانی همهٔ نوع‌های دکمه در هر بستر، یا مجوز/هویت کلیک‌کننده داده نمی‌شود.
