# فیلترهای پیام

با `@router.on_message(filter)` برای یک نوع یا محتوای خاص هندلر ثبت کنید. هر هندلر یک `Message` می‌گیرد.

برای ذخیره و بازیابی شرط‌های متنی و نوع گفتگو بدون نوشتن کد اجرایی، [تعریف فیلتر با JSON](filter-spec.md) را ببینید.

<div class="reading-tabs" data-tab-label="فیلترها" data-tab-default="0" markdown="1">
<div class="reading-panel" data-tab-title="فیلترهای پایه" markdown="1">

<a id="filter-factories"></a>

## فیلتر آماده یا تابع سازنده؟

بعضی فیلترها آماده‌اند: `bt.filters.text` وقتی مقدار متن رشته باشد تطبیق دارد، حتی اگر رشته خالی باشد؛ پیام بدون متن تطبیق ندارد. اگر فیلد `text` یک رویداد خام نوع نامعتبر داشته باشد، مسیریاب پیش از رسیدن به فیلتر آن را رد می‌کند. `bt.filters.photo` وقتی پیام دست‌کم یک نسخهٔ قابل‌استفاده از عکس دارد تطبیق پیدا می‌کند. برای شرطی که مقدار می‌گیرد، تابع سازنده را **صدا بزنید**؛ مثلاً `bt.filters.chat_type("private")` شرط «فقط گفت‌وگوی خصوصی» را می‌سازد و `bt.filters.text("سلام")` شرط «متن دقیقاً سلام باشد» را.

برای فرمان خصوصی بنویسید `@router.command("help", filter=bt.filters.chat_type("private"))`؛ یعنی نتیجهٔ تابع را بدهید، نه خودِ `bt.filters.chat_type`. همین قاعده برای `App.command()` هم برقرار است: فیلتر باید متد `matches(message)` برای بررسی پیام داشته باشد. نتیجهٔ فیلتر باید همگام باشد. اگر به اشتباه تابع `async`، نتیجهٔ قابل `await` یا مولد ناهمگام (`async` همراه `yield`) بدهید، مسیریاب آن را به عنوان تطبیق مثبت نمی‌پذیرد و `TypeError` می‌دهد، حتی در فیلترهای ترکیبی. بررسی نیازمند شبکه یا پایگاه دادهٔ ناهمگام را داخل هندلر و پیش از اقدام `await` کنید. هنگام ساخت `MessageFilter` باید خود تابع شرط را بدهید، نه یک مقدار مثل `False` یا `42`؛ هیچ شرطی در زمان ساخت اجرا نمی‌شود. ساختن فیلتر با نتیجهٔ تطبیق فرق دارد؛ اگر از بدنهٔ شرط یک فیلتر دیگر برگردانید، Batoon خطا می‌دهد و آن را اجرا نمی‌کند. شرط باید پاسخ بررسی همین پیام را برگرداند. اگر به‌اشتباه تابع سازنده را بدهید، هنگام اعمال دکوراتور `TypeError` می‌گیرید و هیچ‌یک از مسیرهای قبلیِ نام فرمان یا نام‌های جایگزین عوض نمی‌شوند.

اگر کار فقط بررسی نوع گفتگو است، `f.private`، `f.group` و `f.channel` همان شکل آمادهٔ `f.chat_type("private")`، `f.chat_type("group")` و `f.chat_type("channel")` هستند و پرانتز نمی‌خواهند. مثلاً می‌توانید `filter=f.private` را مستقیم روی فرمان راهنما بگذارید. این‌ها نوع گفتگو را می‌سنجند، نه اینکه فرستنده مدیر است یا مجوز ویژه دارد. برای `chat_type()` باید رشتهٔ غیرخالی بدهید؛ اگر تنظیم نامشخص (`None`) باشد، هنگام ساخت فیلتر خطا می‌گیرید، نه اینکه پیام‌های بدون نوع گفتگو به آن هندلر برسند. نام‌های غیرخالی به‌صورت دقیق و با حفظ بزرگی حروف مقایسه می‌شوند.

- `f.is_command` شکل فرمان در ابتدای متن را می‌سنجد: `/help` و `/help@MyBot` پذیرفته می‌شوند؛ خط مورب تنها، `/help@`، نامِ خراب یا کپشن عکس پذیرفته نمی‌شود. با متن شبیه مسیر فایل مانند `/docs/guide` هم تطبیق ندارد، هرچند Router می‌تواند همان نام محلی را در صورت ثبت صریح اجرا کند. این فیلتر نمی‌گوید فرمان ثبت شده یا برای همین بازوست. برای بررسی نام ثبت‌شده، [پیش‌نمایش مسیر](routing.md) را ببینید.
- `f.text & ~f.is_command` برای زمانی مفید است که یک پاسخ عمومی فقط برای متن عادی می‌خواهید. هندلرهای ثبت‌شده با `command()` همچنان طبق ترتیب معمول اجرا می‌شوند.
- `f.has_reply` یعنی پیامِ اصلی به شکل معتبر همراه ریپلای آمده است؛ `f.has_thread` یعنی پیام شناسهٔ صحیح موضوع دارد. مثلاً `f.group & f.has_reply` فقط پیام‌هایی را در گروه می‌گیرد که به پیامی مشخص پاسخ داده‌اند.

<a id="text-boundaries"></a>

## وقتی متن با عبارتی شروع یا تمام می‌شود

