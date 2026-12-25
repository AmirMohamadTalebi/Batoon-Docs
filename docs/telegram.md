# ساخت ربات تلگرام (آزمایشی)

با Batoon می‌توانید یک ربات مستقل تلگرام بسازید و از ساختار آشنای App، Router و هندلرهای خود دوباره استفاده کنید. انتخاب پیش‌فرض کتابخانه همچنان **بله** است.

[تفاوت‌های بله و تلگرام](telegram-comparison.md) · [مهاجرت ربات موجود](telegram-migration.md) · [پیام‌ها و رسانه‌ها](telegram-advanced.md) · [نظرسنجی و رویدادها](telegram-events.md) · [تنظیم و مدیریت](telegram-management.md)

## اولین ربات

توکن ربات تلگرام را از [BotFather](https://t.me/BotFather) بگیرید و آن را در متغیر محیطی `TELEGRAM_BOT_TOKEN` قرار دهید. توکن را داخل فایل کد یا مخزن عمومی ننویسید.

بعد از [نصب Batoon](quickstart.md)، با همان پایتونِ محیط دارای کتابخانه یک پروژهٔ آماده بسازید:

```bash
python -m batoon init my-telegram-bot --platform telegram
```

این فرمان فقط فایل‌های شروع را می‌سازد و ربات ثبت نمی‌کند، توکن نمی‌خواند، فایل .env نمی‌سازد و بسته‌ای نصب نمی‌کند. پیش‌فرض بدون --platform همچنان بله است. برای اجرای پروژهٔ ساخته‌شده، توکن را در همان ترمینال به‌شکل زیر وارد کنید.

**ویندوز (PowerShell)**

```powershell
$secureToken = Read-Host "Telegram bot token" -AsSecureString
$env:TELEGRAM_BOT_TOKEN = [System.Net.NetworkCredential]::new("", $secureToken).Password
$secureToken.Dispose()
Remove-Variable secureToken
python ./my-telegram-bot/bot.py
```

**Linux / macOS (Bash)**

```bash
read -r -s -p "Telegram bot token: " TELEGRAM_BOT_TOKEN
printf '\n'
export TELEGRAM_BOT_TOKEN
python my-telegram-bot/bot.py
```

برای افزودن نمونهٔ آزمون آفلاین، SQLite یا وب‌هوک، [راهنمای ابزار ساخت پروژه](starter-tools.md) را ببینید.

## ساخت دستی با App

اگر می‌خواهید خودتان فایل کوچک ربات را بنویسید:


```python
import batoon as bt

app = bt.App.from_env(platform="telegram")

@app.command("start")
async def start(message):
    await message.reply("سلام!")

app.run()
```

این نمونه هنگام اجرای واقعی با توکن معتبر درخواست به تلگرام می‌فرستد؛ برای بررسی بدون شبکه، روش MockTransport در [آزمایش ربات](testing.md) را ببینید؛ مثال‌های آن راهنما برای بله‌اند و باید دادهٔ نمونه و میزبان `api.telegram.org` را در آزمون تلگرام جداگانه بررسی کنید. پاسخ متنی نوع‌دار در حالت تلگرام، شناسهٔ پیام اصلی را به شکل `reply_parameters` می‌فرستد.

می‌توانید Bot را نیز مستقل بسازید:

```python
bot = bt.Bot.from_env(platform="telegram")
```

میزبان رسمی در این حالت `https://api.telegram.org` است؛ استفاده از سرور محلی Bot API، میزبان سفارشی یا تغییر خودکار بستر پشتیبانی نمی‌شود. توکن بله را در حالت تلگرام وارد نکنید و برعکس.

پشتیبانی تلگرام **آزمایشی و محدود** است؛ به معنی پوشش کامل Bot API یا تأیید اجرای واقعی روی تلگرام نیست.

[مستندات رسمی Telegram Bot API](https://core.telegram.org/bots/api)
