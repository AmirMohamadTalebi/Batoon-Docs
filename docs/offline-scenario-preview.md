# آزمایش مسیر ربات با سناریوی آفلاین

> **برای Batoon 1.0.2.** این نسخه در GitHub Releases و PyPI منتشر و فایل‌ها تأیید شده‌اند؛ [نسخه و هش بسته‌ها](releases.md). مثال‌ها آفلاین و ساختگی‌اند؛ آن‌ها را به نسخه‌های قدیمی‌تر تعمیم ندهید.

اگر بازو باید به `/start` جواب دهد، به فرمان ناشناس جواب ندهد و خطای سرویس را درست گزارش کند، دیگر لازم نیست برای هر تست تابع HTTP و ثبت درخواست‌ها را از اول بنویسید. `OfflineBotScenario` برای همین مسیر یک Bot با توکن ساختگی و HTTP کاملاً محلی می‌دهد. اول انتظار را تعریف می‌کنید، سپس **کد واقعی هندلر خودتان** را اجرا می‌کنید؛ اگر روشی، مقصدی یا پارامترهای JSON اشتباه باشد، تست خطا می‌دهد.

## یک تست کوچک برای هر دو بستر

```python
import asyncio

import batoon as bt


async def check(platform):
    chat = {"id": 42, "type": "private"}
    quote = ({"reply_to_message_id": 1} if platform == "bale"
             else {"reply_parameters": {"message_id": 1}})
    scenario = bt.OfflineBotScenario(platform=platform)
    scenario.expect("sendMessage", {"chat_id": 42, "text": "سلام!", **quote},
                    result={"chat": chat, "message_id": 9, "date": 1, "text": "سلام!"})
    scenario.expect_response("getMe", {}, status_code=429, response={
        "ok": False, "error_code": 429, "description": "Synthetic rate limit",
        "parameters": {"retry_after": 2},
    })

    async with scenario.bot() as bot:
        app = bt.App(bot)

        @app.command("start")
        async def start(message):
            sent = await message.reply("سلام!")
            assert sent.message_id == 9

        for index, text in enumerate(("/start", "/unknown"), 1):
            await app.dispatch({"update_id": index, "message": {
                "message_id": index, "chat": chat, "date": 1, "text": text,
            }})
        try:
            await bot.get_me()
        except bt.APIError as error:
            assert error.status_code == 429 and error.retry_after == 2
        else:
            raise AssertionError("Expected mock API error")

    assert scenario.matched_count == 2 and scenario.remaining_count == 0
    print(platform, "OK")


async def main():
    for platform in ("bale", "telegram"):
        await check(platform)


if __name__ == "__main__":
    asyncio.run(main())
```

خروجی باید `bale OK` و `telegram OK` باشد. هیچ توکن محیطی خوانده نشده و درخواست واقعی به پیام‌رسان ارسال نشده است. `expect` پاسخ موفق ساختگی می‌سازد؛ `expect_response` بدنهٔ JSON و وضعیت HTTP دلخواه برای تمرین خطا را می‌پذیرد. نتیجهٔ مصنوعی را خودتان تعریف می‌کنید؛ این ابزار رفتار سمت سرور را حدس نمی‌زند.

## شبیه‌سازی قطع ارتباط یا نرسیدن پاسخ

پاسخ خطای API با قطع ارتباط فرق دارد: شاید درخواستِ ارسال متن به سرویس رسیده باشد، ولی پاسخی دریافت نکنید. در نسخهٔ 1.0.2، `scenario.expect_network_error(method, params, *, kind="read")` همین وضعیت را بدون mock دستی و بدون اینترنت تمرین می‌کند. kind فقط یکی از read (خطای خواندن)، connect (خطای اتصال) یا timeout (مهلت خواندن ساختگی) است؛ حالت پیش‌فرض read است. هیچ تأخیر واقعی، سوکت یا استثنای دلخواه برنامه ایجاد نمی‌شود. درخواست JSON درست ابتدا مثل بقیهٔ انتظارها تطبیق داده و مصرف می‌شود، سپس خطای ثابت ساختگی رخ می‌دهد؛ روی مسیر native کلاینت آن را NetworkError گزارش می‌کند.

در مثال زیر، بخش اول متن چندبخشی رسید دارد، پاسخ بخش دوم به شکل ساختگی از دست می‌رود و بخش سوم اصلاً درخواست نمی‌شود. از نبودن رسید بخش دوم نمی‌توان نتیجه گرفت که در محیط واقعی ارسال نشده است.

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
            try:
                await batch.send()
            except bt.NetworkError:
                assert batch.phase == "uncertain" and batch.attempted_count == 2
                assert tuple(h.message_id for h in batch.completed_handles) == (51,)
            else:
                raise AssertionError("Expected a synthetic network error")
        assert scenario.matched_count == 2 and scenario.remaining_count == 0
        print(platform, "one receipt, two attempts")