با `bt.filters.text(starts_with=...)` ابتدای متن و با `ends_with=...` انتهای آن را بررسی کنید. مثلاً یک هندلر برای پیام‌هایی که با «سفارش:» شروع و با `!` تمام می‌شوند:

```python
import batoon as bt

router = bt.Router()


@router.on_message(bt.filters.text(starts_with="سفارش:", ends_with="!"))
async def confirm_order_text(message: bt.Message):
    await message.reply("متن سفارش دریافت شد.")
```

«سفارش: ۲۵!» پذیرفته می‌شود؛ «سلام سفارش: ۲۵!» و «سفارش: ۲۵؟» نه. اگر بعد از علامت `!` فاصله بگذارید، شرط پایان برقرار نیست. مثل بقیهٔ مسیرهای فیلترشده، این هندلر را قبل از فیلتر عمومی متن ثبت کنید.

- هر شرطی را که بدهید باید برقرار باشد؛ مثلاً `text("سفارش: ۲۵!", starts_with="سفارش:")` هم کل متن و هم ابتدا را بررسی می‌کند. `contains=...` همچنان برای یافتن عبارت در هر جای متن است.
- `ignore_case=True` بزرگی حروف را با قواعد یونیکد نادیده می‌گیرد؛ مثلاً `HELP` و `help` یکسان بررسی می‌شوند. فاصله‌ها یا شکل نویسه‌ها خودکار اصلاح نمی‌شوند و شرط‌ها عبارت منظم (regex) نیستند.
- `None` یعنی آن شرط را نگذار. `text("")` فقط با رشتهٔ خالی تطبیق دارد، اما رشتهٔ خالی در `contains`، `starts_with` یا `ends_with` هر **متنی** را می‌پذیرد. پیام بی‌متن (`None`) با این فیلترها تطبیق ندارد.
- اگر به‌جای رشته یا `None` عدد یا مقدار دیگری برای الگو بدهید، یا `ignore_case` را غیر از `True` و `False` بگذارید، هنگام ساخت فیلتر `TypeError` می‌گیرید؛ لازم نیست منتظر رسیدن پیام بمانید. در [قالب JSON فیلتر](filter-spec.md)، برای متن از عملگرهای `text_starts_with` و `text_ends_with` استفاده کنید؛ هرکدام به‌تنهایی یا در یک شرط `and` قابل‌استفاده‌اند، اما مقدارشان نمی‌تواند رشتهٔ خالی باشد. `caption` همچنان فقط فیلتر پایتونی است.

<a id="caption-filter"></a>

## فیلتر کردن کپشن، جدا از متن پیام

`f.caption` هر پیام دارای کپشنِ رشته‌ای را می‌گیرد، بدون اینکه نوع فایل را بررسی کند. مثلاً می‌توانید همان شرط را برای کپشن عکس یا سند به کار ببرید:

```python
import batoon as bt

router = bt.Router()
f = bt.filters


usable_document = f.document & f.MessageFilter(lambda message: message.document is not None)

@router.on_message((f.photo | usable_document) & f.caption(starts_with="رسید:", ends_with="!"))
async def confirm_receipt_caption(message: bt.Message):
    await message.reply("کپشن رسید دریافت شد.")
```

هندلر عکس یا سند با کپشن «رسید: ۴۲!» را می‌گیرد؛ نه پیام متنی و نه فایل بدون کپشن. usable_document وجود مدل خوانای سند را نیز بررسی می‌کند.

فیلتر caption مانند text از تطبیق دقیق، contains، starts_with، ends_with و ignore_case پشتیبانی می‌کند. فیلتر کپشن فقط پایتونی است؛ ورودی نامعتبر TypeError می‌دهد.

## ترکیب فهرست فیلترها و الگوی متنی

`any_of(*conditions)` دست‌کم یک شرط و `all_of(*conditions)` همهٔ شرط‌ها را بررسی می‌کند. any_of خالی هیچ پیام را نمی‌گیرد و all_of خالی خطا می‌دهد.

`f.regex(r"سفارش\s+\d+")` (یا `f.Regex(...)`) الگو را به‌طور پیش‌فرض در متن پیام جست‌وجو می‌کند؛ با چنین الگویی «وضعیت سفارش ۴۲» پیدا می‌شود. برای تشخیص شمارهٔ سفارش در کپشنِ عکس، از `f.photo & f.regex(r"سفارش\s+\d+", source="caption")` استفاده کنید. هر فیلتر فقط همان بخش انتخاب‌شده را می‌سنجد؛ متن جای خالی کپشن را پر نمی‌کند و برعکس.

regex الگوی کامپایل‌شده و flags می‌پذیرد. از الگوهای قابل اعتماد استفاده کنید؛ برای جست‌وجوی ساده contains کافی است.

`max_length=80` ورودی طولانی‌تر از ۸۰ کدپوینت را بدون اجرای regex رد می‌کند؛ None یعنی بدون سقف و صفر یعنی فقط رشتهٔ خالی. این گزینه مهلت اجرای regex نیست.

</div>

<div class="reading-panel" data-tab-title="مثال و ترکیب" markdown="1">

## مثال کامل

