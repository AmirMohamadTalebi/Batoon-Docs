# آزمایش ربات بدون اتصال به بله

> **افزوده‌های نسخهٔ 1.0.3:** [تغییرها و نمونه‌های هم‌نسخه](release-103-local.md).

> برای **نسخهٔ 1.0.2** یک [سناریوساز آفلاینِ JSON](offline-scenario-preview.md) هم آماده شده است. مراحل پایین برای شیوهٔ قبلی MockTransport هستند.

برای بررسی کد بازو لازم نیست به بله پیام واقعی بدهید. در تست آفلاین یک رویداد و جوابِ بله می‌سازید؛ اما مسیریاب، هندلر و ساخت درخواست همان کدی است که در برنامه استفاده می‌کنید. جواب آمادهٔ تست را **دادهٔ ساختگی** یا fixture می‌نامیم.

| می‌خواهید چه چیزی را بسنجید؟ | انتخاب مناسب |
| --- | --- |
| Batoon در پایتون این پروژه نصب است؟ | [بررسی نصب، بدون توکن](#check-install) |
| بازوی خودم به `/start` درست جواب می‌دهد؟ | [تست آمادهٔ پروژه یا مثال آفلاین](#new-project-offline) |
| یک تغییر در کد Batoon مشکلی برای قابلیت‌های قبلی نساخته؟ | [تست‌های مخزن](#repository-tests) |
| بازوی آزمایشی واقعاً به بله وصل می‌شود؟ | تنها پس از موفقیت تمرین آفلاین، [چک‌لیست اجرای مجاز](operator-checklist.md)؛ نه با توکن تمرین. |

<a id="check-install"></a>

## بررسی نصب با همان پایتون پروژه

از [راهنمای نصب](quickstart.md#choose-install) یک مسیر را انتخاب کنید: نصب **PyPI فقط برای نسخهٔ موجود در آنجا**، فایل **wheel** با وابستگی‌های در دسترس، یا **ZIP آفلاین آماده** که وابستگی‌ها را همراه دارد. اگر نسخهٔ موردنظر در PyPI موجود نیست و فایل بسته هم ندارید، برای تمرین [از سورس نصب کنید](quickstart.md#install-from-source). ZIP سورس گیت‌هاب همان بستهٔ آفلاین نیست. اگر نصب از سورس یا wheel به دانلود وابستگی نیاز داشته باشد، این مرحله با اجرای تست فرق دارد.

پس از نصب، از پوشهٔ والدِ `.venv` این فرمان‌ها را اجرا کنید. لازم نیست محیط مجازی را فعال کنید یا توکنی وارد کنید. برای wheel یا ZIP، از پوشه‌ای خارج از سورس Batoon استفاده کنید؛ اگر محیط مجازی در جای دیگری است مسیر کامل پایتون آن را بدهید. [توضیح تفاوت نسخهٔ نصب و کدِ واردشده](quickstart.md#match-installed-docs).

**ویندوز (PowerShell)**

```powershell
.\.venv\Scripts\python.exe -m pip show batoon
.\.venv\Scripts\python.exe -m pip check
.\.venv\Scripts\python.exe -m batoon --version
```

**لینوکس و macOS (Bash)**

```bash
./.venv/bin/python -m pip show batoon
./.venv/bin/python -m pip check
./.venv/bin/python -m batoon --version
```

نسخهٔ نشان‌داده‌شده را با نسخهٔ فایل نصب یا کدی که نصب کرده‌اید مقایسه کنید. `pip check` فقط سازگاری وابستگی‌های نصب‌شده را می‌سنجد؛ موفقیت این مرحله نه انتشار در PyPI است، نه اعتبار توکن یا تحویل پیام را تأیید می‌کند. اگر `doctor` را هم آزمایش کردید، `missing or blank` برای تمرین بی‌توکن طبیعی است؛ [رفتار فرمان](quickstart.md#cli-doctor) را ببینید.

<a id="repository-tests"></a>

## اجرای تست‌های خود کتابخانه

این دستور برای **توسعه‌دهنده‌ای است که پوشهٔ مخزن و پوشهٔ `tests` را دارد**. بعد از [نصب از سورس](quickstart.md#install-from-source)، از همان پوشهٔ حاوی `pyproject.toml` اجرا کنید. اگر فقط wheel یا ZIP نصب را دارید، ابتدا به [تست پروژهٔ تازه](#new-project-offline) بروید؛ تست‌های مخزن لازم نیستند.

**ویندوز (PowerShell)**

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests -v
```

**لینوکس و macOS (Bash)**

```bash
./.venv/bin/python -m unittest discover -s tests -v
```

تست‌ها روی `unittest` استاندارد پایتون و `httpx.MockTransport` (از وابستگی‌های خود Batoon) تکیه دارند. به توکن واقعی، حساب بله یا اتصال شبکه برای اجرای تست‌ها نیازی ندارند. در صورت نصب نبودن بسته‌ها، تنها مرحلهٔ نصب ممکن است نیاز به اینترنت داشته باشد.

برای اجرای فقط آزمون نمونه‌های مستندات، در PowerShell:

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests -p "test_docs_examples.py" -v
```

در Bash:

```bash
./.venv/bin/python -m unittest discover -s tests -p "test_docs_examples.py" -v
```

[`test_docs_examples.py`](https://github.com/AmirMohamadTalebi/Batoon/blob/main/tests/test_docs_examples.py) به‌طور پیش‌فرض README مخزن کتابخانه و نمونه‌های ذخیره‌شده در `tests/fixtures/guide_examples.json` را می‌خواند؛ قبولی آن به‌تنهایی تأیید آخرین محتوای سایت نیست. اگر مخزن جداگانهٔ [Batoon-Docs](https://github.com/AmirMohamadTalebi/Batoon-Docs) را در نسخهٔ متناظر با کد دارید، پیش از اجرای همان فرمان، مسیر ریشهٔ آن مخزن (پوشهٔ حاوی `docs`) را تعیین کنید. نمونه برای دو مخزن کنار هم:

**PowerShell**

```powershell
$env:BATOON_DOCS_ROOT = "$PWD/../Batoon-Docs"
```

**Bash**

```bash
export BATOON_DOCS_ROOT="$PWD/../Batoon-Docs"
```

درستی مسیر را بررسی کنید؛ اگر پوشه وجود نداشته باشد، آزمونِ مستندات خطا می‌دهد. پس از تنظیم مسیر معتبر، آزمون به‌جای نمونه‌های ذخیره‌شده متن همان نسخهٔ مستندات محلی را می‌خواند، نه سایت زنده؛ README همچنان از مخزن کتابخانه خوانده می‌شود. برای برگشت به نمونه‌های داخلی، در PowerShell از `Remove-Item Env:BATOON_DOCS_ROOT` و در Bash از `unset BATOON_DOCS_ROOT` استفاده کنید.

برای [تمرین کاتالوگ صفحه‌بندی‌شده](examples/paginated-catalog.md) نیز در نسخهٔ کد هم‌نسخه با این راهنما، الگوی `-p` را با `test_paginated_catalog_docs.py` عوض کنید؛ آن fixture تعداد و مقصد ویرایش‌ها و جلوگیری از تغییر کاتالوگ با کلیک غیرمجاز را می‌سنجد. این فایل آزمون در مخزن کتابخانه است؛ برای تطبیق با مستندات جداگانه، همین تنظیم مسیر را انجام دهید.

### آزمون نصبِ بسته در Windows با اجرای تست‌ها در پوشهٔ مخزن فرق دارد

فرمان بالا برای توسعه از سورس است. در تعریف بررسی بستهٔ توسعه برای Windows، wheel دقیق در یک محیط مجازی تازه نصب می‌شود و مفسرِ جداشده از checkout، از پوشهٔ موقت، مجموعهٔ کامل تست‌های کتابخانه را کشف می‌کند. فایل‌های تست و نمونه‌های ذخیره‌شدهٔ مخزن (یا مستندات جداگانه با مسیر صریح) همچنان به‌عنوان دادهٔ آزمایشی خوانده می‌شوند؛ ماژول `batoon` از wheel نصب‌شده می‌آید، نه از پوشهٔ سورس. مثلاً برای سنجش رفتار «بسته نصب نشده»، fixture فرادادهٔ نصب را شبیه‌سازی می‌کند؛ لازم نیست بستهٔ نصب‌شده را واقعاً حذف کرد.

برای نگه‌دارنده‌ها: گردش‌کار GitHub فقط دستی است. شاخهٔ نامزد و SHA کامل همان commit را همراه نسخهٔ دقیق بسته وارد کنید. هر رانر پیش از اجرای تست، نامزد را تطبیق می‌دهد و فقط بین ۰۴:۰۰ و پیش از ۰۴:۱۰ به وقت تهران می‌تواند کار را شروع کند. اگر GitHub با تأخیر برسد یا SHA و نسخه یکی نباشد، نتیجه «تست نشد» است، نه قبولی. گزینهٔ اجرای دوبارهٔ یک اجرای قبلی پذیرفته نمی‌شود؛ در نوبت مجاز، یک اجرای دستی تازه با SHA و نسخهٔ نامزد بسازید. بررسی نامزد ثبت‌شده‌ای که هنوز به GitHub فرستاده نشده، فقط در محیط محلی ممکن است.

در بررسی wheel لینوکس نیز تمرین مستند تکرار پیام آفلاین از پوشهٔ موقت و با همان wheel نصب‌شده اجرا می‌شود؛ در بررسی کامل Windows همین تمرین جزو مجموعهٔ کامل است. این وصف مسیر تعریف‌شده برای بررسی نامزد است، نه گزارش موفقیت یک نسخهٔ پیش‌نمایش. ساخت wheel ممکن است دانلود لازم داشته باشد؛ نصب از فایل‌های آماده و اجرای تستِ ساختگی از حساب بله یا توکن استفاده نمی‌کند. [معیار آمادگی Beta و گزارش‌های نسخه‌دار](beta-readiness.md)

<a id="new-project-offline"></a>

## آزمایش پروژهٔ تازه‌ای که با CLI می‌سازید

اگر هنوز پروژه‌ای ندارید، با `init --with-test` فایل بازو و تست آفلاین آن را یک‌جا بسازید. دستورها را در پوشهٔ والدِ `.venv` اجرا کنید و نام پوشهٔ تازه را انتخاب کنید؛ `init` روی پوشهٔ موجود چیزی نمی‌نویسد.

**ویندوز (PowerShell)**

```powershell
.\.venv\Scripts\python.exe -m batoon init "first bot test" --with-test
.\.venv\Scripts\python.exe -m unittest discover -s "./first bot test" -p "test_bot.py" -v
```

**لینوکس و macOS (Bash)**

```bash
./.venv/bin/python -m batoon init "first bot test" --with-test
./.venv/bin/python -m unittest discover -s "./first bot test" -p "test_bot.py" -v
```

`-s` پوشهٔ تست و `-p` الگوی نام فایل است. انتظار این نمونه `Ran 1 test` و `OK` است؛ اگر `Ran 0 tests` دیدید، هنوز رفتار بازو بررسی نشده و باید مسیر و نام فایل را درست کنید. تست از همان هندلر `bot.py` استفاده می‌کند و دو ورودی را می‌دهد: `/start` باید دقیقاً یک پاسخ بسازد، و یک متن نامرتبط نباید درخواستی بسازد. [توضیح گزینهٔ `--with-test`](quickstart.md#cli-init-with-test)

## آزمایش اولین فرمان

فرض کنید ربات قرار است در پاسخ به `/start` یک پیام سلام بفرستد. ابتدا یک مسیریاب و هندلر می‌سازیم. سپس به جای شبکهٔ واقعی، درخواست HTTP را داخل برنامه دریافت می‌کنیم.

بعد از نصب، اگر می‌خواهید خود `MockTransport` را ببینید، **کد کامل زیر** را با نام `offline_start.py` و کدگذاری UTF-8 در پوشهٔ والدِ `.venv` ذخیره کنید. برای این مثال داشتن `pyproject.toml` لازم نیست؛ با wheel نصب‌شده هم کار می‌کند. به توکن یا پیام دادن در بله نیاز نیست. برای اجرا از همان پوشه، دستور متناسب با ترمینال را بزنید:

**ویندوز (PowerShell)**

```powershell
.\.venv\Scripts\python.exe offline_start.py
```

**لینوکس و macOS (Bash)**

```bash
./.venv/bin/python offline_start.py
```

اگر تمرین موفق باشد، «آزمایش موفق بود» چاپ می‌شود و برنامه خودش بسته می‌شود.

```python
import asyncio
import json

import httpx
import batoon as bt

router = bt.Router()
sent = []


@router.command("start")
async def start(message):
    await message.reply("سلام!")


def fake_bale(request):
    assert request.method == "POST"
    assert request.url.path.endswith("/sendMessage")
    sent.append(json.loads(request.content))
    return httpx.Response(200, json={
        "ok": True,
        "result": {
            "message_id": 20,
            "chat": {"id": 42, "type": "private"},
            "text": "سلام!",
        },
    })


async def test():
    async with httpx.AsyncClient(
        transport=httpx.MockTransport(fake_bale), trust_env=False,
    ) as http:
        async with bt.Bot("TEST_TOKEN", http_client=http) as bot:
            await router.dispatch(bot, {
                "update_id": 1,
                "message": {
                    "message_id": 10,
                    "chat": {"id": 42, "type": "private"},
                    "text": "/start",
                },
            })

    assert sent == [{
        "chat_id": 42,
        "text": "سلام!",
        "reply_to_message_id": 10,
    }]
    print("آزمایش موفق بود")


asyncio.run(test())
```

برای ساخت تست خودتان، همین سه مرحله را دنبال کنید: **رویداد ساختگی بدهید**، **هندلر واقعی را اجرا کنید** و **درخواست‌های ساخته‌شده را با انتظار مقایسه کنید**. اینجا فقط چاپ «سلام» ملاک نیست: چتِ ساختگی ۴۲ و شمارهٔ پیام اصلی ۱۰ هم باید حفظ شوند. در تست دوم، به هندلر یک متن نامرتبط بدهید و بررسی کنید هیچ درخواست خروجی نساخته است.

از `TEST_TOKEN` فقط همراه با `MockTransport` استفاده کنید. وجود یک رشتهٔ ساختگی به‌تنهایی برنامه را آفلاین نمی‌کند؛ اگر کلاینت ساختگی را حذف کنید تماس واقعی با API ممکن می‌شود. برای برنامهٔ خودتان `unittest.IsolatedAsyncioTestCase` به شما اجازه می‌دهد همان هندلر ناهمگام را با `async def test_...` و انتظارهایی مثل `self.assertEqual(sent, expected)` بررسی کنید. [نمونه‌های تست آفلاین مخزن](https://github.com/AmirMohamadTalebi/Batoon/tree/main/tests)

<a id="offline-echo"></a>

## تکرار پیام عادی، بدون توکن یا اتصال به بله

اگر فقط بستهٔ Batoon و وابستگی‌هایش را نصب کرده‌اید و هنوز بازو یا اینترنت ندارید، یک قدم جلوتر بروید: برنامه هم به `/start` سلام می‌گوید و هم هر پیام عادیِ غیرخالی را تکرار می‌کند. کد کامل زیر را در پوشهٔ والدِ `.venv` با نام `offline_echo.py` ذخیره کنید و با همان محیط نصب‌شده اجرا کنید: در PowerShell از `& '.\.venv\Scripts\python.exe' offline_echo.py` یا در Bash از `./.venv/bin/python offline_echo.py` استفاده کنید.

```python
import asyncio
import json

import batoon as bt
import httpx

sent = []


def fake_bale(request):
    assert request.method == "POST"
    assert request.url.path.endswith("/sendMessage")
    body = json.loads(request.content)
    sent.append(body)
    return httpx.Response(200, json={"ok": True, "result": {
        "message_id": 100 + len(sent), "chat": {"id": 42, "type": "private"},
        "text": body["text"],
    }})


async def offline_echo_demo():
    async with httpx.AsyncClient(
        transport=httpx.MockTransport(fake_bale), trust_env=False,
    ) as http:
        app = bt.App(bt.Bot("SYNTHETIC_ONLY", http_client=http))

        @app.command("start")
        async def start(message: bt.Message):
            await message.reply("سلام!")

        @app.on_message
        async def echo(message: bt.Message):
            text = message.text
            if text is not None and text.strip():
                await message.reply(text)

        for uid, mid, text in ((1, 10, "/start"), (2, 11, "پیام تمرینی"),
                               (3, 12, "پیام تمرینی"), (4, 13, " ")):
            await app.dispatch({"update_id": uid, "message": {
                "message_id": mid, "chat": {"id": 42, "type": "private"}, "text": text,
            }})

    assert [(body["chat_id"], body["reply_to_message_id"], body["text"]) for body in sent] == [
        (42, 10, "سلام!"), (42, 11, "پیام تمرینی"), (42, 12, "پیام تمرینی"),
    ]
    print("سه پاسخ آفلاین درست ساخته شد.")


asyncio.run(offline_echo_demo())
```

دو پیام متفاوت با متن یکسان، هر دو باید پاسخ جدا بگیرند؛ پیام فقط شامل فاصله هیچ درخواستی نمی‌سازد. این تمرین تکرار متن در دو رویداد متفاوت را نشان می‌دهد، نه دریافت دوبارهٔ یک رویداد. `MockTransport` شبکه را جایگزین می‌کند؛ `SYNTHETIC_ONLY` بدون آن ضمانت آفلاین نیست. اگر خواستید به بازوی واقعی وصل شوید، از [راهنمای تنظیم توکن](quickstart.md#setup-token) و `app.run()` در برنامهٔ شخصی استفاده کنید، نه از همین کد ساختگی.

<a id="offline-restart"></a>

## آزمون آفلاین توقف و بازیابی

اگر می‌خواهید دریافت دوبارهٔ یک رویداد را هم امتحان کنید، آزمون زیر را از همان پوشهٔ حاوی `pyproject.toml` اجرا کنید. فایل SQLite موقت است و هیچ توکن یا درخواست واقعی لازم نیست.

**ویندوز (PowerShell)**

```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests -p "test_project_stores.py" -k test_polling_and_host_webhook_isolate_two_projects_across_restart -v
```

**لینوکس و macOS (Bash)**

```bash
./.venv/bin/python -m unittest discover -s tests -p "test_project_stores.py" -k test_polling_and_host_webhook_isolate_two_projects_across_restart -v
```

در پایان باید `Ran 1 test` و `OK` ببینید. در این آزمون، پس از راه‌اندازی مجدد polling، رویداد قدیمی دوباره پردازش نمی‌شود. در وب‌هوک شبیه‌سازی‌شده هم اگر بعد از یک ارسال ساختگی خطا رخ دهد، رسید «نامشخص» می‌ماند و تحویل دوباره همان تابع را اجرا نمی‌کند. این نتیجه دربارهٔ همین سناریو و برنامهٔ آزمایشی است؛ تحویل واقعی یا اثر بیرونیِ دقیقاً یک‌بار را تضمین نمی‌کند.

## این تست‌ها چه چیزی را تأیید می‌کنند؟

| بخش | مورد آزمایش |
| --- | --- |
| مسیریابی | فرمان، نام مستعار، آرگومان، فیلترهای ترکیبی و callback |
| کلاینت | ساخت درخواست و پاسخ، خطای شبکه، خطای API، JSON نامعتبر و پنهان ماندن توکن در متن خطا |
| polling | ترتیب آپدیت‌ها، جلوگیری از تکرار، retry محدود، webhook فعال و عدم تأیید آپدیت ناموفق |
| ذخیرهٔ موقعیت | خواندن و نوشتن offset در SQLite و بازیابی پس از باز کردن دوباره |
| کیبورد | ساخت دکمه و ساختار JSON، رد ترکیب نامعتبر و URL ناامن مینی‌اپ |

مثلاً یک تست می‌تواند نشان دهد درخواست پاسخ دقیقاً یک بار برای شناسهٔ گفت‌وگوی آزمایشی ساخته شد؛ ثابت نمی‌کند پیام در برنامهٔ بلهٔ کاربر نمایش داده می‌شود. آزمون آفلاین اعتبار توکن، دسترسی شبکهٔ میزبان، مجوز گفتگو، محدودیت‌های واقعی سرویس یا تحویل پیام را هم تأیید نمی‌کند. برای سنجش این‌ها، بازوی آزمایشیِ مجاز با مقصد مشخص لازم است؛ [چک‌لیست اجرای واقعی](operator-checklist.md) را ببینید.

## در صورت خطا

- `ModuleNotFoundError`: [نسخه و محل نصب](#check-install) را با مسیر همان مفسر بررسی کنید؛ با `pip` یک محیط نصب و با `python` محیط دیگری اجرا نکنید.
- `Ran 0 tests`: از پوشهٔ والدِ پروژه مسیر `-s` را بازبینی کنید. فایلی که اسمش `test_bot.py.txt` است هم پیدا نمی‌شود.
- `FAIL` یا `AssertionError`: خروجی واقعی و مورد انتظار را مقایسه کنید. اگر مثلاً پاسخ به چت غلط ساخته شده، تست را صرفاً با تغییر مقدار مورد انتظار سبز نکنید.
- خطای شبکه در تمرین آفلاین: قبل از وارد کردن هر توکنی، بررسی کنید که `MockTransport` واقعاً به همان Bot داده شده باشد. برای گزارش خطا، توکن، URL کامل، دادهٔ خام و اطلاعات کاربران واقعی را حذف کنید.
