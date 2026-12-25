# App؛ ساخت و اجرای سادهٔ ربات

App، Bot و Router را یکجا در اختیار شما می‌گذارد: دریافت پیام، انتخاب هندلر و اجرای ربات.

از 0.2.7.16، اگر Router ساخته‌نشده یا شیء نامعتبر به App بدهید، پیش از خواندن توکن خطای واضح دریافت می‌کنید. از `Router()` یا زیرکلاس ساخته‌شده استفاده کنید. در نامزد 0.2.10.1، دادن خود کلاس Bot به جای نمونه هم از همان ابتدا خطا می‌دهد. برای ساخت ساده `App.from_env()` و برای Bot از قبل ساخته‌شده `App(bot)` را انتخاب کنید.

<div class="reading-tabs" data-tab-label="کار با App" data-tab-default="0" markdown="1">
<div class="reading-panel" data-tab-title="شروع و هندلرها" markdown="1">

## اولین بازو

بعد از [تنظیم توکن](quickstart.md) این مثال را در `bot.py` ذخیره کنید:

```python
import batoon as bt

app = bt.App.from_env()

@app.command("start")
async def greet(message: bt.Message):
    await message.reply("سلام!")

app.run()
```

در همان ترمینالِ دارای توکن، فایل را با Python محیط مجازی اجرا کنید. برای توکن جداگانه از `bt.App.from_env("SUPPORT_BOT_TOKEN")` استفاده کنید.

## فرمان، فیلتر و callback

```python
@app.command("help", aliases="support")
async def help_message(message):
    await message.reply("فرمان /start را بفرستید.")

@app.on_message(bt.filters.text("سلام"))
async def say_hello(message):
    await message.reply("سلام، خوش آمدید!")

@app.on_message
async def other_message(message):
    if message.text is not None:
        await message.reply("برای راهنما /help را بفرستید.")

@app.callback("confirm")
async def confirm(callback):
    await callback.answer("تأیید شد")

@app.on_callback
async def other_callback(callback):
    await callback.answer("این گزینه شناخته نشد")
```