```python
import os

import batoon as bt

router = bt.Router()
f = bt.filters


@router.command("start")
async def start(message):
    await message.reply("متن، عکس یا ویدیو بفرست.")


@router.on_message(f.text("سلام"))
async def hello(message):
    await message.reply("سلام! خوش اومدی.")


@router.on_message(f.emoji("👋"))
async def wave(message):
    await message.reply("👋")


@router.on_message(f.text)
async def other_text(message):
    await message.reply(f"متنت رو گرفتم: {message.text}")


@router.on_message(f.photo(max_size=1_000_000))
async def small_photo(message):
    if photo := message.best_photo:
        print("اندازهٔ عکس (بایت):", photo.file_size)
    await message.reply(message.caption or "عکس رو گرفتم.")


@router.on_message(f.photo)
async def other_photo(message):
    await message.reply("عکس دریافت شد.")


@router.on_message(f.video(max_duration=30, max_size=5_000_000))
async def short_video(message):
    await message.reply("ویدیوی کوتاه دریافت شد.")


@router.on_message(f.video)
async def other_video(message):
    await message.reply("ویدیو دریافت شد.")


@router.on_message
async def fallback(message):
    await message.reply("پیام دریافت شد.")


bt.run_polling(bt.Bot(os.environ["BALE_BOT_TOKEN"]), router)
```

## ترتیب اجرا

۱. اگر نام فرمان و [فیلتر اختیاری آن](routing.md) تطبیق داشته باشند، هندلر همان فرمان اجرا می‌شود.
۲. سپس فیلترها به ترتیب ثبت بررسی می‌شوند و اولین تطبیق اجرا می‌شود.
۳. اگر هیچ فیلتری تطبیق نداشته باشد، هندلر عمومی `@router.on_message` اجرا می‌شود.

برای هر پیام حداکثر یک هندلر اجرا می‌شود. فیلتر دقیق «سلام» را قبل از متن عمومی و فیلتر حجم یا زمان را قبل از نوع عمومی عکس یا ویدیو ثبت کنید.

## ترکیب فیلترها با `&`، `|` و `~`

- `a & b` یعنی هر دو شرط برقرار باشند. اگر شرط اول رد شود، دومی بررسی نمی‌شود.
- `a | b` یعنی حداقل یک شرط برقرار باشد. اگر شرط اول برقرار باشد، دومی بررسی نمی‌شود.
- `~a` نتیجهٔ شرط را برعکس می‌کند.

در پایتون `~` قبل از `&` و `&` قبل از `|` اعمال می‌شود. از پرانتز برای مشخص کردن گروه شرط‌ها استفاده کنید.

**نکتهٔ دسترسی:** `and`، `or` و `not` پایتون فیلترهای Batoon را برای بررسی پیام ترکیب نمی‌کنند؛ مثلاً `f.private and f.sender_id(admin_id)` می‌تواند فقط شرط شناسهٔ مدیر را باقی بگذارد و شرط گفتگوی خصوصی از دست برود. برای همان هدف حتماً `f.private & f.sender_id(admin_id)` بنویسید. برای آزمودن فیلتر یک پیام، `condition.matches(message)` را صدا بزنید؛ وجود شیء فیلتر به معنای برقرار بودن شرط نیست.

```python
@router.on_message((f.photo | f.video) & f.chat_type("private"))
async def private_media(message: bt.Message):
    await message.reply("رسانه در گفتگوی خصوصی دریافت شد.")


@router.on_message(f.text & f.chat_type("private") & ~f.sender_id(admin_id))
async def other_private_text(message: bt.Message):
    await message.reply("متن دریافت شد.")
```

مثال اول عکس و ویدیو را فقط در گفتگوی خصوصی می‌گیرد. مثال دوم متن خصوصی‌ای را می‌گیرد که شرط شناسهٔ مدیر روی آن برقرار نیست. برای اینکه فقط کاربران مشخصِ غیرمدیر را بگیرید، شرط `f.has_sender` را هم اضافه کنید.

### فرستندهٔ مشخص یا ناشناس

`f.has_sender` وقتی تطبیق دارد که `message.sender` یک کاربر باشد. `~f.has_sender` پیام‌هایی را می‌گیرد که `message.sender` آن‌ها `None` است، از جمله پیام ارسال‌شده از طرف کانال یا مدیر ناشناس.

| فرستنده | `~f.has_sender` | `~f.sender_id(admin_id)` | `f.has_sender & ~f.sender_id(admin_id)` |
| --- | --- | --- | --- |
| مدیر | رد | رد | رد |
| کاربر مشخصِ غیرمدیر | رد | قبول | قبول |
| بدون کاربر مشخص | قبول | قبول | رد |

```python
@router.on_message(f.text & ~f.has_sender)
async def text_without_sender(message: bt.Message):
    print("پیام متنی بدون فرستندهٔ کاربری مشخص دریافت شد.")


@router.on_message(f.text & f.has_sender & ~f.sender_id(admin_id))
async def non_admin_text(message: bt.Message):
    await message.reply("پیام شما دریافت شد.")
```

این دو هندلر را پیش از هندلر عمومی متن ثبت کنید. اگر `f.has_sender` را از هندلر دوم بردارید، فیلترش می‌تواند متن بدون فرستندهٔ مشخص را هم بپذیرد، چون شناسهٔ مدیر روی آن تطبیق پیدا نمی‌کند.

### محدود کردن یک هندلر به چند کاربر و گفتگو

اگر چند مدیر دارید، لازم نیست برای هر شناسه یک شرط جدا با `|` بنویسید. `sender_ids()` تطبیق با **یکی از شناسه‌های فرستنده** را می‌سنجد؛ `chat_ids()` تطبیق با **یکی از شناسه‌های گفتگو** را. برای اینکه هر دو شرط برقرار باشند، آن‌ها را با `&` ترکیب کنید:

