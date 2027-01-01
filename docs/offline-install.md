# نصب بدون اینترنت از ZIP

برای نسخه‌های تاریخی، [راهنمای ZIP نسخهٔ 1.0.2](offline-install-102.md) یا [راهنمای ZIP بتای دوم](offline-install-beta2.md) را ببینید.

اگر رایانهٔ مقصد به PyPI دسترسی ندارد و وابستگی‌ها هم روی آن نصب نیستند، یک ZIP آماده را به آن منتقل کنید. [دانلود ZIP نسخهٔ 1.0.3](https://github.com/AmirMohamadTalebi/Batoon/releases/download/v1.0.3/batoon-1.0.3-offline.zip) و [SHA256SUMS](https://github.com/AmirMohamadTalebi/Batoon/releases/download/v1.0.3/SHA256SUMS). گزینهٔ `Download ZIP` در منوی Code گیت‌هاب فقط کد منبع را می‌گیرد؛ برای این روش به **ZIP نصب آفلاین** نیاز دارید که wheelهای Batoon و وابستگی‌هایش را همراه دارد.

## ۱. بسته را بگیرید و قبل از استخراج بررسی کنید

- بررسی سازگاریِ ZIP این پروژه برای **Linux و Windows روی x86-64، با CPython 3.11، 3.12 یا 3.13** تعریف شده است. سازگاری با دستگاه ARM، macOS یا نسخهٔ دیگری از پایتون را بدون بررسیِ همان بسته فرض نکنید. رایانهٔ مقصد باید یکی از نسخه‌های پایتون و امکانات `venv` و `pip` را از قبل داشته باشد. ZIP نصب‌کنندهٔ پایتون یا pip نیست؛ سازگاری بستهٔ دقیق را از یادداشت انتشارش بررسی کنید. در اجرای رسمی این نسخه، Linux روی CPython 3.11، 3.12 و 3.13 و Windows بومی روی CPython 3.12 بررسی شدند. [نتایج آزمون‌ها](releases.md).
- روی رایانه‌ای که به منبع معتبر دسترسی دارد، ZIP مخصوص **همان نسخهٔ Batoon** و SHA-256 اعلام‌شده برای خود ZIP را بگیرید. ZIP را مثلاً با فلش منتقل کنید. هش مورد انتظار را از یادداشت انتشار یا کانال معتبر پروژه بگیرید، نه فقط از فایل داخل ZIP.
- در پوشهٔ فایل ZIP برای محاسبهٔ هش یکی از فرمان‌های زیر را اجرا کنید. نام فایل زیر مربوط به بستهٔ پایدار 1.0.3 است. هش مورد انتظار را از لینک بالا دریافت کنید.

**ویندوز (PowerShell)**

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath '.\batoon-1.0.3-offline.zip'
```

**لینوکس (Bash)**

```bash
sha256sum -- 'batoon-1.0.3-offline.zip'
```

SHA-256 ثبت‌شده برای همین ZIP نسخهٔ 1.0.3 برابر است با `5abf45224b21905af98a8f3d7ece3d6761c6a2353242a169fd33a1fc9c3d0b49`. آن را با [هش کنار فایل انتشار](https://github.com/AmirMohamadTalebi/Batoon/releases/download/v1.0.3/SHA256SUMS) تطبیق دهید.

اگر هش اعلام‌شده از منبع معتبر را ندارید یا با خروجی یکسان نیست، نصب نکنید. بعد از بررسی، ZIP را در پوشه‌ای تازه استخراج کنید و ترمینال را **داخل پوشه‌ای باز کنید که `requirements-offline.txt` و `wheelhouse` را کنار هم می‌بینید**. خلاصهٔ فرمان‌های نصب در `README-offline.txt` همراه بسته است. فایل `SHA256SUMS` برای سنجش فایل‌های داخل بسته است؛ جای هش معتبرِ خود ZIP را نمی‌گیرد.

اگر بسته را روی مقصد استخراج کرده‌اید، در **لینوکس** با `sha256sum --check SHA256SUMS` محتویات استخراج‌شده را هم بررسی کنید. این فهرست مجوز، راهنمای نصب، فایل وابستگی‌ها و هشت wheel را پوشش می‌دهد. یکی از wheelها خود Batoon است و هفت تای دیگر وابستگی‌های قفل‌شده‌اند. این ZIP دقیقاً HTTPX 0.29.0 دارد؛ بسته‌ها عبارت‌اند از Batoon 1.0.3، anyio 4.16.0، certifi 2026.11.20، h11 0.16.0، httpcore 1.0.9، HTTPX 0.29.0، idna 3.22 و typing-extensions 4.16.0؛ نصب یک نسخهٔ دلخواه از HTTPX آزمون همین بسته نیست.

ابزار آماده‌سازی پروژه، علاوه بر هش و نسخهٔ wheelها، نام فایل‌های درون wheel و اطلاعات لازم برای نصب در ویندوز و لینوکس را بررسی می‌کند. نسخهٔ نهایی ZIP باید همان متن راهنمای نصب، همان مجوز و همان wheelهای تأییدشده را داشته باشد. اگر بسته دست‌کاری شده یا بررسی برای آن ناموفق است، آن را با دست اصلاح نکنید؛ نسخهٔ درست و هش آن را دوباره از منبع معتبر بگیرید.

## ۲. از wheelهای داخل ZIP نصب کنید

اگر اسم پوشه فاصله دارد، مسیرش را در گیومه بگذارید. از پوشه‌ای تازه **بدون `.venv` قبلی** شروع کنید. pip ممکن است بسته‌های از قبل نصب‌شده را دوباره از فایل نصب نکند و هش آن‌ها را نسنجد؛ برای همین نصب با بررسی هش را در محیط مجازی تازه انجام دهید. اگر `.venv` وجود دارد، به‌جای استفادهٔ دوباره، ZIP را در پوشهٔ دیگری استخراج کنید.

نمونه‌ها با Python 3.12 نوشته شده‌اند. **پیش از ساخت `.venv`** خروجی فرمان نسخه را بررسی کنید؛ فقط 3.11 تا 3.13 را برای این بسته به کار ببرید. اگر 3.11 یا 3.13 دارید، در هر دو خط اول همان نسخه را انتخاب کنید. نیازی به فعال‌کردن محیط مجازی نیست؛ در مراحل بعد مستقیم پایتونِ داخل `.venv` را اجرا می‌کنیم. گزینهٔ `-I` برای دستورهای نصب و بررسی، PYTHONPATH و ماژول‌های پوشهٔ جاری را کنار می‌گذارد؛ آزمون پروژه از `-E` استفاده می‌کند تا بتواند فایل‌های نمونه را بخواند.

خط آخرِ هر نمونه نصب را بدون توکن بررسی می‌کند. اگر نسخهٔ قدیمی Batoon گزینهٔ `--environment-only` ندارد، آن خط را اجرا نکنید؛ `pip check` و `--version` برای بررسی مقدماتی کافی‌اند.

**ویندوز (PowerShell)**

```powershell
py -3.12 --version
py -3.12 -I -m venv .venv
$env:PIP_CONFIG_FILE = 'nul'
& '.\.venv\Scripts\python.exe' -I -m pip --isolated install --disable-pip-version-check --no-cache-dir --no-index --only-binary=:all: --require-hashes --find-links wheelhouse -r requirements-offline.txt
.\.venv\Scripts\python.exe -I -m pip check
.\.venv\Scripts\python.exe -I -m batoon --version
.\.venv\Scripts\python.exe -I -m batoon doctor --environment-only
```

اگر `py` پیدا نشد، اول با `python --version` مطمئن شوید همان نسخهٔ سازگار اجرا می‌شود؛ بعد در دو خط اول `py -3.12` را با `python` عوض کنید. `py -3` ممکن است نسخهٔ جدیدتری مثل 3.14 را انتخاب کند.

**لینوکس (Bash)**

```bash
python3.12 --version
python3.12 -I -m venv .venv
export PIP_CONFIG_FILE=/dev/null
./.venv/bin/python -I -m pip --isolated install --disable-pip-version-check --no-cache-dir --no-index --only-binary=:all: --require-hashes --find-links wheelhouse -r requirements-offline.txt
./.venv/bin/python -I -m pip check
./.venv/bin/python -I -m batoon --version
./.venv/bin/python -I -m batoon doctor --environment-only
```

اگر `python3.12` در دسترس نیست، `python3` را فقط پس از بررسی نسخهٔ آن در هر دو خط اول به کار ببرید.

`--no-index` به pip می‌گوید سراغ فهرست بسته‌ها نرود؛ `--find-links wheelhouse` پوشهٔ فایل‌های محلی را نشان می‌دهد و `--only-binary=:all:` نصب را به wheel محدود می‌کند. `requirements-offline.txt` نسخهٔ دقیق Batoon و وابستگی‌ها و هش هر فایل را تعیین می‌کند. `--require-hashes` هش‌ها را بررسی می‌کند. خط `PIP_CONFIG_FILE` مانع خواندن فایل‌های تنظیمات pip در همین ترمینال می‌شود تا تنظیمات قبلی نشانی دیگری به `find-links` اضافه نکند. این تنظیم دائمی نیست؛ برای بازگشت به تنظیمات معمول یک ترمینال تازه باز کنید. نصب را می‌توانید با شبکهٔ قطع انجام دهید؛ بستهٔ آماده به دانلود دیگری نیاز ندارد. اگر فایل کم بود، سازگار نبود یا هش آن تطبیق نداشت، گزینهٔ امنیتی را حذف و سراغ دانلود تصادفی نروید؛ بستهٔ درست را دوباره بگیرید. [راهنمای رسمی pip برای بررسی هش](https://pip.pypa.io/en/stable/topics/secure-installs/).

**اگر نصب آفلاین گیر کرد:** اول مشخص کنید کدام فرمان خطا داد.

- اگر ساخت `.venv` با خطای `ensurepip` متوقف شد یا پایتونِ محیط `No module named pip` داد، هنوز نوبت نصب Batoon نرسیده: پایتونِ سازگار و امکانات `venv` و `pip` آن را جداگانه آماده کنید و در پوشهٔ تازه محیط را بسازید. ZIP این ابزارها را ندارد.
- اگر فرمان نصب `No matching distribution found` داد، در همان پوشه وجود `requirements-offline.txt` و فایل‌های `.whl` داخل `wheelhouse` را بررسی کنید و با همان پایتونِ `.venv` گزینهٔ `--version` را بزنید. این خطا به‌تنهایی نشانهٔ لازم بودن اینترنت نیست؛ اگر فایل ناقص یا بسته برای پایتون دیگری است، بستهٔ کاملِ سازگار را بگیرید و `--no-index` یا بررسی هش را حذف نکنید.

## ۳. نتیجه را بدون توکن ببینید

`pip check` نباید وابستگی ناسازگار یا غایب گزارش کند. `batoon --version` باید شمارهٔ دقیق ZIP شما را نشان دهد؛ شمارهٔ فایل نمونه را جای نسخهٔ واقعی انتظار نداشته باشید. فرمان [`doctor --environment-only`](starter-tools.md) فرادادهٔ نصب را بدون خواندن وضعیت متغیر توکن بررسی می‌کند. در `doctor` معمولی، برای کسی که توکن تنظیم نکرده است `missing or blank` و کد خروج ۱ طبیعی است: **نصب شکست نخورده** و هیچ تماسی با بله برقرار نشده است.

اگر نسخهٔ بسته از `init --with-test` پشتیبانی می‌کند، برای تمرین آفلاین در همین پوشه یک پروژهٔ تازه بسازید و تست آن را اجرا کنید:

**ویندوز (PowerShell)**

```powershell
.\.venv\Scripts\python.exe -I -m batoon init "my first bot" --with-test
.\.venv\Scripts\python.exe -E -m unittest discover -s "./my first bot" -p "test_bot.py" -v
```

**لینوکس (Bash)**

```bash
./.venv/bin/python -I -m batoon init "my first bot" --with-test
./.venv/bin/python -E -m unittest discover -s "./my first bot" -p "test_bot.py" -v
```

در پایان تست باید `OK` ببینید. نصب و این تمرین به PyPI، اینترنت عمومی یا حساب بله نیاز ندارند. **برای اجرای بازوی واقعی، رایانه یا میزبان باید بتواند به API بله وصل شود** و توکن بازو را داشته باشد؛ نصب آفلاین این نیاز را برطرف نمی‌کند. برای آن مرحله [تنظیم توکن](quickstart.md) و [چک‌لیست اجرای واقعی](operator-checklist.md) را بخوانید.

### آزمون آفلاین برای تلگرام

اگر برنامهٔ تلگرام می‌سازید، همان بسته و مفسر را به کار ببرید و این بار بستر را هنگام ساخت پروژه انتخاب کنید. آزمون تولید‌شده به API تلگرام وصل نمی‌شود.

**لینوکس (Bash)**

```bash
./.venv/bin/python -I -m batoon init "my Telegram bot" --platform telegram --with-test
./.venv/bin/python -I -m batoon project-check "my Telegram bot" --with-test --json
./.venv/bin/python -E -m unittest discover -s "./my Telegram bot" -p "test_bot.py" -v
```

**ویندوز (PowerShell)**

```powershell
& '.\.venv\Scripts\python.exe' -I -m batoon init "my Telegram bot" --platform telegram --with-test
& '.\.venv\Scripts\python.exe' -I -m batoon project-check "my Telegram bot" --with-test --json
& '.\.venv\Scripts\python.exe' -E -m unittest discover -s "./my Telegram bot" -p "test_bot.py" -v
```

[تشخیص محیط اشتباه یا تداخل با نام فایل](starter-tools.md) · [رفع خطاهای رایج](troubleshooting.md)