`/help` و `/support` به همان تابع می‌رسند. برای یک نام، رشته بدهید؛ برای چند نام، tuple یا list. [مثال نام‌های جایگزین و خطای ثبت](routing.md#command-aliases).

اول فرمان منطبق، سپس نخستین فیلتر منطبق و در آخر هندلر عمومی اجرا می‌شود. در callback ابتدا کلید دقیق، سپس [گروه دکمه](callbacks.md#callback-groups) و سپس هندلر عمومی بررسی می‌شود.

### رسیدگی به پیام ویرایش‌شده

اگر می‌خواهید نسخهٔ اصلاح‌شدهٔ پیام را ببینید، از `@app.on_edited_message` یا `@app.on_edited_message(bt.filters.text)` استفاده کنید. ویرایش یک رویداد جداست و هندلرهای پیام تازه یا فرمان را اجرا نمی‌کند. [مثال دریافت اصلاح پیام](routing.md#edited-messages).

## اضافه کردن بخش‌های جداگانه

برای هر ماژول یک Router بسازید و پیش از اجرای App آن را با `app.include_router(section)` اضافه کنید. [نمونهٔ چندفایلی](routing.md#router-composition).

</div>

<div class="reading-panel" data-tab-title="اجرای پیشرفته" markdown="1">

<details markdown="1" class="guide-details">
<summary>تنظیمات پیشرفته و چرخهٔ اجرا</summary>

## امکانات پیشرفته

App اجزای اصلی را پنهان نمی‌کند. اگر کلاینت یا مسیریاب خودتان را ساخته‌اید، همان‌ها را استفاده کنید:

```python
router = bt.Router()
bot = bt.Bot.from_env("SUPPORT_BOT_TOKEN")
app = bt.App(bot, router=router)

# هندلرهای app و router در همان مسیریاب ثبت می‌شوند.
@app.command("start")
async def start(message):
    await message.reply("پشتیبانی آماده است")

app.run(
    timeout=45,
    offset_store=bt.SQLiteOffsetStore("support.sqlite3"),
)
```

Bot و Router از `app.bot` و `app.router` در دسترس‌اند. برای چند ربات، توکن، موقعیت دریافت و فرایند polling هر ربات را جدا نگه دارید.

### اجرای ناهمگام

در اجرای مستقل از `app.run()` و در حلقهٔ رویداد فعال از `await app.start()` استفاده کنید. اجرای run در حلقهٔ فعال خطا می‌دهد.

```python
async def main():
    await app.start(timeout=30)
```

هر دو تا پایان polling منتظر می‌مانند. در وب‌سرور یک task تحت نظارت میزبان بسازید و هنگام خاموشی لغو و await کنید. [مدیریت چرخهٔ اجرا](monitoring.md).

گزینه‌های زیر در هر دو یکسان‌اند:

| پارامتر | معنی |
| --- | --- |
| `timeout=20` | مدت انتظار long polling به ثانیه؛ فقط عدد صحیحِ مثبت، مثل `30` |
| `offset_store=None` | ذخیره‌ساز اختیاری موقعیت دریافت، مانند SQLiteOffsetStore |
| `on_error=None` | تابع ناهمگام گزارش خطای هندلر، با ورودی شناسهٔ آپدیت و خطا |

در صورت خطای هندلر، polling مانند قبل متوقف می‌شود و موقعیت آپدیت ناموفق تأیید نمی‌شود. اگر webhook فعال باشد، polling آغاز نخواهد شد. [جزئیات polling، retry و مدیریت خطا](updates.md).

Polling پیش از دریافت آپدیت، هویت ربات را با get_me بررسی می‌کند. پاسخ نامعتبر `ResponseError` می‌دهد؛ اگر username غایب باشد فقط فرمان‌های بدون منشن تطبیق می‌خورند.

### پردازش تک‌آپدیت و مدیریت کلاینت

برای آزمایش آفلاین یا برنامه‌ای که آپدیت را از webhook دریافت می‌کند، `await app.dispatch(payload, username="MyBot")` فقط همان آپدیت را به Router می‌دهد و خودش polling را شروع نمی‌کند. تشخیص فرمان‌هایی مثل `/start@MyBot` در این حالت به username داده‌شده وابسته است.

dispatch ساختار ورودی را پیش از اجرای هندلر بررسی می‌کند: شناسهٔ عدد صحیح نامنفی، شناسهٔ گفتگو، نوع callback و تنها یک نوع رویداد شناخته‌شده. دادهٔ نامعتبر ValueError می‌دهد. احراز درخواست و ثبت رسید جداست.

با `app.parse_update(payload)` ورودی خام را پیش از اجرا یا رزرو رسید بررسی کنید؛ یک Update متصل به Bot برمی‌گردد و در ورودی نامعتبر ValueError رخ می‌دهد. فیلتر، شبکه و ذخیره‌سازی اجرا نمی‌شوند. raw مشترک را بعد از بررسی تغییر ندهید. [ثبت رسید](webhook-receipts.md).

`Update.from_dict` مدل را برای مشاهده می‌سازد؛ مدل آماده با ویرایش اختیاری ناقص هندلر ویرایش را اجرا نمی‌کند، ولی ورودی خام مشابه در dispatch خطاست.

در مدل آمادهٔ CallbackQuery، id باید رشته و data رشته یا None باشد؛ در غیر این صورت dispatch خطا می‌دهد.

در Update آماده، chat.id باید عدد صحیح باشد؛ منفی مجاز است، ولی bool، float و رشته پذیرفته نیستند.

مدل‌های Update آماده باید متعلق به همان شیء Bot برنامه باشند؛ در غیر این صورت ValueError رخ می‌دهد.

برای شناسایی دوبارهٔ یک رویداد از update_id در همان ربات استفاده کنید؛ پیام ارسال‌شده یا مدل دستی معمولاً این مقدار را ندارد.

timeout فقط عدد صحیح مثبت است؛ نوع نادرست TypeError و مقدار غیرمثبت ValueError می‌دهد.

اگر برنامه وارد چرخهٔ polling شده باشد، `app.run()` و `await app.start()` موقع توقف یا خطای اجرا کلاینت HTTP **متعلق به Bot** را می‌بندند. اگر خودتان کلاینت HTTP را تزریق کرده‌اید، مالکیت و بستن آن با شماست. برای اجرای دستی/وب‌هوک، وقتی کار برنامه به پایان رسید `await app.aclose()` را فراخوانی کنید؛ این متد هم تنها کلاینت متعلق به Bot را می‌بندد. یک Bot با کلاینت بسته‌شده را دوباره به اجرا نگذارید؛ برای شروع جدید App تازه بسازید.

</details>

### مدیریت منابع در برنامهٔ ناهمگام

از 0.2.7.7 می‌توان از `async with app` استفاده کرد. ورود به بلوک polling را شروع نمی‌کند؛ خروج، کلاینتی را که Bot ساخته می‌بندد. کلاینت تزریق‌شده در اختیار سازندهٔ آن می‌ماند.

</div>

<div class="reading-panel" data-tab-title="وضعیت گفتگو" markdown="1">

<a id="conversation-state"></a>

## نگه‌داشتن مرحلهٔ گفتگو

اگر کاربر باید کاری را در چند مرحله انجام دهد، `app.state` می‌تواند مرحلهٔ فعلی را بین هندلرها نگه دارد. هیچ پیام یا داده‌ای خودکار ذخیره نمی‌شود؛ خودتان مشخص می‌کنید چه چیزی و چه زمانی نوشته یا پاک شود.

کلید هر وضعیت **جفتِ شناسهٔ عددی گفتگو و کاربر** است. به همین دلیل دو کاربر در یک گروه یا یک کاربر در دو گفتگو وضعیت مشترک ندارند. در هندلر پیام، شناسه‌ها را از `message.chat.id` و `message.sender.id` بگیرید. اگر `message.sender` وجود ندارد (مثل بعضی پیام‌های کانال)، این مسیر را اجرا نکنید. شناسهٔ گروه جایگزین شناسهٔ کاربر نیست.

```python
import batoon as bt

app = bt.App.from_env()


@app.command("topic")
async def choose_topic(message):
    sender = message.sender
    if sender is None:
        return
    await app.state.set(message.chat.id, sender.id, "choose_topic")
    await message.reply("یکی را بفرست: python یا math. برای لغو /cancel را بزن.")


@app.on_message(bt.filters.text)
async def handle_topic(message):
    sender = message.sender
    if sender is None:
        return
    chat_id = message.chat.id
    current = await app.state.get(chat_id, sender.id)
    if current is None or current.state != "choose_topic":
        return
    if message.text not in ("python", "math"):
        return
    await app.state.set(chat_id, sender.id, "topic_selected", data={"topic": message.text})
    await message.reply("موضوع انتخاب شد.")


@app.command("cancel")
async def cancel(message):
    sender = message.sender
    if sender is not None and await app.state.clear(message.chat.id, sender.id):
        await message.reply("وضعیت گفتگو پاک شد.")


app.run()
```

| متد | رفتار |
| --- | --- |
| `await app.state.get(chat_id, user_id)` | `ConversationState` با `.state` و `.data` یا `None` اگر چیزی ذخیره نشده باشد |
| `await app.state.set(chat_id, user_id, state, data=...)` | وضعیت قبلی همان جفت را با یک مرحلهٔ غیرخالی و دادهٔ جدید جایگزین می‌کند. اگر داده ندهید، دادهٔ قبلی با دیکشنری خالی جایگزین می‌شود. |
| `await app.state.clear(chat_id, user_id)` | وضعیت همان جفت را پاک می‌کند. اگر چیزی وجود داشت `True` وگرنه `False` می‌دهد. |

- دادهٔ اختیاری باید دیکشنری با کلیدهای رشته‌ای باشد. مقدارها می‌توانند رشته، عدد متناهی، بولی، `None`، لیست یا دیکشنری‌های مشابه باشند. نام مرحله و همهٔ رشته‌ها و کلیدهای داده باید UTF-8 معتبر باشند. داده‌های دوری، `NaN` و شیءهای پایتون مثل فایل یا `Message` پذیرفته نمی‌شوند. تغییر دادهٔ ورودی یا `.data`ی که از `get` گرفته‌اید، وضعیت ذخیره‌شده را عوض نمی‌کند؛ برای ذخیرهٔ تغییر، دوباره `set` کنید.
- پیش‌فرض، هر App یک `MemoryStateStore` جدا دارد. این حافظه فقط در همان فرایند است و بعد از ساخت برنامهٔ تازه یا راه‌اندازی مجدد باقی نمی‌ماند. پاک‌سازی خودکار و تاریخ انقضا ندارد؛ وضعیت‌های پایان‌یافته را پاک کنید.
- هر عملیاتِ حافظه به‌تنهایی انجام می‌شود و آخرین نوشتنِ کامل برنده است. دنبالهٔ `get` و `set` عملیات واحد نیست؛ برای تغییر مشروط بر نام مرحله از [تغییر اتمی مرحله](#atomic-state-transition) استفاده کنید. برای شمارش یا مقایسهٔ محتوای داده‌ها، هماهنگی جداگانه لازم است.
- برای استفادهٔ پیشرفته، ذخیره‌ساز خودتان را با `App(..., state_store=store)` یا `App.from_env(state_store=store)` بدهید؛ قرارداد آن `bt.StateStore` است. **یک نمونهٔ جدا برای هر بازو استفاده کنید** یا خودتان فضای داده‌ها را جدا کنید. اگر یک ذخیره‌ساز را به چند App بدهید، جفت‌های یکسان بین آنها مشترک می‌شوند؛ Batoon توکن را به کلید اضافه نمی‌کند. توکن، شمارهٔ تلفن و دادهٔ حساس را در وضعیت ذخیره نکنید.

<a id="bound-state"></a>

### استفاده از وضعیت پیام یا دکمه

در هندلر پیام، `app.state_for(message)` وضعیت را به گفتگو و فرستندهٔ پیام وصل می‌کند. در هندلر دکمه، `app.state_for(callback)` گفتگو را از پیام متصل و کاربر را از خودِ کلیک می‌گیرد. این متد چیزی از ذخیره‌ساز نمی‌خواند و چیزی نمی‌نویسد؛ فقط `BoundState` می‌سازد. بعد، `await state.get()`، `await state.set("مرحله", data=...)` و `await state.clear()` را هرجا لازم است اجرا کنید.

```python
@app.command("topic")
async def choose_topic(message: bt.Message):
    if message.sender is None:
        return  # پیام کانال یا مدیر ناشناس ممکن است فرستندهٔ کاربر نداشته باشد.
    state = app.state_for(message)
    await state.set("choose_topic")
    await message.reply("یکی را بفرست: python یا math.")
```

- `Message` یا `CallbackQuery` باید متعلق به **همان شیء Bot** باشد؛ پیام متصل به دکمه هم باید متعلق به همان Bot باشد. Bot دیگری با همان توکن کافی نیست. اگر شکل رویداد، گفتگو یا فرستنده/کلیک‌کنندهٔ لازم معتبر نباشد، `ValueError` می‌گیرید؛ وضعیت عمومی یا جایگزین ساخته نمی‌شود.
- کلید گفتگو و کاربر همان لحظه مشخص می‌شود. تغییر بعدی دادهٔ خام پیام آن را عوض نمی‌کند. در فوروارد، **فرستندهٔ فعلی** ملاک است، نه فرستنده یا کانال پیام اصلی. در کلیک، صاحب پیامِ دکمه‌دار هم ملاک نیست. تطبیق شناسهٔ وضعیت به معنای تأیید انسان بودن کاربر یا مجوز انجام کار نیست؛ آن را روی رویداد معتبرِ بازوی خود و در کنار بررسی مجوز برنامه به کار ببرید.
- کلید داخلی همان جفت **گفتگو و کاربر** است؛ به شمارهٔ تاپیک یا پیام وابسته نیست. مثلاً اگر یک نفر در تاپیک ۱ دکمه بزند و در تاپیک ۲ همان گروه پیام بفرستد، هر دو به همان وضعیت App می‌رسند. وضعیت در گروه دیگر یا برای نفر دیگر جداست. اگر جریان کاری‌تان باید به تاپیک محدود باشد، شناسهٔ تاپیک مجاز را جداگانه بررسی کنید؛ آن را به جای شناسهٔ گفتگو ندهید. [نمونهٔ وضعیت دکمه](callbacks.md#callback-state)

<a id="atomic-state-transition"></a>

### اگر دو پیام هم‌زمان رسیدند چه کنیم؟

فرض کنید مرحلهٔ کاربر «منتظر موضوع» است. اگر دو هندلر اول `get()` و بعد جداگانه `set()` کنند، هر دو ممکن است همان مرحلهٔ قبلی را ببینند و هر دو پاسخ را قبول کنند. در مثال «نگه‌داشتن مرحلهٔ گفتگو» فقط هندلر `handle_topic` را با کد زیر **جایگزین** کنید؛ آن را به‌عنوان هندلر دوم اضافه نکنید. فرمان `/topic` و هندلر `/cancel` تغییری نمی‌کنند:

```python
@app.on_message(bt.filters.text)
async def handle_topic(message: bt.Message) -> None:
    if message.sender is None or message.text not in ("python", "math"):
        return
    state = app.state_for(message)
    if await state.transition("choose_topic", "topic_selected", data={"topic": message.text}):
        await message.reply("موضوع ثبت شد.")
```

فرمان `/topic` در مثال قبلی کاربر را وارد مرحلهٔ `choose_topic` می‌کند. اگر می‌خواهید آن فرمان فقط وقتی کار کند که هیچ رکوردی وجود ندارد، به‌جای نوشتن بدون شرط از `await state.transition(None, "choose_topic")` استفاده کنید و پیام شروع را فقط وقتی بفرستید که نتیجه `True` باشد. نتیجهٔ `True` یعنی مرحله تغییر کرد و دادهٔ تازه جایگزین دادهٔ قبلی شد (پیش‌فرض: `{}`). `False` یعنی مرحلهٔ موردانتظار پیدا نشد و هیچ داده‌ای تغییر نکرد. نام مرحلهٔ جدید باید با قبلی فرق کند؛ برای نوشتن بدون شرط یا تغییر داده در همان مرحله همچنان از `set()` استفاده کنید.

فقط **نام فعلی** مقایسه می‌شود، نه شمارهٔ نسخه، تاریخچه یا محتوای داده‌ها. اگر کاربر دوباره به مرحلهٔ قبلی برگردد، شرط قدیمی می‌تواند دوباره برقرار شود. در حافظه، شرط برای همان شیء ذخیره‌ساز است؛ در SQLite برای همان فایل، کلید پروژه، گفتگو و کاربر است، حتی با دو اتصال جدا. این عملیات ارسال پیام را بخشی از تراکنش نمی‌کند و تحویل دقیقاً یک‌بار را تضمین نمی‌کند. اگر انتظار برای SQLite لغو شد، نوشتن ممکن است انجام شده باشد؛ برای کار حساس نتیجه را بررسی کنید، نه این‌که عملیات بیرونی را کورکورانه تکرار کنید.

ذخیره‌سازهای قبلی همچنان با `get/set/clear` کار می‌کنند. برای پشتیبانی از قابلیت تازه در ذخیره‌ساز سفارشی، کلاس را از `bt.TransitionStateStore` مشتق و `transition(chat_id, user_id, expected, new_state, *, data=None)` را به‌صورت اتمی پیاده کنید. اگر ذخیره‌ساز این قابلیت را اعلام نکند، `state.transition(...)` با `NotImplementedError` متوقف می‌شود؛ خواندن و نوشتنِ جداگانه به‌جای آن اجرا نمی‌شود.

<a id="sqlite-state"></a>

### نگه‌داشتن وضعیت پس از راه‌اندازی مجدد

اگر می‌خواهید کاربر پس از خاموش و روشن شدن برنامه از همان مرحله ادامه دهد، به‌جای حافظه از `SQLiteStateStore` استفاده کنید. همان متدهای `app.state.get`، `set` و `clear` کار می‌کنند. مسیر باید نام یک فایل پایدار باشد؛ مثلاً `.` یا `:memory:` قبل از اجرای برنامه رد می‌شود، نه بعد از رسیدن اولین پیام. مسیرهای غیرقابل نمایش در کدگذاری بومی فایل‌سیستم نیز در نامزد توسعهٔ 0.3.1.6 پیش از بازکردن دیتابیس رد می‌شوند.

```python
from pathlib import Path

import batoon as bt

store = bt.SQLiteStateStore(Path("support-state.sqlite3"), project_key="support-bot")
app = bt.App.from_env(state_store=store)
# هندلرها را مثل مثال بالا ثبت کنید، سپس app.run() را اجرا کنید.
```

- مسیر فایل و `project_key` را برای راه‌اندازی بعدی ثابت نگه دارید. فایل و جدول مخصوص وضعیت در **اولین عملیات** ایجاد می‌شوند، نه هنگام ساختن store. پوشهٔ مقصد باید از قبل وجود داشته باشد. برای هر بازو یک کلید جدا تعیین کنید، حتی اگر فایل مشترک است. کلید نام کوتاه ثابتی برای پروژه است (۱ تا ۶۴ حرف یا رقم انگلیسی، نقطه، خط تیره یا زیرخط؛ شروع با حرف یا رقم). توکن، شمارهٔ تلفن یا شناسهٔ کاربران را به‌عنوان کلید ندهید.
- وضعیت به جفت شناسهٔ گفتگو و کاربر **در همان پروژه** محدود است. `clear` فقط همان وضعیت را حذف می‌کند. جدول‌های دیگر و موقعیت polling در `SQLiteOffsetStore` دست‌کاری نمی‌شوند. جدول ناسازگار به‌صورت خودکار جایگزین یا مهاجرت داده نمی‌شود.
- فایل محلی را مثل دادهٔ برنامه محافظت کنید. SQLite آن را برایتان رمزگذاری نمی‌کند. فقط دادهٔ لازم برای مرحلهٔ گفتگو را نگه دارید و دادهٔ حساس را در وضعیت ذخیره نکنید. برای بازیابی بعد از از دست رفتن فایل، پشتیبان‌گیری بر عهدهٔ شماست.
- هر نوشتن یا حذف یک عملیات مستقل است. آخرین نوشتنِ ثبت‌شده باقی می‌ماند؛ `get` و `set` با هم یک تراکنش نیستند. تماس SQLite در یک رشتهٔ جدا انجام می‌شود. اگر انتظارِ عملیات را لغو کنید، درخواستِ شروع‌شده ممکن است همچنان ثبت شود. خواندن بلافاصله بعد از لغو، پایان عملیات قبلی را تضمین نمی‌کند و ممکن است هنوز وضعیت قبلی را نشان دهد. تا نتیجهٔ عملیات مشخص نشده، بر اساس آن خواندن خودکار دوباره ننویسید؛ ابتدا پایان عملیات را مشخص کنید یا وضعیت را با منطق برنامه تطبیق دهید. [اجرای رشتهٔ جدا در پایتون](https://docs.python.org/3.11/library/asyncio-task.html#asyncio.to_thread) · [حدود لغو عملیات شروع‌شده](https://docs.python.org/3.11/library/concurrent.futures.html#concurrent.futures.Future.cancel)

<a id="project-stores"></a>

### تنظیم ذخیره‌سازهای یک پروژه با یک فایل

اگر برای یک بازو هم وضعیت گفتگو و هم پیشرفت دریافت آپدیت‌ها را نگه می‌دارید، `ProjectStores.sqlite(path, project_key=...)` کمک می‌کند هر ذخیره‌ساز از **همان فایل SQLite محلی و همان کلید پروژه** استفاده کند. این فراخوانی فایل را باز یا ایجاد نمی‌کند. هنگام ساخت App، `state_store=stores.state` را بدهید، نه `state_store=stores`. نامزد 0.2.8.15 این اشتباه را پیش از دریافت توکن یا شروع برنامه تشخیص می‌دهد. از نامزد 0.3.6.9 اگر به‌جای وضعیت گفتگو، ذخیره‌ساز داخلی offset یا رسید وب‌هوک را بدهید، پیام خطا جای درست آن را نشان می‌دهد؛ برای polling هم `offset_store=stores.offsets` است. فایل و جدول لازم هنگام عملیات ذخیره‌ساز ایجاد می‌شود؛ قبل از آن مسیر یک فایل قابل‌نوشتن با پوشهٔ والد موجود انتخاب کنید.

```python
import batoon as bt

stores = bt.ProjectStores.sqlite("support.sqlite3", project_key="support-bot")
app = bt.App.from_env(state_store=stores.state)
# اگر حالت دریافت بازو polling است، پس از ثبت هندلرها:
app.run(offset_store=stores.offsets)
```

| ویژگی | چه زمانی استفاده می‌شود؟ |
| --- | --- |
| `stores.state` | [نگه‌داشتن مرحلهٔ گفتگو](#conversation-state)، با وصل کردن آن به App یا فراخوانی مستقیم متدهایش |
| `stores.offsets` | [ذخیرهٔ موقعیت polling](updates.md)، فقط وقتی آن را به `offset_store=` می‌دهید |
| `stores.receipts` | [ثبت دستی رسید پردازش وب‌هوک](webhook-receipts.md) در برنامهٔ خودتان؛ به‌صورت خودکار به App یا به وب‌هوک وصل نمی‌شود |

- برای همان بازو **polling یا وب‌هوک** را انتخاب کنید، نه هر دو هم‌زمان. ساخت این شیء هیچ حالتی را فعال نمی‌کند و متدهای سه ذخیره‌ساز یک تراکنش مشترک نیستند.
- برای هر بازو در فایل مشترک یک کلید ثابت و جدا بدهید و در اجراهای بعد همان کلید و مسیر را نگه دارید. کلید باید با حرف یا رقم انگلیسی شروع شود و ۱ تا ۶۴ حرف یا رقم انگلیسی، زیرخط، خط تیره یا نقطه داشته باشد. آن را رمز عبور یا مرز دسترسی حساب نکنید؛ از فایل خصوصی برنامه محافظت کنید و توکن و اطلاعات شخصی را در کلید نگذارید.
- از `SQLiteOffsetStore(path)` قدیمیِ بدون کلید به این روش که بروید، موقعیت قبلی خودکار منتقل نمی‌شود؛ کلید جدید تا پیش از ذخیرهٔ موقعیت خودش خالی است. قبل از جابه‌جایی یک بازوی فعال، موقعیت دریافت و رفتار تحویل مجدد را بررسی کنید. استفادهٔ مستقیم از هر ذخیره‌ساز همچنان به همان شکل ممکن است.

</div>

<div class="reading-panel" data-tab-title="مرجع و مهاجرت" markdown="1">

## مرجع سریع

| امضا | کاربرد |
| --- | --- |
| `App(bot, *, router=None, state_store=None)` | استفاده از کلاینت Bot، Router و [ذخیره‌ساز وضعیت](#conversation-state) اختیاری |
| `App.from_env(variable="BALE_BOT_TOKEN", *, http_client=None, router=None, state_store=None)` | ساخت از محیط، با کلاینت HTTP و Router اختیاری؛ نمونهٔ App برمی‌گرداند |
| `app.state_for(message)` یا `app.state_for(callback)` | [وضعیت گفتگو و فرستنده یا کلیک‌کننده](#bound-state)، بدون دسترسی خودکار به ذخیره‌ساز |
| `app.state_for_update(update)` | پیوند محلی وضعیت از Update بومی سازگار و متعلق به Bot همان App. |
| `app.state` | دسترسی به [وضعیت گفتگو](#conversation-state) |
| `app.bot` و `app.router` | دسترسی مستقیم به اجزای اصلی |
| `app.describe_routes(*, include_callback_data=False)` | [گزارش فقط‌خواندنی مسیرها](routing.md#route-manifest)، بدون اجرا |
| `app.include_router(router)` | کپی مسیرهای یک بخش تنظیم‌شده؛ خطا در صورت تداخل، بدون ثبت ناقص |
| `app.on_pre_checkout_query` | ثبت هندلر مستقل پیش‌پرداخت؛ هیچ تصمیم موافق یا مخالف خودکار نیست |
| `app.command(name, *, aliases=(), filter=None, description=None)` | ثبت فرمان و، در صورت داشتن توضیح، افزودن نام اصلی به پیش‌نمایش منو |
| `app.command_menu()` | پیش‌نمایش محلی نام‌های اصلیِ دارای توضیح؛ بدون درخواست |
| `app.command_menu_diff(current)` | مقایسهٔ فهرست فرمان‌های دریافت‌شده با منوی محلی، بدون انتشار. [راهنما](routing.md) |
| `await app.publish_command_menu(*, clear_if_empty=False)` | [انتشار صریح منوی فرمان‌های بازو](routing.md)، بدون خواندن یا تکرار خودکار؛ منوی خالی پیش‌فرض چیزی را تغییر نمی‌دهد |
| `app.on_message` یا `app.on_message(filter)` | ثبت هندلر عمومی یا شرطی پیام |
| `app.on_edited_message` یا `app.on_edited_message(filter)` | ثبت هندلر عمومی یا شرطی برای پیام ویرایش‌شده |
| `app.callback(data)` | ثبت هندلر callback مشخص |
| `app.callback_group(namespace)` | ثبت [هندلر گروه](callbacks.md#callback-groups) با ورودی `(callback, value)`؛ بعد از تطبیق دقیق |
| `app.on_callback` | ثبت هندلر عمومی callback |
| `app.run(*, offset_store=None, timeout=20, on_error=None, max_rate_limit_wait=None)` | اجرای مستقل polling |
| `await app.start(*, offset_store=None, timeout=20, on_error=None, max_rate_limit_wait=None)` | اجرای polling در محیط async |
| `app.parse_update(payload) -> Update` | بررسی شکل دیکشنری خام و اتصال مدل به Bot؛ بدون اجرا یا اثر بیرونی. ورودی نامعتبر: `ValueError`. |
| `await app.dispatch(update, *, username=None)` | پردازش یک Update یا دیکشنری |
| `await app.aclose()` | بستن کلاینت HTTP متعلق به Bot |

## مهاجرت از Bot و Router

استفادهٔ مستقیم از `Router()`، `Bot()` و `run_polling()` همچنان پشتیبانی می‌شود؛ برای کد موجود لازم نیست هیچ‌چیز تغییر کنید. اگر می‌خواهید ورودی برنامه کوتاه‌تر شود، این جابه‌جایی کافی است:

**قبل:**

```python
router = bt.Router()
bot = bt.Bot.from_env()
# ثبت هندلرها با router.command و غیره
bt.run_polling(bot, router)
```

**بعد:**

```python
app = bt.App.from_env()
# ثبت هندلرها با app.command و غیره
app.run()
```

برای شناخت مفاهیم و تفاوت اجزا، [مفاهیم پایه](concepts.md) را بخوانید. برای تست بدون توکن واقعی، [راهنمای تست آفلاین](testing.md) را ببینید.

</div>

</div>
