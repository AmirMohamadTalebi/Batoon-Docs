# مفاهیم پایه؛ قبل از ساخت اولین ربات

چهار مفهوم کلیدی Batoon: **Bot** ارتباط با API، **Router** انتخاب پاسخ، **App** مدیریت اجرا و **Message** اطلاعات پیام.

## توکن و env چیست؟

توکن کلید دسترسی به ربات است. `from_env()` آن را از متغیر محیطی می‌خواند، بنابراین نیازی نیست در کد ذخیره شود.

```python
import batoon as bt

bot = bt.Bot.from_env()  # از BALE_BOT_TOKEN می‌خواند
```

### تفاوت `env`، `.venv` و `.env`

| عبارت | معنی |
|---|---|
| env | متغیرهای محیطی؛ مانند BALE_BOT_TOKEN |
| .venv | پوشهٔ محیط مجازی Python |
| .env | فایل متنی اختیاری تنظیمات؛ Batoon خودکار آن را نمی‌خواند |

توکن را در GitHub قرار ندهید. [تنظیم توکن](quickstart.md#setup-token)

## Bot چه کاری می‌کند؟

Bot مستقیماً درخواست‌های API بله را می‌فرستد؛ برای ارسال پیام، گرفتن اطلاعات ربات و عملیات مشابه.

```python
async with bt.Bot.from_env() as bot:
    me = await bot.get_me()
    print(me.get("username"))
```

## Router چه کاری می‌کند؟

Router مسیرها را کنار هم قرار می‌دهد. مثلاً یک ماژول برای فروشگاه و یکی برای پشتیبانی؛ هر دو در App ثبت می‌شوند.

```python
router = bt.Router()

@router.command("help")
async def help_message(message):
    await message.reply("برای شروع /start را بفرستید.")
```

## App چه فرقی با Bot و Router دارد؟

App چرخهٔ دریافت پیام و اجرای هندلرها را مدیریت می‌کند. برای بیشتر ربات‌ها بهترین نقطهٔ شروع است.

```python
import batoon as bt

app = bt.App.from_env()

@app.command("start")
async def greet(message):
    await message.reply("سلام!")

app.run()
```

### برای یک تغییر مشخص سراغ کدام بخش برویم؟

| نیاز | ابزار |
|---|---|
| ارسال درخواست API | Bot |
| دسته‌بندی دستورها | Router |
| راه‌اندازی ربات | App |
| پاسخ به یک پیام | Message |
| ذخیرهٔ مرحلهٔ گفتگو | State |

## async و await یعنی چه؟

در Python، `async def` تابع ناهمگام تعریف می‌کند. صدا زدن چنین تابعی به‌تنهایی کار را شروع نمی‌کند؛ مثلاً داخل هندلر `message.reply("سلام")` پیام نمی‌فرستد، اما `await message.reply("سلام")` درخواست را اجرا و منتظر نتیجه می‌ماند. در مثال مستقل بالا `app.run()` همگام است و `await` نمی‌خواهد؛ اگر برنامه از قبل حلقهٔ رویداد دارد، به‌جای آن [از `await app.start()` استفاده کنید](app.md).

## پیام، آپدیت، فیلتر و callback

- **Update:** رویداد تازه‌ای که از بله می‌رسد.
- **Message:** محتوای پیام، فرستنده و گفتگو.
- **Filter:** مشخص می‌کند کدام پیام‌ها وارد هندلر شوند.
- **Callback:** رویداد کلیک روی دکمهٔ شیشه‌ای.

```python
@app.on_message(bt.filters.text)
async def echo(message):
    text = message.text
    if text is not None and text.strip():
        await message.reply(text)
```

## Polling و Webhook

Polling: ربات پیام‌های تازه را از بله می‌گیرد؛ مناسب شروع و اجرای محلی. Webhook: بله رویداد را به آدرس HTTPS سرور شما می‌فرستد. [دریافت رویدادها](updates.md)

## واژه‌هایی که بعد از ساخت اولین بازو به کار می‌آیند

- **Handler:** تابعی که رویداد را پردازش می‌کند.
- **State:** وضعیت گفتگو، مثل مرحلهٔ انتخاب محصول.
- **Keyboard:** مجموعهٔ دکمه‌های قابل نمایش برای کاربر.
- **File ID:** شناسهٔ فایل آپلودشده، برای استفادهٔ دوباره بدون آپلود.

قدم بعد: [App](app.md)، [فیلترها](filters.md) یا [نمونه‌های ربات](examples/index.md).