if __name__ == "__main__":
    asyncio.run(main())
```

این تست دو درخواست ساختگی تطبیق‌یافته در هر بستر دارد، ولی فقط یک رسید معتبر. اگر کد درخواست دوم را اشتباه بفرستد، درخواست سوم بفرستد یا انتظار باقی بماند، قواعد خطای سناریو هنوز برقرارند. سیاست تکرار متدها و حلقهٔ polling عوض نمی‌شود؛ هر درخواست بعدی باید انتظار جداگانه داشته باشد. شمار matched_count نه شمار تحویل، نه تأیید اثر واقعی درخواست است. وضعیت نامعلوم را در برنامهٔ واقعی مستقل بررسی کنید، به صورت خودکار از روی این شمار ارسال را تکرار نکنید.

## آزمایش Retry-After بدون ساخت MockTransport دستی

در نسخهٔ 1.0.2، expect_response علاوه بر بدنهٔ JSON و status_code می‌تواند `headers=(("Retry-After", "17"),)` بگیرد. این امکان فقط برای هدر تشخیصی Retry-After است، نه تغییر Content-Type، Location، cookie، encoding یا رفتار HTTP. ورودی تاپل معمولی از زوج‌های معمولی رشتهٔ ASCII است؛ بزرگی/کوچکی حروف نام مهم نیست، ترتیب و فیلدهای تکراری حفظ می‌شوند. حداکثر ۱۶ زوج، ۴۰۹۶ بایت برای هر مقدار و ۱۶ KiB برای مجموع هدرهای هر انتظار؛ مقدار فقط ASCII چاپ‌پذیر یا تب مجاز دارد. ورودی نامعتبر قبل از ثبت انتظار رد می‌شود. وضعیت و بدنهٔ JSON ساختگی، سقف کل سناریو و تطبیق دقیق درخواست مثل قبل‌اند.

```python
import asyncio

import batoon as bt


async def main():
    for platform in ("bale", "telegram"):
        scenario = bt.OfflineBotScenario(platform=platform)
        error = {"ok": False, "error_code": 429, "parameters": {"retry_after": 7}}
        scenario.expect_response("getMe", {}, status_code=429, response=error,
                                headers=(("Retry-After", "17"),))
        scenario.expect_response("getMe", {}, status_code=503, response=error,
                                headers=(("Retry-After", "17"), ("retry-after", "17")))
        async with scenario.bot() as bot:
            for expected in (17, None):
                try:
                    await bot.get_me_user()
                except bt.APIError as exc:
                    assert exc.http_retry_after_seconds == expected
                    assert exc.retry_after == 7
                else:
                    raise AssertionError("Expected the synthetic API error")
        assert scenario.matched_count == 2
        print(platform, "header diagnostics OK")


if __name__ == "__main__":
    asyncio.run(main())