```python
import batoon as bt

router = bt.Router()
f = bt.filters
admin_ids = [12001, 12002]  # شناسه‌های کاربری نمونه
group_ids = [-21001, -21002]  # شناسه‌های گفتگوی نمونه

@router.command("report", filter=f.sender_ids(*admin_ids) & f.chat_ids(*group_ids))
async def admin_report(message: bt.Message):
    await message.reply("گزارش فقط در گروه‌های مشخص برای مدیران تعیین‌شده نمایش داده می‌شود.")
```

می‌توانید عددها را مستقیم هم بدهید: `f.sender_ids(12001, 12002)`. اگر فهرست دارید، پیش از نام آن `*` بگذارید تا هر عدد جداگانه به فیلتر برسد. فهرست خالی هیچ پیامی را نمی‌پذیرد و تکرار یک شناسه تفاوتی نمی‌سازد. شناسه باید عدد صحیح پایتون باشد؛ مثلاً `"12001"`، `12001.0` یا `True` در زمان ساخت فیلتر خطای نوع می‌دهند.

فیلتر فرستنده، شناسهٔ کاربریِ فرستندهٔ **همین پیام** را می‌سنجد، نه نویسندهٔ پیام فورواردشده یا هویت مدیر ناشناس. فیلتر گفتگو جداگانه فقط شناسهٔ خود گفتگو را می‌سنجد. این نمونه افراد تعیین‌شده در تنظیمات شما را محدود می‌کند؛ مدیر بودن آن‌ها در خود بله را بررسی نمی‌کند. برای محدود کردن دسترسی از همین شرط مثبت استفاده کنید: `~f.sender_ids(...)` می‌تواند پیام بدون فرستندهٔ قابل‌شناسایی را هم بپذیرد.

### مثال کامل عکس در گفتگوی خصوصی مدیر

پس از [نصب و تنظیم توکن](quickstart.md)، `BALE_ADMIN_ID` را روی شناسهٔ عددی حساب مدیر تنظیم کنید. در PowerShell می‌توانید از `$env:BALE_ADMIN_ID = "123456789"` استفاده کنید.

```python
import os

import batoon as bt

router = bt.Router()
admin_id = int(os.environ["BALE_ADMIN_ID"])
f = bt.filters

private_admin_photo = f.photo & f.chat_type("private") & f.sender_id(admin_id)


@router.on_message(private_admin_photo)
async def admin_photo(message: bt.Message):
    await message.reply("عکس مدیر در گفتگوی خصوصی دریافت شد.")


@router.on_message(f.photo)
async def other_photo(message: bt.Message):
    await message.reply("این عکس شرایط هندلر مدیر را ندارد.")


bt.run_polling(bt.Bot(os.environ["BALE_BOT_TOKEN"]), router)
```

عکس خصوصی مدیر به `admin_photo` می‌رسد. عکس کاربر دیگر یا عکس مدیر در گروه به `other_photo` می‌رسد. ترتیب ثبت مهم است. اگر فیلتر عمومی عکس را اول ثبت کنید، همان هندلر عمومی اجرا می‌شود. برای قید حجم، در ترکیب بالا `f.photo` را با `f.photo(max_size=1_000_000)` جایگزین کنید.

`chat_type("private")` مقدار `message.chat.type` را بررسی می‌کند. `sender_id(admin_id)` شناسهٔ `message.sender` را بررسی می‌کند. اگر پیام کاربر مشخصی نداشته باشد، مثل پیام کانال یا مدیر ناشناس، شرط شناسه تطبیق پیدا نمی‌کند.

</div>

<div class="reading-panel" data-tab-title="فیلترهای تخصصی" markdown="1">

<details markdown="1" class="guide-details">
<summary>فیلترهای تخصصی: تاپیک، مخاطب، رسانه و عضویت</summary>

## محدود کردن هندلر به یک تاپیک مشخص

`f.thread_id(topic_id)` شناسهٔ تاپیک پیام را بررسی می‌کند. آن را با `f.chat_id(chat_id)` ترکیب کنید تا هر دو شناسه تطبیق داشته باشند. پیام بدون شناسهٔ تاپیک به این هندلر نمی‌رسد.

```python
import batoon as bt

router = bt.Router()
f = bt.filters
chat_id = 123456789  # شناسهٔ گفتگوی خصوصی
topic_id = 42  # شناسهٔ تاپیک پشتیبانی در همین گفتگو


@router.on_message(f.chat_id(chat_id) & f.thread_id(topic_id))
async def support_topic(message: bt.Message):
    await message.reply("پیام در تاپیک پشتیبانی دریافت شد.")
```

شناسه‌ها را با مقادیر گفتگوی خودتان جایگزین کنید. شناسهٔ تاپیک را می‌توانید از `topic.message_thread_id` بعد از ساخت موضوع یا از `message.message_thread_id` در پیام دریافتی بخوانید. [راهنمای کار با تاپیک](client.md)

## دریافت مخاطب، موقعیت و دادهٔ مینی‌اپ

وقتی کاربر کارت مخاطب یا موقعیتی روی نقشه را می‌فرستد، لازم نیست خودتان دیکشنری پیام را باز کنید. از این سه فیلتر **بدون پرانتز** استفاده کنید:

