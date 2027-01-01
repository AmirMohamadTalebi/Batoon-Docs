# نصب و اولین ربات

Batoon برای Python 3.11 و جدیدتر ساخته شده است. در این راهنما یک ربات می‌سازیم که به دستور /start پاسخ می‌دهد.

<div class="reading-tabs" data-tab-label="مراحل شروع" data-tab-default="0" markdown="1">
<div class="reading-panel" data-tab-title="۱. نصب" markdown="1">

<a id="choose-install"></a>
## کدام روش نصب را انتخاب کنم؟

| روش | مناسب برای |
|---|---|
| PyPI | نصب آنلاین نسخهٔ پایدار |
| Wheel | نصب از فایل whl |
| ZIP آفلاین | نصب بدون اینترنت، همراه وابستگی‌ها |
| سورس | توسعه و تجربهٔ آخرین سورس منتشرشده در GitHub |

سورس کتابخانه در [GitHub](https://github.com/AmirMohamadTalebi/Batoon) موجود است. وضعیت انتشار و تاریخچه را در [نسخه‌ها](releases.md) ببینید.

<a id="package-venv"></a>
### ساخت محیط مجازی برای نصب بسته

محیط مجازی وابستگی‌های ربات را از پروژه‌های دیگر جدا می‌کند. در پوشهٔ پروژه، بسته به سیستم‌عامل اجرا کنید.

<div class="reading-tabs" data-tab-label="سیستم‌عامل" data-tab-default="0" markdown="1">
<div class="reading-panel" data-tab-title="ویندوز" markdown="1">

```powershell
py -3 --version
py -3 -m venv .venv
.\.venv\Scripts\python.exe -m pip --version
```

</div>

<div class="reading-panel" data-tab-title="Linux / macOS" markdown="1">

```bash
python3 --version
python3 -m venv .venv
./.venv/bin/python -m pip --version
```

</div>

</div>


<div class="reading-tabs" data-tab-label="روش نصب" data-tab-default="0" markdown="1">
<div class="reading-panel" data-tab-title="PyPI" markdown="1">

<a id="install-pypi"></a>
### نصب آنلاین از PyPI

اگر یک ویدیوی آموزشی یا تمرین قدیمی به نسخهٔ 1.0.0b1 یا 1.0.0b2 نیاز دارد، همان شمارهٔ مشخص را در فرمان نصب بنویسید؛ مثلاً `pip install "batoon==1.0.0b1"` یا `pip install "batoon==1.0.0b2"`. [ZIP تاریخی بتای دوم](offline-install-beta2.md). مثال‌های مستندات نسخهٔ پایدار ممکن است در نسخه‌های پیشین وجود نداشته باشند.

نسخهٔ پایدار 1.0.3 در [PyPI](https://pypi.org/project/batoon/1.0.3/) و [GitHub Releases](https://github.com/AmirMohamadTalebi/Batoon/releases/tag/v1.0.3) قابل‌دریافت است. برای تطبیق نمونه‌ها با همین نسخه، شمارهٔ دقیق را در فرمان نصب بنویسید.

<div class="reading-tabs" data-tab-label="سیستم‌عامل" data-tab-default="0" markdown="1">
<div class="reading-panel" data-tab-title="ویندوز" markdown="1">

```powershell
.\.venv\Scripts\python.exe -m pip install "batoon==1.0.3"
```

</div>

<div class="reading-panel" data-tab-title="Linux / macOS" markdown="1">

```bash
./.venv/bin/python -m pip install "batoon==1.0.3"
```

</div>

</div>

</div>

<div class="reading-panel" data-tab-title="Wheel" markdown="1">

<a id="install-wheel"></a>
### نصب از فایل wheel

[Wheel پایدار 1.0.3 را دانلود کنید](https://github.com/AmirMohamadTalebi/Batoon/releases/download/v1.0.3/batoon-1.0.3-py3-none-any.whl)، هش را با [SHA256SUMS](https://github.com/AmirMohamadTalebi/Batoon/releases/download/v1.0.3/SHA256SUMS) بررسی کنید و فایل را در پوشهٔ جاری بگذارید.

<div class="reading-tabs" data-tab-label="سیستم‌عامل" data-tab-default="0" markdown="1">
<div class="reading-panel" data-tab-title="ویندوز" markdown="1">

```powershell
.\.venv\Scripts\python.exe -m pip install "./batoon-1.0.3-py3-none-any.whl"
```

</div>

<div class="reading-panel" data-tab-title="Linux / macOS" markdown="1">

```bash
./.venv/bin/python -m pip install "./batoon-1.0.3-py3-none-any.whl"
```

</div>

</div>


اگر اینترنت و وابستگی‌ها در دسترس نیستند، [نصب از ZIP آفلاین](offline-install.md) را دنبال کنید.

</div>

<div class="reading-panel" data-tab-title="سورس" markdown="1">

<a id="install-from-source"></a>
## نصب از سورس برای توسعه

از [مخزن Batoon](https://github.com/AmirMohamadTalebi/Batoon) سورس را دانلود و استخراج کنید. وارد پوشه‌ای شوید که `pyproject.toml` دارد. نمونهٔ ویندوز:

<div class="reading-tabs" data-tab-label="سیستم‌عامل" data-tab-default="0" markdown="1">
<div class="reading-panel" data-tab-title="ویندوز" markdown="1">

```powershell
Set-Location -LiteralPath 'C:\Users\Your Name\Downloads\Batoon-main'
Test-Path .\pyproject.toml -PathType Leaf
```

### ۱. ساخت محیط مجازی و نصب

**ویندوز**

```powershell
py -3 --version
py -3 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -e .
```

</div>

<div class="reading-panel" data-tab-title="Linux / macOS" markdown="1">

```bash
python3 --version
python3 -m venv .venv
./.venv/bin/python -m pip install -e .
```

</div>

</div>

</div>

</div>

</div>

<div class="reading-panel" data-tab-title="۲. ساخت پروژه" markdown="1">

<a id="after-install"></a>
## پس از نصب: اولین پروژه را از کجا اجرا کنم؟

فایل‌های ربات را در پوشهٔ پروژهٔ خودتان قرار دهید، نه داخل پوشهٔ پکیج `batoon`. فایل برنامه را مثلاً `bot.py` بنامید، نه `batoon.py`؛ فایل هم‌نام باعث می‌شود پایتون به‌جای کتابخانه، فایل خودتان را وارد کند. از همان مفسر محیط مجازی برای نصب و اجرا استفاده کنید.

<a id="match-installed-docs"></a>
### اگر نسخهٔ راهنما و نصب یکی نبود

نسخهٔ نصب‌شده را با دستور version پایین بررسی کنید و [تاریخچهٔ تغییرات](release-history.md) را ببینید. نمونه‌های تازهٔ [Batoon 1.0.3](release-103-examples.md) به همین نسخه نیاز دارند. برای نصب نسخهٔ 1.0.2 از [PyPI همان نسخه](https://pypi.org/project/batoon/1.0.2/) یا [ZIP تاریخی](offline-install-102.md) استفاده کنید.

<a id="cli-init"></a>
### ساخت فایل‌های شروع با یک دستور، بدون توکن

می‌توانید به جای نوشتن دستی فایل‌ها، یک پروژهٔ آماده در پوشه‌ای تازه تولید کنید:

<div class="reading-tabs" data-tab-label="سیستم‌عامل" data-tab-default="0" markdown="1">
<div class="reading-panel" data-tab-title="ویندوز" markdown="1">

```powershell
.\.venv\Scripts\python.exe -m batoon init "my first bot"
```

</div>

<div class="reading-panel" data-tab-title="Linux / macOS" markdown="1">

```bash
./.venv/bin/python -m batoon init "my first bot"
```

</div>

</div>


پس از تنظیم توکن طبق بخش بعد، از پوشهٔ والد (همان محل اجرای init) فایل اصلی را اجرا کنید:

<div class="reading-tabs" data-tab-label="سیستم‌عامل" data-tab-default="0" markdown="1">
<div class="reading-panel" data-tab-title="ویندوز" markdown="1">

```powershell
.\.venv\Scripts\python.exe "./my first bot/bot.py"
```

</div>

<div class="reading-panel" data-tab-title="Linux / macOS" markdown="1">

```bash
./.venv/bin/python "./my first bot/bot.py"
```

</div>

</div>


برای راهنما و شمارهٔ نسخه:

<div class="reading-tabs" data-tab-label="سیستم‌عامل" data-tab-default="0" markdown="1">
<div class="reading-panel" data-tab-title="ویندوز" markdown="1">

```powershell
.\.venv\Scripts\python.exe -m batoon --help
.\.venv\Scripts\python.exe -m batoon --version
```

</div>

<div class="reading-panel" data-tab-title="Linux / macOS" markdown="1">

```bash
./.venv/bin/python -m batoon --help
./.venv/bin/python -m batoon --version
```

</div>

</div>


<a id="cli-init-with-test"></a>
### یک پروژه با تست آفلاین بسازید (اختیاری)

<div class="reading-tabs" data-tab-label="سیستم‌عامل" data-tab-default="0" markdown="1">
<div class="reading-panel" data-tab-title="ویندوز" markdown="1">

```powershell
.\.venv\Scripts\python.exe -m batoon init "my first bot with test" --with-test
.\.venv\Scripts\python.exe -m unittest discover -s "./my first bot with test" -p "test_bot.py" -v
```

</div>

<div class="reading-panel" data-tab-title="Linux / macOS" markdown="1">

```bash
./.venv/bin/python -m batoon init "my first bot with test" --with-test
./.venv/bin/python -m unittest discover -s "./my first bot with test" -p "test_bot.py" -v
```

</div>

</div>


### وقتی به ذخیره‌سازی ماندگار نیاز دارید

گزینهٔ `--with-sqlite` فایل‌های شروع با ذخیره‌ساز SQLite می‌سازد. برای ابزارهای بیشتر [ابزار ساخت پروژه](starter-tools.md) و [وضعیت گفتگو](state-data.md) را ببینید.

</div>

<div class="reading-panel" data-tab-title="۳. توکن و تنظیمات" markdown="1">

<a id="setup-token"></a>
## ۲. وارد کردن توکن بدون نمایش روی صفحه

توکن ربات را از `@botfather` در بله دریافت کنید. آن را در متغیر محیطی `BALE_BOT_TOKEN` قرار دهید، نه در کد یا GitHub. این دستورها توکن را هنگام ورود نشان نمی‌دهند:

<div class="reading-tabs" data-tab-label="سیستم‌عامل" data-tab-default="0" markdown="1">
<div class="reading-panel" data-tab-title="ویندوز" markdown="1">

```powershell
$secureToken = Read-Host "Bale bot token" -AsSecureString
$env:BALE_BOT_TOKEN = [System.Net.NetworkCredential]::new("", $secureToken).Password
$secureToken.Dispose()
Remove-Variable secureToken
```

</div>

<div class="reading-panel" data-tab-title="Linux / macOS" markdown="1">

```bash
read -r -s -p "Bale bot token: " BALE_BOT_TOKEN
printf '\n'
export BALE_BOT_TOKEN
```

</div>

</div>


<a id="cli-doctor"></a>
### بررسی تنظیمات بدون اتصال به بله

`doctor` وجود تنظیمات و نسخه را بررسی می‌کند؛ برای تأیید اعتبار توکن باید به بله وصل شوید.

<div class="reading-tabs" data-tab-label="سیستم‌عامل" data-tab-default="0" markdown="1">
<div class="reading-panel" data-tab-title="ویندوز" markdown="1">

```powershell
.\.venv\Scripts\python.exe -m batoon doctor
.\.venv\Scripts\python.exe -m batoon doctor --env SUPPORT_BOT_TOKEN --json
```

</div>

<div class="reading-panel" data-tab-title="Linux / macOS" markdown="1">

```bash
./.venv/bin/python -m batoon doctor
./.venv/bin/python -m batoon doctor --env SUPPORT_BOT_TOKEN --json
```

</div>

</div>

</div>

<div class="reading-panel" data-tab-title="۴. اجرای ربات" markdown="1">

## ۳. نوشتن و اجرای اولین ربات

اگر از init استفاده نکردید، فایل `bot.py` را بسازید و این نمونه را در آن قرار دهید.

```python
import batoon as bt

app = bt.App.from_env()


@app.command("start")
async def start(message: bt.Message):
    await message.reply("سلام!")


app.run()
```

در همان ترمینالی که توکن را تنظیم کردید:

<div class="reading-tabs" data-tab-label="سیستم‌عامل" data-tab-default="0" markdown="1">
<div class="reading-panel" data-tab-title="ویندوز" markdown="1">

```powershell
.\.venv\Scripts\python.exe bot.py
```

</div>

<div class="reading-panel" data-tab-title="Linux / macOS" markdown="1">

```bash
./.venv/bin/python bot.py
```

</div>

</div>


## اگر برنامه اجرا نشد

- **ModuleNotFoundError:** از همان محیط مجازی نصب و اجرا کنید.
- **توکن پیدا نشد:** متغیر محیطی را در ترمینال فعلی تنظیم کنید.
- **خطای ارتباط:** اتصال به بله و اعتبار توکن را بررسی کنید.

[رفع خطاهای رایج](troubleshooting.md)

## وقتی /start می‌فرستید چه اتفاقی می‌افتد؟

App پیام را دریافت می‌کند، دستور را تشخیص می‌دهد و تابع `start` را اجرا می‌کند. `Message.reply` پاسخ را به همان گفتگو می‌فرستد. برای پاسخ به متن معمولی، قطعهٔ زیر را در `bot.py` **بالای خط `app.run()`** بگذارید، نه بعد از آن. تا وقتی ربات در حال دریافت پیام است، پایتون به خط‌های بعد از `app.run()` نمی‌رسد و هندلر تازه ثبت نمی‌شود:

```python
@app.on_message(bt.filters.ordinary_text)
async def echo(message: bt.Message):
    text = message.text
    if text is not None and text.strip():
        await message.reply(text)
```

`ordinary_text` فیلتر اختیاری بتای دوم است. فرمان‌ها، کپشن و رویدادهای رسانه یا سرویس را وارد این هندلر نمی‌کند؛ برای مثال `/unknown` دیگر به‌عنوان متن معمولی تکرار نمی‌شود.

قدم بعد: [مفاهیم پایه](concepts.md) یا [ساخت ربات پشتیبانی](first-project.md).

</div>

</div>