```

درخواست اول گزارش معتبر دارد؛ دومی هدر تکراری و بنابراین مقدار None در ویژگی تشخیصی HTTP دارد، در حالی که retry_after بدنهٔ JSON هر دو ۷ است. حتی مقدار ساختگی نامعتبر ولی از نظر شکل هدر ایمن (مثلاً "0") برای آزمودن رفتار SDK قابل ثبت است. این آزمون دو درخواست ساختگی در هر بستر دارد؛ نه تماس زنده، نه مجوز تکرار، نه تغییر سیاست polling/ارسال. متدهای خام طبق قرارداد قبلی، نشانهٔ HTTP را استخراج نمی‌کنند. [شرح تشخیص HTTP](b3-rate-progress-http-preview.md).

## تست آماده در پروژهٔ تازه

در نسخهٔ 1.0.2، CLI با گزینهٔ `--with-test` فایل `test_bot.py` تازه را مستقیماً با OfflineBotScenario می‌سازد. برای نمونه در یک پوشهٔ **جدید**:

```bash
python -m batoon init "my first bot" --platform telegram --with-test
python -m unittest discover -s "./my first bot" -p "test_bot.py" -v
```

برای بله `--platform bale` بدهید یا گزینهٔ بستر را حذف کنید. تست تولیدشده همچنان پاسخ دقیق /start و بی‌پاسخ‌بودن متن ناشناخته را می‌سنجد، بدون ساخت MockTransport دستی یا توکن واقعی. اگر متن پاسخ را عمداً عوض کردید، انتظار `scenario.expect` را در همان فایل تست به‌روز کنید. پروژه‌ها و فایل‌های قبلی دست‌نخورده می‌مانند؛ کتابخانه آن‌ها را خودکار مهاجرت نمی‌دهد. [راهنمای فایل‌های پروژهٔ تولیدشده](starter-tools.md)

## ثبت نسخهٔ Batoon برای انتقال پروژه

در نسخهٔ 1.0.2 می‌توانید هنگام ساخت یک **پوشهٔ جدید** با --with-requirements، فایل requirements.txt را نیز بسازید:

```bash
python -I -m batoon init "portable bot" --with-requirements --with-test
```

فایل فقط یک خط batoon==<نسخهٔ عمومی نصب‌شده> دارد؛ نسخه از metadata همان مفسر خوانده می‌شود. مثلاً با بستهٔ 1.0.2 در همان مفسر، خط batoon==1.0.2 ساخته می‌شود. نسخه‌ای جز نسخهٔ واقعیِ نصب‌شده جایگزین نمی‌شود. اگر نسخهٔ عمومی معتبر پیدا نشود یا بسته پسوند ساخت محلی (+local) داشته باشد، بدون ساخت پوشه خطای عمومی می‌گیرید. به این ترتیب شناسهٔ خصوصی ساخت محلی چاپ یا ثبت نمی‌شود و نسخهٔ دیگر به‌جایش انتخاب نمی‌شود.

برای انتقال به محیط جدید، بعد از تأیید منبع نصب مورداعتماد و وجود نسخه، می‌توانید دستی python -m pip install -r requirements.txt را با مفسر آن محیط اجرا کنید. init هیچ بسته‌ای نصب نمی‌کند، به شبکه وصل نمی‌شود و فایل‌های موجود را تغییر نمی‌دهد. فایل فقط pin مستقیم نسخهٔ بسته است، نه قفل وابستگی‌های غیرمستقیم، هش فایل، تضمین همان بایت‌های wheel یا بستهٔ آفلاین. با project-check --with-requirements در پوشهٔ پروژه فقط وجود فایل عادیِ غیرخالی را بررسی کنید؛ محتوا یا درستی pin تأیید نمی‌شود. گزینهٔ جدید روی پروژه‌های بدون آن اثری ندارد و برای بله یا تلگرام قابل استفاده است.

## تمرین خطای هندلر وب‌هوک در پروژهٔ اختیاری

در نسخهٔ 1.0.2، ترکیب صریح --with-test و --with-webhook-example برای بله یا تلگرام دو آزمون در test_webhook_example.py می‌سازد: آزمون قبلی برای اجرای موفق و جلوگیری از تکرار (همراه بررسی ورودی و فرمان‌ها)، و آزمون تازه که یک هندلر ساختگی خطا می‌دهد. سپس App تازه و همان دفتر رسید SQLite موقت دوباره ساخته می‌شوند؛ رویداد تکراری باید uncertain بماند و هندلر بار دوم اجرا نشود. این تست هیچ سرور، وب‌هوک واقعی یا درخواست شبکه راه نمی‌اندازد.

```bash
python -m batoon init "webhook practice" --platform telegram --with-test --with-webhook-example
```

در پوشهٔ تازه و با همان مفسر پایتون نصب‌شده، دستور python -E -m unittest -v test_webhook_example را اجرا کنید. برای بله گزینهٔ بستر را حذف کنید یا --platform bale بدهید. دو آزمون موفق یعنی رفتار تعریف‌شدهٔ محلی نمونه درست است، نه احراز اصالت HTTP، اثر خارجی یا تضمین اجرای دقیقاً یک‌بار. اگر نتیجهٔ واقعی نامعلوم شد، بدون بررسی مستقل آن را تکرار نکنید. فقط پروژهٔ تازه با هر دو گزینه این نمونه را می‌گیرد؛ فایل‌های قدیمی یا پروژه‌های بدون این گزینه‌ها تغییر نمی‌کنند.

## بررسی تداخل نام فایل با کتابخانهٔ استاندارد پایتون

گاهی فایل محلی به نام asyncio.py، json.py یا unittest.py باعث می‌شود اجرای ربات یا تست، به جای ماژول استاندارد، فایل خود پروژه را پیدا کند. در نسخهٔ 1.0.2، از ریشهٔ پروژه و با مفسر نصب‌شدهٔ Batoon، گزینهٔ اختیاری زیر را اجرا کنید:

```bash
python -I -m batoon project-check --check-stdlib-shadowing
```

این گزینه فقط شش نام ثابت asyncio، json، typing، logging، unittest و pathlib را برای فایل .py و پوشهٔ دارای __init__.py در ریشهٔ پروژه بررسی می‌کند. اگر مثلاً asyncio.py با وضعیت potential گزارش شد، این احتمال تداخل است؛ نام فایل پروژه و importهای خود را بررسی و در صورت لزوم آگاهانه تغییر دهید، سپس همین بررسی و تست آفلاین را دوباره اجرا کنید. فایل خالی هم ممکن است تداخل ایجاد کند. مسیر غیرعادی/غیرقابل‌بررسی، وضعیت نامطمئن است نه نتیجهٔ سالم؛ ابزار از مسیر پیوند یا reparse مشاهده‌شده عبور نمی‌کند. فایل‌ها را نمی‌خواند یا اجرا نمی‌کند، نام تصادفی در پروژه نمی‌کاود، چیزی را خودکار تغییر نام نمی‌دهد و به شبکه وصل نمی‌شود.

با --json، فیلد جداگانهٔ stdlib_shadowing شامل ok و modules و وضعیت نام‌هاست. نتیجهٔ پیش‌فرض project-check بدون این گزینه تغییر نکرده و می‌توان این گزینه را با --check-import-shadowing، --check-httpx-shadowing یا --check-syntax ترکیب کرد؛ فقط در حالت آخر خواندن محدود سورس طبق قرارداد آن گزینه انجام می‌شود. این بررسی مسیر واقعی import پایتون نیست: رفتار بزرگی/کوچکی حروف و نوع فایل‌سیستم متفاوت است، مسیرهای دیگر sys.path، import hookها، ماژول‌های دیگر یا پسوندهای دیگر را بررسی نمی‌کند. وضعیت سالم فقط یعنی در مسیرهای ثابت بررسی‌شده نامزدی پیدا نشده است. گزینهٔ -I برای اجرای خود ابزار از محیط نصب‌شده است، نه تضمین سالم بودن اجرای پروژه.

## خطای تست چه معنایی دارد؟

- درخواست‌ها به ترتیب مصرف می‌شوند. ترتیب کلیدهای یک شیء JSON مهم نیست؛ مقادیر، ترتیب آرایه‌ها و انواع `true`، `1` و `1.0` جداگانه سنجیده می‌شوند. انتظارها در زمان تعریف به snapshot جدا تبدیل می‌شوند.
- اگر `/unknown` هم پاسخ بفرستد، مقصد/روش یا پارامترِ مرحلهٔ بعدی نمی‌خواند و تست فوراً خطای اضافه یا ناهماهنگی می‌دهد. حتی اگر هندلر آن AssertionError را بگیرد، وضعیت ناموفق باقی می‌ماند و خروج معمول از بافت `async with` مجدداً تست را ناموفق اعلام می‌کند. اگر درخواست موردانتظار اصلاً ارسال نشود، در پایان خطا می‌گیرید.
- خطای برنامه که از بافت بیرون برود، با خطای عدم تکمیل سناریو جایگزین نمی‌شود. برای آزمودن خطای API موردانتظار، آن را **داخل** همین بافت مانند نمونه بگیرید؛ `scenario.assert_complete()` هم بررسی صریحِ جداگانه است. شمارهای matched_count و remaining_count تعداد تطبیق‌های محلی‌اند، نه رسید تحویل واقعی.

محدودهٔ آزمایش: یک Bot ساختگی برای یک سناریوی ترتیبی، حداکثر ۲۵۶ درخواست موردانتظار، ۱ MiB برای هر بدنه و ۸ MiB برای کل دادهٔ سناریو؛ فقط مقادیر سادهٔ JSON با UTF-8 معتبر بررسی می‌شوند. HTTP غیرمنتظره، دانلود GET و multipart عمداً پاسخ ساختگیِ موفق نمی‌گیرند. این ابزار شبکهٔ Bot ساخته‌شده را جایگزین می‌کند، نه اینترنت یا دسترسی فایلِ کدهای دیگرِ برنامه؛ در تستِ حساس آن‌ها را هم جداگانه mock و محدود کنید. متن درخواست یا پاسخ و توکن در پیام خطای خود سناریو چاپ نمی‌شود. از دادهٔ ساختگی استفاده کنید؛ دادهٔ واقعی را وارد fixture آزمایش نکنید.

[راهنمای آزمون قبلی](testing.md) · [سایر قابلیت‌های نسخهٔ 1.0.2](b3-preview.md)