| فیلتر | دادهٔ قابل خواندن در همان پیام |
| --- | --- |
| `f.contact` | `message.contact` از نوع `Contact`؛ شمارهٔ تلفن (`phone_number`) و نام (`first_name`) رشته‌اند. نام خانوادگی (`last_name`) و شناسهٔ کاربر (`user_id`) ممکن است `None` باشند. |
| `f.location` | `message.location` از نوع `Location`؛ `latitude` عرض و `longitude` طول جغرافیایی است. عدد صفر معتبر است. |
| `f.web_app_data` | `message.web_app_data` از نوع `WebAppData`؛ `data` یک رشته است. کتابخانه آن را به JSON تبدیل یا اجرا نمی‌کند. |

مثلاً در رباتی که `app` را ساخته‌اید، این هندلر فقط فرمی با گزینهٔ مشخص و شناخته‌شده را می‌پذیرد:

```python
from batoon import filters as f

@app.on_message(f.web_app_data & f.chat_type("private"))
async def form_result(message):
    result = message.web_app_data
    if result is None or result.data != "preview":
        await message.reply("این گزینه شناخته‌شده نیست.")
        return
    await message.reply("پیش‌نمایش انتخاب شد.")
```

اگر داده وجود نداشته باشد یا فیلدهای ضروری آن قابل خواندن نباشند، ویژگی متناظر `None` است و فیلتر تطبیق ندارد. `message.raw` دست‌نخورده می‌ماند. این فیلترها روی دریافت پیام کار می‌کنند؛ خودشان از کسی شماره یا موقعیت درخواست نمی‌کنند.

**حریم خصوصی:** کارت مخاطب لزوماً متعلق به فرستنده نیست. شماره، نام یا مختصات را در گزارش عمومی چاپ نکنید؛ فقط در صورت نیاز و با اطلاع کاربر آن‌ها را نگه دارید. دادهٔ مینی‌اپ می‌تواند ساختگی باشد: نوع و مقدارهای مجاز را بررسی کنید. پذیرفتن متن «مدیر» یا «پرداخت شد» به معنای تأیید هویت یا پرداخت نیست.

مرجع بله: [Contact](https://docs.bale.ai/#contact)، [Location](https://docs.bale.ai/#location) و [WebAppData](https://docs.bale.ai/#webappdata).

<a id="photo-sizes"></a>

## عکس و کپشن

`message.photo` نسخه‌های قابل‌استفادهٔ عکس را به شکل یک tuple از `PhotoSize` می‌دهد. نسخه‌ای که شناسه‌های رشته‌ای فایل یا عرض و ارتفاع صحیح و نامنفی ندارد، کنار گذاشته می‌شود. دادهٔ اصلی در `message.raw` تغییر نمی‌کند. هر `PhotoSize` پنج فیلد دارد.

| فیلد | کاربرد |
| --- | --- |
| `file_id` | شناسهٔ دریافت یا استفادهٔ دوباره از فایل |
| `file_unique_id` | شناسهٔ پایدار برای تشخیص تکرار |
| `width`، `height` | ابعاد به پیکسل |
| `file_size` | حجم به بایت؛ اگر غایب یا نامعتبر باشد `None` است |

متن کپشن از `message.caption` و بخش‌های دارای قالب یا نشانه از `message.caption_entities` در دسترس‌اند. کپشن غیررشته‌ای در نمای مدل `None` است و با شرط کپشن تطبیق ندارد. کپشن در `message.text` قرار نمی‌گیرد و عکس کپشن‌دارِ بدون متن جدا با فیلتر `text` تطبیق ندارد. برای تطبیق دقیق کپشن عکس می‌توانید `f.photo(caption="نمونه")` بنویسید؛ برای شرط‌هایی مثل بخشی از کپشن، از [فیلتر کپشن](#caption-filter) استفاده کنید. پیام بدون نسخهٔ قابل‌استفاده، tuple خالی دارد. [ساختار PhotoSize در بله](https://docs.bale.ai/#photosize)

فیلتر عکس از نسخهٔ قابل‌استفاده‌ای با بیشترین مساحت استفاده می‌کند. اگر هیچ نسخهٔ قابل‌استفاده‌ای نباشد، حتی فیلتر عمومی `f.photo` هم تطبیق ندارد؛ پیام هنوز می‌تواند به هندلر عمومی پیام برسد. اگر فقط حجم نسخهٔ انتخاب‌شده نامشخص باشد، فیلتر با شرط حجم تطبیق ندارد، اما `f.photo` می‌تواند پیام را بگیرد.

### خواندن بخش‌های مشخص‌شده در متن یا کپشن

بله گاهی جای نام کاربری (`mention`) یا فرمان بازو (`bot_command`) را همراه پیام می‌فرستد. هر `MessageEntity` شامل `type`، `offset` (نقطهٔ شروع) و `length` (طول) است. برای متن از `message.entities`، و برای کپشن از `message.typed_caption_entities` استفاده کنید؛ هر دو یک `tuple` از مدل‌های خواندنی می‌دهند. `message.caption_entities` قدیمی همچنان دیکشنری‌های خام کپشن را برمی‌گرداند.

```python
@app.on_message(bt.filters.text)
async def read_mentions(message):
    for entity in message.entities:
        if entity.type == "mention":
            mention = entity.extract(message.text)
            if mention is not None:
                await message.reply("یک نام کاربری در متن پیدا شد.")
                return
```

**چرا مستقیم از برش پایتون استفاده نکنیم؟** بله شروع و طول را برحسب واحدهای UTF‑16 می‌دهد، نه اندیس کاراکتر در پایتون. مثلاً برای `"🌿 سلام @demo"`، موقعیت `@` در پایتون ۷ ولی در UTF‑16 برابر ۸ است. `bt.MessageEntity("mention", 8, 5).extract("🌿 سلام @demo")` مقدار `"@demo"` را می‌دهد. برای کپشن هم همان متد را با `message.caption` صدا بزنید. متن اصلی را بدهید؛ تغییر فاصله‌ها، حذف ایموجی یا نرمال‌سازی، موقعیت‌ها را عوض می‌کند.

اگر فهرستی وجود نداشته باشد، نتیجه خالی است. رکوردهای ناقص یا با عدد نامعتبر از نمای مدل‌دار کنار گذاشته می‌شوند؛ دادهٔ اصلی در `message.raw` می‌ماند. نوع رشته‌ایِ جدید و ناشناخته حفظ می‌شود. `extract` برای متن ناموجود، بازهٔ خارج از متن یا مرزی که وسط یک ایموجی دوواحدی بیفتد، `None` می‌دهد. این متادیتا مدرک هویت یا مجوز برای اجرای یک فرمان نیست.

این قابلیت مخصوص **خواندن** است. مرجع فعلی بله آرایهٔ `entities` یا `caption_entities` را در جدول پارامترهای ارسال متن یا ویرایش متن/کپشن مستند نکرده است؛ Batoon از روی فیلدهای دریافتی، گزینهٔ ارسالی حدس نمی‌زند. برای نوشتن متن قالب‌دار از [قالب‌بندی مستند بله](https://docs.bale.ai/#sendmessage) استفاده کنید. [مرجع MessageEntity](https://docs.bale.ai/#messageentity)

#### فیلتر کردن منشن یا بازهٔ دیگری که همراه پیام آمده

`f.entity("mention", text="@demo", ignore_case=True)` فقط وقتی تطبیق دارد که بله یک بازهٔ معتبر از نوع منشن فرستاده باشد و **تمام متن همان بازه** با «@demo» یکی باشد. مثلاً در `🌿 سلام @Demo`، همین یک منشن کافی است؛ وجود نوشتهٔ «@demo» بدون دادهٔ منشن کافی نیست. `f.group & f.entity("mention")` هر منشن معتبر را در متن پیام گروه می‌پذیرد. برای کپشن به‌جای متن، `caption=True` بدهید.

اگر نوعی مثل `hashtag`، `url` یا `bold` واقعاً در دادهٔ دریافتی وجود داشته باشد، می‌توانید همان نام دقیق را در `kind` بدهید. این فیلتر از روی شکل متن برچسب، نشانی یا قالب را حدس نمی‌زند. برای لینک هم متنِ قابل‌دیدنِ بازه بررسی می‌شود، نه مقصد پنهان، هویت یا اجازهٔ انجام کار. مقصدها و مجوزها را جداگانه بررسی کنید.

با حذف `text` (یا `text=None`) وجود بازهٔ معتبر کافی است؛ `text=""` فقط بازهٔ واقعاً خالی را می‌پذیرد. اگر دادهٔ بازه خراب باشد، مثلاً از وسط ایموجی شروع شود یا از متن خارج باشد، تطبیق ندارد. فیلتر هیچ درخواست شبکه‌ای نمی‌زند و به قالب JSON فیلترها عملگر جدیدی اضافه نمی‌کند.

<a id="membership-events"></a>

## ورود و خروج عضو گروه

بله ورود یا خروج عضو را در یک **پیام سرویس** می‌فرستد؛ آن را از متن‌هایی مثل «علی عضو شد» حدس نزنید. `message.new_chat_members` یک tuple از مدل‌های `User` است و ممکن است بیش از یک عضو داشته باشد. `message.left_chat_member` یک `User` یا `None` است؛ این فیلد می‌گوید چه کسی خارج یا حذف شده، نه دلیل یا عامل خروج. این افراد لزوماً `message.sender` نیستند. بله ممکن است خودِ بازو را هم در فهرست عضوهای جدید یا در فیلد خروج بفرستد. [ساختار پیام در بله](https://docs.bale.ai/#message)

فیلترهای آمادهٔ `bt.filters.new_chat_members` و `bt.filters.left_chat_member` را بدون پرانتز به `@app.on_message(...)` بدهید. دادهٔ ناقص به‌جای تبدیل حدسی کنار گذاشته می‌شود؛ اگر هیچ عضو قابل‌خواندنی نباشد، tuple خالی یا `None` می‌گیرید و فیلتر مربوط تطبیق ندارد. در فهرست ورود، ترتیب عضوهای معتبر حفظ می‌شود. دادهٔ اصلی در `message.raw` می‌ماند.

### تمرین آفلاین: یک خوش‌آمد برای یک رویداد

کد را با نام `offline_membership.py` ذخیره و با پایتونِ همان محیطی که Batoon در آن نصب است اجرا کنید: در PowerShell با `.\.venv\Scripts\python.exe offline_membership.py` و در Bash با `./.venv/bin/python offline_membership.py`. همهٔ داده‌ها ساختگی‌اند. این برنامه به بله وصل نمی‌شود و پیام خصوصی نمی‌فرستد.

```python
import asyncio
import json

import batoon as bt
import httpx

DEMO_GROUP = {"id": -42, "type": "group"}


def register_membership_routes(app):
    group = bt.filters.chat_id(DEMO_GROUP["id"])

    @app.on_message(bt.filters.new_chat_members & group)
    async def welcome(message: bt.Message):
        if any(member.is_bot is False for member in message.new_chat_members):
            await message.reply("به گروه آزمایشی خوش آمدید.")

    @app.on_message(bt.filters.left_chat_member & group)
    async def left(message: bt.Message):
        print("رویداد خروج آزمایشی دریافت شد.")


async def demo():
    sent = []

    def fake_bale(request):
        assert request.url.path.endswith("/sendMessage")
        payload = json.loads(request.content)
        sent.append(payload)
        print(payload["text"])
        return httpx.Response(200, json={"ok": True, "result": {
            "message_id": 99, "chat": DEMO_GROUP, "text": payload["text"],
        }})

    async with httpx.AsyncClient(
        transport=httpx.MockTransport(fake_bale), trust_env=False,
    ) as http:
        app = bt.App(bt.Bot("SYNTHETIC_ONLY", http_client=http))
        register_membership_routes(app)
        await app.dispatch({"update_id": 1, "message": {
            "message_id": 10, "chat": DEMO_GROUP,
            "new_chat_members": [{"id": 5, "is_bot": False}, {"id": 6, "is_bot": False}],
        }})
        await app.dispatch({"update_id": 2, "message": {
            "message_id": 11, "chat": DEMO_GROUP, "left_chat_member": {"id": 5},
        }})
    return sent


if __name__ == "__main__":
    asyncio.run(demo())
```

خروجی باید یک «به گروه آزمایشی خوش آمدید.» و سپس یک «رویداد خروج آزمایشی دریافت شد.» باشد. دو عضو در یک رویداد آمده‌اند، ولی یک خوش‌آمد شبیه‌سازی می‌شود. اگر `is_bot` نامعلوم باشد یا همهٔ تازه‌واردان بازو باشند، مثال پیام نمی‌فرستد. شناسهٔ گروه نمونه ساختگی است. در اجرای واقعی، ابتدا از اجازهٔ مدیریت همان گروه و بازو مطمئن شوید؛ دریافت این داده مجوز ارسال پیام خصوصی یا ذخیرهٔ اطلاعات عضو نیست.

این فیلترها مثل بقیه به ترتیب ثبت بررسی می‌شوند؛ اگر قبل از آن‌ها فیلتری دارید که با هر نوع پیام تطبیق می‌کند، آن را بعد از فیلترهای ورود و خروج ثبت کنید. این‌ها مدل و فیلتر **دریافت** هستند، نه متد API تازه یا فهرست کامل اعضای گروه.

<a id="origin-and-attachment-filters"></a>

## فیلترهای مبدأ، فرستنده و پیوست

- `f.has_sender_chat` پیام‌هایی را می‌گیرد که اطلاعات معتبرِ گفتگوی **فرستندهٔ فعلی** را دارند؛ مثلاً پیام مدیر ناشناس از طرف کانال. با `f.sender_chat_id(-42)` همان گفتگو را با شناسه‌اش تطبیق دهید. این شناسه نه گفتگوی مقصد پیام است، نه فرستندهٔ پیام اصلیِ فورواردشده. نبودن `f.has_sender` به‌تنهایی به معنی داشتن گفتگوی فرستنده نیست؛ ممکن است هر دو نامشخص باشند.
- `f.forwarded` یعنی از پیام اصلی دست‌کم یک مشخصهٔ قابل‌خواندن (کاربر، گفتگو، شناسهٔ پیام یا زمان) گزارش شده است. اگر این اطلاعات نرسیده باشد، از روی متن یا فرستندهٔ فعلی حدس نمی‌زند. با `f.forwarded_from(chat_id=-42)` یا `f.forwarded_from(user_id=8)` مبدأ گزارش‌شده را محدود کنید. برای یک پیام معینِ کانال، `f.forwarded_from(chat_id=-42, message_id=17)` را به کار ببرید؛ شناسهٔ پیام به‌تنهایی کافی نیست. اگر چند شرط بدهید، همه باید برقرار باشند.
- `f.has_attachment` یعنی دست‌کم یکی از مدل‌های عکس، ویدیو، سند، صدا، پیام صوتی، انیمیشن یا استیکر قابل خواندن است. شکل ناقص پیوست یا کپشنِ بدون فایل تطبیق ندارد. مکان و مخاطب فیلترهای جداگانهٔ `f.location` و `f.contact` را دارند. داشتن پیوست نه می‌گوید دقیقاً یک فایل وجود دارد، نه تضمین می‌کند که سرور دانلود آن را تأیید کند.

مثلاً `f.forwarded_from(chat_id=-42) & f.has_attachment` فایل‌های گزارش‌شده از کانال مشخص را برای صف بررسی پیدا می‌کند. هیچ‌کدام از این فیلترها به شبکه وصل نمی‌شوند و وجود دادهٔ مبدأ یا پیوست جای احراز مجوز فرستندهٔ فعلی را نمی‌گیرد.

</details>

</div>

<div class="reading-panel" data-tab-title="مرجع فیلترها" markdown="1">

## شرط‌های قابل استفاده

| فیلتر | شرط‌ها و نمونه |
| --- | --- |
| `text` | [متن کامل، بخشی از متن، ابتدا یا انتهای آن](#text-boundaries). `f.text("سلام")`، `f.text(contains="راهنما", ignore_case=True)` |
| `caption` | [وجود یا محتوای کپشن](#caption-filter)، مثل `f.caption(contains="رسید")`. |
| `emoji` | توالی دقیق ایموجی به عنوان تمام متن. `f.emoji("👋")` |
| `chat_type` | نوع گفتگو، مثل `f.chat_type("private")` یا `f.chat_type("group")` |
| `chat_id` | تطبیق دقیق شناسهٔ عددی گفتگو، مثل `f.chat_id(group_id)`. [مثال محدود کردن فرمان به یک گروه](routing.md) |
| `chat_ids` | یکی از شناسه‌های گفتگو، مثل `f.chat_ids(-21001, -21002)`. فهرست خالی هیچ تطبیقی ندارد. |
| `thread_id` | تطبیق دقیق شناسهٔ عددی تاپیک، مثل `f.thread_id(topic_id)` |
| `sender_id` | شناسهٔ عددی کاربر فرستنده، مثل `f.sender_id(123456789)` |
| `sender_ids` | یکی از شناسه‌های کاربر فرستنده، مثل `f.sender_ids(12001, 12002)`. فهرست خالی هیچ تطبیقی ندارد. |
| `has_sender` | وجود فرستندهٔ کاربری. با `~f.has_sender` پیام‌های بدون کاربر مشخص را بگیرید |
| `has_sender_chat`، `sender_chat_id` | گفتگوی فرستندهٔ فعلی، جدا از مقصد و مبدأ فوروارد |
| `forwarded`، `forwarded_from` | [مبدأ گزارش‌شدهٔ پیام اصلی](#origin-and-attachment-filters)، نه مجوز فرستندهٔ فعلی |
| `has_attachment` | وجود دست‌کم یک [مدل خواندنی فایل پیوست](#origin-and-attachment-filters) |
| `new_chat_members` | ورود یک یا چند عضو قابل‌خواندن. [مثال آفلاین](#membership-events) |
| `left_chat_member` | خروج یا حذف یک عضو قابل‌خواندن. [مثال آفلاین](#membership-events) |
| `forum_topic_created` | پیام سرویس ساخت تاپیک. برای ارسال به تاپیک وجود شناسهٔ آن را هم بررسی کنید. [مثال تاپیک](client.md) |
| `reply_to` | بررسی شرط روی پیام اصلی. مثلاً `f.reply_to(f.photo)` فقط ریپلای به عکس را می‌پذیرد؛ برای شرطِ سازنده مثل نوع گفتگو، `f.reply_to(f.chat_type("group"))` بنویسید، نه `f.reply_to(f.chat_type)`. [مثال فرمان /save](routing.md) |
| `photo` | حجم، شناسهٔ فایل، عرض، ارتفاع و کپشن. `f.photo(min_width=800, max_height=1600)` |
| `video` | حجم، شناسه، عرض، ارتفاع، مدت، MIME، نام فایل و کپشن. `f.video(max_duration=60, mime_type="video/mp4")` |
| `animation` | شرط‌های ویدیو. `f.animation(mime_type="image/gif")` |
| `audio` | حجم، شناسه، مدت، MIME، نام فایل، عنوان و کپشن. `f.audio(title="نمونه", min_duration=10)` |
| `voice` | شناسه یا کپشن. اگر سرور متادیتای حجم، مدت یا MIME را هم بدهد، می‌توان با آن‌ها شرط گذاشت. `f.voice(file_unique_id="stable-id")` |
| `document` | حجم، شناسه، MIME، نام فایل و کپشن. `f.document(mime_type="application/pdf")` |
| `sticker` | حجم، شناسه، عرض، ارتفاع و نوع. `f.sticker(sticker_type="regular")` |

برای رسانه‌ها می‌توانید از `file_id=` یا `file_unique_id=` جهت تشخیص یک فایل مشخص استفاده کنید. شرط‌ها با هم اعمال می‌شوند. حداقل و حداکثر شامل خود عدد هستند. حجم با `min_size` و `max_size` برحسب بایت، زمان با `min_duration` و `max_duration` برحسب ثانیه و ابعاد با `min_width`، `max_width`، `min_height` و `max_height` برحسب پیکسل‌ سنجیده می‌شوند.

حدها باید عدد صحیح نامنفی باشند؛ مثلاً `max_size=0` معتبر است، ولی `False`، `0.0` و `"0"` در زمان ساخت فیلتر خطای `TypeError` می‌دهند. مقدار عددی دریافتیِ رسانه نیز باید صحیح و نامنفی باشد؛ مثلاً اندازهٔ خرابِ منفی با `max_size=0` هم تطبیق ندارد. مقدارهایی مثل `mime_type`، `file_name` و `caption` باید رشته باشند؛ مقایسه دقیق است و `caption=""` فقط با کپشنِ رشته‌ایِ خالی تطبیق دارد. `None` یعنی آن شرط را نگذار. اگر نوع رسانه اصلاً آن گزینه را ندارد، مثل `photo(max_duration=5)`، ساخت فیلتر با `ValueError` متوقف می‌شود.

اگر متادیتای لازم در آپدیت نباشد، فیلتر مشروط تطبیق ندارد. انیمیشن در بله ممکن است همراه با فیلد سند بیاید. Batoon انیمیشن قابل‌خواندن را برای مسیر `animation` در نظر می‌گیرد؛ اما اگر فیلد انیمیشن ناقص و سند قابل‌خواندن باشد، فقط `document` انتخاب می‌شود. [انواع پیام در بله](https://docs.bale.ai/#message)

</div>

</div>
