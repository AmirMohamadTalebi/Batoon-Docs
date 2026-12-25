# مدل‌ها و API عمومی

<span hidden data-command-help-page="reference"></span>

روی دکمهٔ «؟» کنار دستور، توضیح و نمونهٔ کوتاه آن را ببینید.

مدل‌های معرفی‌شده در این صفحه از بستهٔ `batoon` قابل import هستند. برای فهرست کامل امضاها، پارامترهای کلیدی و خروجی هر متد، [مرجع امضای متدهای Bot](bot-api.md) را ببینید.

<div class="reading-tabs" data-tab-label="مرجع توسعه‌دهندگان" data-tab-default="0" markdown="1">
<div class="reading-panel" data-tab-title="App و Bot" markdown="1">

## App

`bt.App` راه سادهٔ کنار هم قرار دادن Bot و Router است. [مرجع کامل App](app.md) · [پایش و توقف برنامهٔ ناهمگام](monitoring.md)

### سه سطح دسترسی به داده

`message.raw` دیکشنری دریافت‌شده است؛ فقط برای فیلدی که هنوز مدل عمومی ندارد و بعد از بررسی ساختار از آن استفاده کنید. ویژگی‌هایی مثل `message.sender` و `message.entities` مدل دادهٔ **همین ورودی** هستند و درخواست تازه نمی‌فرستند. در مقابل، `await message.get_chat_info()` یا `await message.get_sender_member()` دادهٔ جاری را با درخواست خواندنی از بله می‌گیرند و می‌توانند با خطای دسترسی روبه‌رو شوند. [راهنمای خواندن پیام](reading-message.md)

## ساخت کلاینت

| امضا | خروجی و رفتار |
| --- | --- |
| `Bot(token, *, http_client=None)` | خود توکن را به‌صورت رشته بدهید، نه URL کامل. مقدار غیررشته‌ای `TypeError` می‌دهد؛ پس از حذف فاصله‌های ابتدا و انتها، مقدار خالی، فاصلهٔ داخلی، نویسهٔ کنترلی یا جداکنندهٔ مسیر/نشانی پیش از هر درخواست با `ValueError` رد می‌شود. معتبر بودن شکل، اعتبار توکن را ثابت نمی‌کند. |
| `Bot.from_env(variable="BALE_BOT_TOKEN", *, http_client=None)` | نمونهٔ Bot (یا زیرکلاس) از متغیر محیطی؛ برای نام یا مقدار نامعتبر `ValueError` می‌دهد. |
| `await bot.aclose()` | کلاینت HTTP متعلق به Bot را می‌بندد. کلاینت تزریق‌شده را مالک آن می‌بندد. |

[مثال‌ها و پارامترهای ساخت کلاینت](client.md).

## مدیریت وب‌هوک

| امضا | خروجی و رفتار |
| --- | --- |
| `await bot.set_webhook(url: str) -> bool` | ثبت HTTPS با درگاه پیش‌فرض یا ۴۴۳/۸۸، بدون نام کاربری یا رمز، fragment، فاصله یا نویسهٔ کنترلی؛ فقط رشتهٔ دقیقاً خالی غیرفعال می‌کند. |
| `await bot.get_webhook_info() -> WebhookInfo` | وضعیت بدون تغییر؛ `url: str` و `is_active: bool`. جواب خارج از قرارداد، حتی فاصله به‌جای رشتهٔ خالی، `ResponseError` می‌دهد، نه گزارش وضعیت غیرفعال. |
| `WebhookInfo.check_delivery(expected_url=None)` | WebhookDeliveryReport؛ نتیجهٔ تطبیق محلی نشانی گزارش‌شده، بدون تماس یا تغییر. |
| `await bot.delete_webhook() -> bool` | غیرفعال‌سازی صریح وب‌هوک، بدون اجرای خودکار polling. |

[راهنمای وب‌هوک و روش جابه‌جایی بین حالت‌ها](updates.md#webhook). برای تشخیص دستیِ تحویل تکراری بدون اجرای دوبارهٔ handler، [SQLiteWebhookReceiptStore](webhook-receipts.md) را ببینید. معتبر بودن شکل URL اثبات اصالت درخواست ورودی یا در دسترس بودن سرور نیست. اگر URL پارامتر یا مسیر محرمانه دارد، مقدار کامل آن را چاپ نکنید.

## نام، معرفی و عکس پروفایل بازو

- `await bot.get_me()` همچنان دیکشنری خام `getMe` را می‌دهد. برای دسترسی با ویژگی‌هایی مثل `profile.id` و `profile.username`، از `await bot.get_me_user()` استفاده کنید که مدل `User` می‌سازد. هر دو نام به یک متد بله اشاره دارند. کمک‌تابع مدل، شناسهٔ صحیح مثبت، `is_bot` بولی و `first_name` رشته‌ای معتبر می‌خواهد؛ پاسخ ناسازگار `ResponseError` می‌دهد. مسیر تایپ‌دار تغییر مسیر HTTP را دنبال نمی‌کند؛ این محافظت را به مسیر خام تعمیم ندهید. این مدل برای احراز هویت کاربر ورودی یا تشخیص مجوز نیست.
- `User.check_bot_setup(*, expected_id, can_join_groups=None, has_topics_enabled=None, allows_users_to_create_topics=None)` → BotSetupReport؛ مقایسهٔ محلی فیلدهای گزارش‌شده و انتظارهای صریح، بدون احراز تازه.
- `app.command_menu()` فقط پیش‌نمایش محلی است. بعد از مرور منو، `await app.publish_command_menu()` منوی همان لحظه را صریحاً منتشر می‌کند. اگر پیش‌نمایش خالی باشد، به‌طور پیش‌فرض بدون درخواست `False` برمی‌گردد؛ پاک‌کردن منوی خالی‌شده نیاز به `clear_if_empty=True` دارد. `False` می‌تواند پاسخ بله به درخواست واقعی هم باشد. هنگام شروع، ثبت فرمان یا ترکیب Router انتشار خودکار انجام نمی‌شود. [راهنمای منوی فرمان](routing.md)
- `await bot.set_my_commands(commands)` **کل منو** را جایگزین می‌کند. دنباله‌ای از `BotCommand` یا نگاشت‌هایی با دقیقاً دو کلید `command` و `description` بدهید. برای انتشار، نام فرمان بدون `/` و شامل ۲ تا ۳۲ حرف یا رقم لاتین یا زیرخط و توضیح غیرخالی تا ۲۵۶ نویسه باشد. این شرط برای منوی منتشرشده است و پیش‌نمایش مسیر یا فیلترِ کنترل دسترسی نیست. برای خواندن منو `get_my_commands()` و برای پاک کردن صریح آن `delete_my_commands()` را ببینید. [مدل فرمان بله](https://docs.bale.ai/#botcommand)

`await bot.set_my_name(name)` مقدار `bool` و `await bot.get_my_name()` نام نمایشی بازو را به‌صورت `str` برمی‌گرداند. [مثال تنظیم نام بازو](client.md)

`BotProfileSnapshot(*, name, description, short_description)` و `snapshot.diff(name=None, description=None, short_description=None)`؛ مقایسهٔ مقادیر صریح با خروجی نام فیلدهای متفاوت، بدون انتشار.

`await bot.set_my_description(description)` مقدار `bool` و `await bot.get_my_description()` خود متن را به‌صورت `str` برمی‌گرداند. [مثال تنظیم و خواندن متن معرفی](client.md)

`await bot.set_my_short_description(short_description)` مقدار `bool` و `await bot.get_my_short_description()` متن کوتاه پروفایل را به‌صورت `str` برمی‌گرداند. [مثال معرفی کوتاه پروفایل](client.md)

`await bot.set_my_profile_photo(photo)` یک `Path` به تصویر محلی می‌گیرد و نتیجهٔ بولی برمی‌گرداند. [مثال آپلود لوگو](client.md)

`await bot.remove_my_profile_photo()` عکس پروفایل بازو را حذف می‌کند و نتیجهٔ بولی برمی‌گرداند. [مثال حذف عکس](client.md)

## تنظیمات بازو

`await bot.set_my_settings(can_join_groups=..., has_topics_enabled=..., allows_users_to_create_topics=...)` نتیجهٔ بولی می‌دهد. هر گزینه یک `bool` اختیاری می‌پذیرد. [مثال تنظیم عضویت و تاپیک](client.md)

## دریافت دستی آپدیت و ارسال مخاطب/موقعیت

- `bot.get_updates(*, offset=None, limit=None, timeout=None)` ناهمگام است، فقط پارامتر کلیدی می‌پذیرد و با یک درخواست، فهرست `Update` برمی‌گرداند. offset ممکن است رویدادهای قبلی را تأیید کند؛ [راهنمای دریافت دستی](updates.md).
- `await bot.send_contact(chat_id, phone_number, first_name, *, last_name=None, reply_to_message_id=None, reply_markup=None)` مدل Message برمی‌گرداند.
- `await bot.send_location(chat_id, latitude, longitude, *, horizontal_accuracy=None, reply_to_message_id=None, reply_markup=None)` مدل Message برمی‌گرداند. [نمونه‌ها و نکات حریم خصوصی](client.md).

</div>

<div class="reading-panel" data-tab-title="ارسال پیام و فایل" markdown="1">

## ارسال مستقیم متن

| کمک‌تابع | کاربرد |
| --- | --- |
| `bt.split_text(text, *, max_chars, max_utf8_bytes=None, max_utf16_units=None)` | تقسیم متن ساده به tuple قطعات بدون حذف نویسه و با رعایت همهٔ سقف‌های داده‌شده (عدد صحیح مثبت). `max_chars` الزامی است؛ سقف بایت و واحد UTF-16 اختیاری‌اند. این‌ها حد سرویس نیستند و هیچ ارسال خودکاری وجود ندارد. |
| `bt.measure_text(text)` | شمارش محلی در مدل تغییرناپذیر `TextMetrics`: تعداد code point، بایت UTF-8 و واحد UTF-16، بدون نگه‌داری متن یا ارسال آن. متن ورودی باید رشتهٔ ساده و معتبر UTF-8، حداکثر ۶۵۵۳۶ code point و ۲۵۶ KiB باشد. متن خالی سه شمارندهٔ صفر دارد. |
| `TextMetrics.fits(*, max_codepoints=None, max_utf8_bytes=None, max_utf16_units=None)` | آیا همهٔ سقف‌های داده‌شده (شامل خود سقف) رعایت شده‌اند؟ دست‌کم یک سقف لازم است؛ هر سقف عدد صحیح نامنفی است، نه `bool`. این سقف‌ها را برنامه تعیین می‌کند؛ شمارش خوشهٔ نویسه‌ای، بررسی قالب پیام یا تأیید پذیرش در بله نیست. |

`await bot.send_text(chat_id, text, **params)` برای یک درخواست `sendMessage`، مدل `Message` می‌دهد؛ مقصد معتبر، متن غیرخالی و شناسه‌های صحیح یا `None` برای پاسخ و تاپیک را پیش از ارسال بررسی می‌کند. `await bot.send_message(chat_id, text, **params)` همان نام درخواست را با خروجی دیکشنری می‌فرستد؛ آن را با `bot.call("sendMessage", ...)` که خروجی عمومی `result` دارد یکی نگیرید.

داخل هندلر، `await message.answer(text)` پیام جداگانه می‌سازد و `await message.reply(text)` پیش‌فرض شناسهٔ همان پیام را اضافه می‌کند. هر دو تاپیک معتبر ورودی را پیش‌فرض به ارث می‌برند. اگر شناسهٔ تاپیکِ ورودی شکل نامعتبر داشته باشد یا برای حذف تاپیکِ موجود `message_thread_id=None` بدهید، پیش از ارسال خطا می‌گیرید؛ این خطا را با ارسال به گفت‌وگوی عمومی دور نزنید. گفتگوی پیام ورودی باید شناسهٔ عددی داشته باشد و متن ارسالی باید رشتهٔ غیرخالی با Unicode معتبر باشد؛ بررسی متن حتی پیش از فراخوانی کلاینت سفارشی انجام می‌شود. `answer()` و `reply()` نتیجهٔ برگشتی را فقط با شناسهٔ همان گفتگو می‌پذیرند؛ برای مقصد دیگری مثل `@username` از `bot.send_text()` استفاده کنید. در میان‌برهای متصل به پیام، دادن `chat_id` در گزینه‌ها مجاز نیست؛ حتی با کلاینت سفارشی پیش از درخواست رد می‌شود. اگر `reply()` قرار است به‌طور پیش‌فرض به همان پیام پاسخ دهد، شناسهٔ پیام مبدأ هم باید عدد صحیح باشد؛ تعیین صریح شناسهٔ پاسخ یا `None` برای بدون نقل پیام مانند قبل کار می‌کند. شناسه‌های صریح پاسخ و تاپیک در ارسال متن و رسانه، حتی با کلاینت سفارشی، پیش از فراخوانی باید از نوع عدد صحیح یا `None` باشند (تاپیک موجود را نمی‌توان حذف کرد). در `send_text()` و میان‌برهای تایپ‌دار متن، اگر تاپیک مشخصی خواسته‌اید، شناسهٔ تاپیکِ صریح و غیر null در پاسخ باید عدد صحیحِ برابر با شناسهٔ درخواستی باشد؛ در غیر این صورت `ResponseError` می‌گیرید. نبودن فیلد تاپیک یا مقدار null پذیرفته می‌شود، اما نه تأیید تاپیک است و نه تأیید دریافت از سوی کاربر. در نامزد توسعه، در میان‌برهای متصلِ ارسال متن و رسانه، مدل Message واقعیِ برگشتی (حتی زیرکلاس آن) نباید شناسهٔ صریح `message_id` یا `chat.id` در دادهٔ خامِ متفاوت یا غیرصحیح نسبت به مدل داشته باشد. این بررسی هنگام بازسازی زیرکلاس نیز حفظ می‌شود. نبودن شناسهٔ خام همچنان قابل قبول است، اما تأیید مستقل مقصد نیست؛ رسیدهای سفارشیِ غیر Message مشمول این بررسی هویت خام نیستند. پاسخ نوع‌دار `send_text()`، `forward_message()` و `send_invoice()` برای مقصد عدد یا رشتهٔ رقم‌های انگلیسی با منفی اختیاری بررسی می‌شود؛ مقصد نام‌دار قابل تطبیق عددی نیست. عدم انطباق بعد از درخواست `ResponseError` می‌دهد، نه تأیید «ارسال نشده». [نمونهٔ ارسال و ویرایش](client.md#send-text)

در میان‌برهای `message.delete()`، `pin()`، `unpin()`، `forward_to()` و `copy_to()` هم شناسهٔ عددیِ پیام و گفتگوی مبدأ از خود پیام گرفته می‌شود؛ اگر مدل را دستی با شناسهٔ رشته‌ای یا بولی ساخته باشید، پیش از فراخوانی کلاینت خطا می‌گیرید. مقصدی که صریحاً به `forward_to()` یا `copy_to()` می‌دهید مستقل است و هنوز می‌تواند شناسهٔ عددی یا نام کاربری معتبر باشد.

## ارسال رسانه‌های دیگر

`await bot.send_audio(chat_id, audio, ...)`، `await bot.send_voice(chat_id, voice, ...)`، `await bot.send_animation(chat_id, animation, ...)` و `await bot.send_sticker(chat_id, sticker)` همگی مدل Message برمی‌گردانند؛ فایل محلی با Path و شناسه با رشته. URL برای روش‌های مستند ارسال فایل کاربرد دارد، اما URL استیکر در مرجع اختصاصی بله تأیید نشده است. در ارسال تایپ‌دار عکس، ویدیو، سند، فایل صوتی، صدای ضبط‌شده، انیمیشن و استیکر، وقتی `chat_id` عدد صحیح است، شناسهٔ گفتگوی پیام برگشتی باید دقیقاً همان عدد باشد؛ در آلبوم، این شرط برای **همهٔ** پیام‌های نتیجه است. روش‌های تایپ‌دار مخاطب و مکان هم همین مقایسه را دارند. وقتی مقصد رشته‌ای مثل نام کانال است، این مقایسهٔ عددی انجام نمی‌شود. عدم انطباق بعد از درخواست `ResponseError` می‌دهد، نه تأیید اینکه چیزی ارسال نشده است یا مجوز ارسال مجدد. گزینه‌های هر متد و محدودیت‌های بله در [راهنمای رسانه](media.md) توضیح داده شده‌اند.

## استیکر، نظر و بخش‌های مشخص‌شدهٔ پیام

- `await bot.upload_sticker_file(user_id, sticker: Path)` مقدار خام result را برمی‌گرداند؛ فرمت و اندازه را طبق [راهنمای بستهٔ استیکر](media.md) بررسی کنید.
- `await bot.create_new_sticker_set(user_id, name, title, stickers)` و `await bot.add_sticker_to_set(user_id, name, sticker)` خروجی bool دارند. اجزای InputSticker باید ساختار خام تأییدشده باشند؛ مرجع بله فیلدهای داخلی را اعلام نکرده است.
- `await bot.ask_review(user_id, delay_seconds)` خروجی bool درخواست را برمی‌گرداند؛ دریافت نظر را تضمین نمی‌کند. درخواست کاربر باید صریح باشد. [راهنمای کلاینت](client.md).
- `MessageEntity(type, offset, length)` موقعیت برحسب واحد UTF-16 را نگه می‌دارد؛ `entity.extract(text)` متن اصلی آن بازه یا `None` می‌دهد. `message.entities` و `message.typed_caption_entities` مجموعهٔ مدل‌ها را می‌دهند؛ `message.caption_entities` خامِ قبلی حفظ شده است.
- `message.entity_texts(kind=None, *, caption=False)` قطعه‌های معتبر را به‌ترتیب ورود و در صورت تعیین `kind` فقط با تطبیق دقیق نوع می‌دهد. `message.entity_types(*, caption=False)` نوع‌های یکتای دارای قطعهٔ معتبر را به‌ترتیب نخستین رخداد می‌دهد. این دو ابزار محلی‌اند و از متن بدون متادیتا منشن یا هشتگ حدس نمی‌زنند. [مثال فارسی متن و کپشن](reading-message.md)

## پاسخ‌های رسانه‌ای از روی Message

| خانواده | مقصد و خروجی |
| --- | --- |
| `answer_photo`، `answer_video`، `answer_document`، `answer_audio`، `answer_voice`، `answer_animation` | `Message` در همان گفتگو و تاپیک پیش‌فرض، بدون ارجاع به پیام ورودی. |
| `reply_photo`، `reply_video`، `reply_document`، `reply_audio`، `reply_voice`، `reply_animation` | `Message` با همان مقصد پیش‌فرض و شناسهٔ پیام برای پاسخ. گزینه‌های هر خانواده را طبق نوع رسانه استفاده کنید؛ انیمیشن در این میان‌برها کپشن نمی‌گیرد. |
| `answer_contact` / `reply_contact` و `answer_location` / `reply_location` | `Message`، فقط روی پیام بدون تاپیک. |
| `answer_media_group` / `reply_media_group` | `list[Message]` با آلبوم عکس و ویدیو، فقط روی پیام بدون تاپیک. |
| `answer_sticker` | `Message` بدون ارجاع به پیام ورودی، فقط روی پیام بدون تاپیک؛ میان‌بر `reply_sticker` وجود ندارد. |

برای عکس، ویدیو و سند، میان‌بر `reply_*` گزینه‌های کلیدی متد مربوط را می‌پذیرد. اگر شناسهٔ تاپیک را صریح می‌دهید، نوع صحیح و مقصد مجاز را جداگانه بررسی کنید؛ `None` برای جا انداختن تاپیک موجود پذیرفته نمی‌شود. رسانه‌های بدون پشتیبانی تاپیک، به‌جای رفتن به گفت‌وگوی عمومی خطای محلی می‌دهند. [مثال انتخاب مقصد](media-routing-practice.md)

## مشاهدهٔ کیف پول

- `await bot.inquire_transaction(transaction_id: str) -> Transaction` یک درخواست فقط‌خواندنی انجام می‌دهد و مدل دارای id، status، user_id، amount به ریال و created_at خام برمی‌گرداند. وضعیت ناشناخته موفقیت نیست.
- `message.invoice`، `message.successful_payment` و `update.pre_checkout_query` مدل‌های اختیاری برای خواندن داده هستند؛ در دادهٔ ناقص None. پیش‌پرداخت و نتیجهٔ مینی‌اپ مدرک پرداخت نیست. هندلر مستقل `on_pre_checkout_query` اختیاری است؛ خودش هیچ تصمیم مالی یا پاسخی نمی‌فرستد. [فیلدها و محدودیت‌ها](client.md).

## آلبوم عکس و ویدیو

`AlbumPhoto(media: str | Path, caption=None)` و `AlbumVideo(media: str | Path, caption=None, width=None, height=None, duration=None, thumbnail=None)` مدل ورودی آلبوم هستند. برای فایل محلی `Path` و برای شناسه یا URL رشته بدهید. `await bot.send_media_group(chat_id, media, *, reply_to_message_id=None)` پس از یک درخواست موفق، فهرست مدل‌های `Message` را به ترتیب پاسخ می‌دهد.

قبل از باز کردن اولین فایل، همهٔ آیتم‌ها، زیرنویس تا ۱۰۲۴ نویسه، ابعاد یا مدت صحیح نامنفی و مسیر فایل عادی بررسی می‌شوند. بندانگشتی فقط برای ویدیوی محلی و با `Path` محلی پذیرفته می‌شود؛ کتابخانه محتوای فایل را برای JPEG یا حجم و ابعاد آن بررسی نمی‌کند. اگر بندانگشتی مورد دوم پیدا نشود، درخواست آلبوم فرستاده نمی‌شود؛ باز نشدن یک فایل در مرحلهٔ بعدی هم باعث بسته‌شدن فایل‌های بازشدهٔ قبلی می‌شود. `attach://...` را دستی نفرستید و مسیر را فقط از منبع مورداعتماد انتخاب کنید. پذیرفته شدن بررسی محلی، پذیرش در بله یا رسیدن رسانه را تضمین نمی‌کند. [مثال و محدودیت‌های آلبوم](media.md)

</div>

<div class="reading-panel" data-tab-title="مدل‌ها و گفتگو" markdown="1">

## مدل‌ها

| مدل | فیلدها و رفتار |
| --- | --- |
| `Chat` | `id`، `type`، `title`، `username`، `first_name` و `last_name` |
| `BotCommand` | نام فرمان در `command` و توضیح آن در `description`. [ثبت و خواندن منوی فرمان‌ها](client.md) |
| `ChatFullInfo` | خروجی `bot.get_chat()`، شامل فیلدهای `Chat` و `photo`، `bio`، `description`، `invite_link`، `linked_chat_id` و `raw` |
| `ChatPhoto` | `small_file_id` و `big_file_id` فقط برای دانلود و تا زمان تغییر عکس گفتگو قابل استفاده‌اند؛ `small_file_unique_id` و `big_file_unique_id` برای شناسایی هستند، نه دانلود یا ارسال مجدد. [مرجع بله](https://docs.bale.ai/#chatphoto) |
| `ForumTopic` | خروجی `bot.create_forum_topic(chat_id, name)`، شامل `message_thread_id: int` و `name: str`. [مثال ساخت تاپیک](client.md) |
| `ForumTopicCreated` | رویداد ساخت تاپیک از `message.forum_topic_created`، با دادهٔ خام در `raw`. [مثال خوش‌آمدگویی](client.md) |
| `ChatMember` | نقش فعلی، مدل `User` و مجوزهای عضو. از `bot.get_chat_member()` یا در فهرست `bot.get_chat_administrators()` در دسترس است |
| `ChatPermissionReport` | گزارش محلی `granted`، `denied`، `unknown` و `all_granted` از `member.check_permissions(*names)`. |
| `User` | مدل کاربر. از `message.sender`، `callback.sender` و پیام‌های سرویس [ورود و خروج عضو](filters.md#membership-events) در دسترس است |
| `PhotoSize` | `file_id`، `file_unique_id`، `width`، `height` و `file_size` اختیاری. از طریق `message.photo` در دسترس است |
| `Video` | شناسه‌ها، ابعاد، مدت و اطلاعات اختیاری فایل. از طریق `message.video` در دسترس است |
| `Audio` | شناسه‌های فایل، مدت، عنوان، نام، MIME و حجم اختیاری؛ از `message.audio` |
| `Voice` | `file_id` و `file_unique_id`؛ از `message.voice` |
| `Animation` | شناسه‌ها، ابعاد، مدت، بندانگشتی و اطلاعات اختیاری فایل؛ از `message.animation` |
| `Sticker` | شناسه‌ها، نوع، ابعاد و حجم اختیاری؛ از `message.sticker` |
| `Document` | شناسه‌ها و نام، MIME و حجم اختیاری فایل. از طریق `message.document` در دسترس است |
| `File` | خروجی `await bot.get_file(file_id)`، شامل `file_id`، `file_unique_id`، حجم، مسیر و پاسخ خام |
| `Message` | `update_id: int \| None` (شناسهٔ رویداد ورودی، نه پیام)، `message_id`، `chat: Chat`، `text: str \| None`، `command_args: str`، `reply_to_message: Message \| None` و `raw`. متد `reply(text, **params)` ناهمگام است و مدل پیام ارسال‌شده را می‌دهد |
| `MessageHandle(bot, *, chat_id, message_id, thread_id=None)` | آدرس محلی ثابت پیام ذخیره‌شده، بدون شبکه؛ نه تأیید مالکیت یا وجود. |
| `MessageHandle.from_message(message)` | گرفتن شناسه‌های گزارش‌شدهٔ Message نوع‌دار و همان Bot بدون شبکه. |
| `MessageHandle.to_dict()` | نشانی مستقل نسخهٔ ۱ برای بله و نسخهٔ ۲ با platform برای تلگرام، بدون Bot یا محتوای پیام. |
| `MessageHandle.from_dict(bot, payload)` | بازسازی نشانی ثابت با Bot هم‌بستر صریح، بدون شبکه؛ حساب همان ربات مسئولیت برنامه‌نویس است، نه تأیید مالکیت. |
| `Message.inline_keyboard` | منوی اینلاین گزارش‌شده، تازه و مستقل؛ نوع پشتیبانی‌نشده یا خراب None. |
| `MessageHandle.edit_text(text, **params)` | ویرایش واقعی متن در مقصد ثابت؛ markup غایب ارسال نمی‌شود. |
| `MessageHandle.edit_caption(caption, **params)` | ویرایش کپشن در آدرس ثابت؛ هیچ کش محلی ندارد. |
| `MessageHandle.edit_reply_markup(reply_markup)` | جایگزینی منو یا پاک‌کردن صریح با None؛ نه کش پیام. |
| `MessageHandle.delete()` | درخواست حذف پیام در آدرس ذخیره‌شده، با مجوز برنامه و بله. |
| `MessageHandle.pin()` | درخواست سنجاق پیام معین، با مجوز. |
| `MessageHandle.unpin()` | درخواست برداشتن سنجاق همان پیام، با مجوز. |
| `MessageHandle.forward_to(chat_id)` | فوروارد صریح پیام ذخیره‌شده به مقصد انتخابی؛ Message. |
| `MessageHandle.copy_to(chat_id)` | کپی صریح پیام ذخیره‌شده به مقصد انتخابی؛ شناسهٔ عددی پیام. |
| `MessageHandle.reply_text(text, *, reply_markup=None)` | پاسخ متنی به آدرس ثابت پیام ذخیره‌شده؛ Message، با مقصد و تاپیک همان handle. |
| `MessageHandle.reply_media(kind, media, *, caption=None, reply_markup=None)` | پاسخ بومی عکس، ویدیو یا سند به آدرس ذخیره‌شده؛ Message. |
| `MessageHandle.reply_media_group(media)` | پاسخ آلبومی photo/video به پیام ذخیره‌شده؛ list[Message]، فقط بدون تاپیک تعیین‌شده. |
| `Message.reply_sender_id` | شناسهٔ کاربری گزارش‌شدهٔ پیامِ متصل در همان گفتگوی عددی یا None؛ نه احراز هویت. |
| `Message.reply_sender_chat_id` | شناسهٔ گفتگوی فرستندهٔ پیامِ متصل در همان گفتگو یا None؛ نه مقصد یا مبدأ فوروارد. |
| `Message.date` | زمان گزارش‌شدهٔ ارسال به ثانیهٔ یونیکس، `int` یا `None`؛ نه ساعت واقعی یا زمان فوروارد. [راهنما](reading-message.md) |
| `Message.edit_date` | زمان گزارش‌شدهٔ آخرین ویرایش به ثانیهٔ یونیکس، `int` یا `None`؛ از زمان ارسال حدس زده نمی‌شود. |
| `Message.media_group_id` | شناسهٔ رشته‌ای معتبر گروه رسانه یا `None`؛ فقط فرادادهٔ گزارش‌شده، بدون ادعای تکمیل آلبوم. [راهنما](filters.md#origin-and-attachment-filters) |
| `MediaGroupBuffer(*, max_groups=128, max_items_per_group=16, max_utf8_bytes=8388608)` | بافر محلی محدود برای شناسهٔ فایل عکس/ویدیوی منتخب؛ یک حساب/دامنه با کنترل برنامه. |
| `MediaGroupBuffer.collect(message, *, attachment)` | added/duplicate با انتخاب گزارش‌شده؛ تکرار معتبر نخستین انتخاب را حفظ می‌کند، ظرفیت پر خطا. |
| `MediaGroupBuffer.peek(*, chat_id, media_group_id)` | نمای تاپل آیتم‌های فعلی به ترتیب پذیرش، بدون حذف. |
| `MediaGroupBuffer.prepare_download_batch(bot, *, chat_id, media_group_id, targets, max_total_size)` | FileDownloadBatch از ۱ تا ۳۲ آیتم فعلی و نگاشت دقیق مقصد/سقف؛ بدون دانلود یا تخلیه بافر. |
| `MediaGroupBuffer.prepare_selected_download_batch(bot, *, chat_id, media_group_id, targets, max_total_size)` | برنامهٔ دانلود ۱ تا ۳۲ آیتم منتخب موجود، با بافر دست‌نخورده. |
| `MediaGroupBuffer.take(*, chat_id, media_group_id)` | تاپل MediaGroupItem به ترتیب پذیرش محلی و حذف همان گروه؛ نه پایان آلبوم. |
| `MediaGroupBuffer.take_items(*message_ids, chat_id, media_group_id)` | برداشتن زیرمجموعهٔ صریح موجود به ترتیب پذیرش؛ اگر یکی غایب باشد هیچ برداشت. |
| `MediaGroupBuffer.clear(*, chat_id, media_group_id)` | حذف صریح گروه، شمار آیتم‌ها. |
| `Message.caption_command_args` | رشتهٔ ادامهٔ فرمانِ دارای نحو معتبر در کپشن، با فاصله‌های دو سر حذف‌شده؛ برای بررسی مقصد یا اعتبار آرگومان کافی نیست. [راهنما](filters.md#caption-filter) |
| `Message.command_target` | tuple نام دقیق فرمان و نام مقصد اختیاری یا None؛ فقط نحو متن، نه انتخاب هندلر یا بررسی آرگومان. |
| `Message.caption_command_target` | همان نمای نام/مقصد فقط از کپشن، بدون جایگزینی متن یا تأیید هویت. |
| `Message.caption_command_tokens()` | CommandTokens همان قواعد فرمان متنی برای آرگومان‌های نقل‌قول‌دارِ کپشن؛ بدون جایگزینی متن، اجرا یا بررسی مقصد. [راهنما](filters.md#caption-filter) |
| `Message.caption_command_int_arg(*, minimum=None, maximum=None)` | خواندن تنها عدد صحیح فرمان کپشن، شامل ارقام فارسی؛ عدد معتبر در بازه یا None، بدون تأیید مقصد یا جایگزینی متن عادی. [راهنما](filters.md#caption-filter) |
| `Message.media_file_id(kind=None)` | شناسهٔ رشته‌ای نوع رسانهٔ انتخابی یا None؛ بدون تعیین نوع فقط یک نوع خوانا، عکس best_photo؛ نه دانلود یا تضمین دسترسی. |
| `TextSendBatch.from_text(bot, *, chat_id, text, max_chars, max_utf8_bytes=None, max_utf16_units=None, thread_id=None, reply_to_message_id=None)` | تقسیم صریح و بدون از دست دادن نویسه‌ها، سپس برنامهٔ ارسال چندبخشی؛ رد کل طرح اگر بخش نامعتبر باشد، بدون ارسال. |
| `TextSendBatch(bot, *, chat_id, texts, thread_id=None, reply_to_message_id=None)` | برنامهٔ محلی یک تلاش ترتیبی برای ۱ تا ۶۴ متن آماده؛ ساخت بدون ارسال. |
| `TextSendBatch.send()` | await، تاپل رسیدهای موفق محلی؛ اولین خطا، لغو یا شناسهٔ تکراری پاسخ ادامه را متوقف و منتقل می‌کند. |
| `TextSendBatch.phase` | وضعیت idle/sending/complete/uncertain، نه تحویل پیام. |
| `TextSendBatch.attempted_count` | تعداد فراخوانی‌های آغازشده، نه تعداد تحویل. |
| `TextSendBatch.receipts` | رسیدهای معتبر قبلی حتی بعد از خطا، با index و شناسه؛ نه اثبات دریافت. |
| `CallbackAcknowledgement(callback)` | ردیاب صریح یک تلاش محلی برای پاسخ به همان کلیک. |
| `CallbackAcknowledgement.answer(text=None, *, show_alert=False)` | پس از اعتبارسنجی یک تلاش؛ bool یا خطا/لغو؛ نه تضمین نمایش اعلان. |
| `CallbackAcknowledgement.phase` | مشاهدهٔ وضعیت تلاش مشترک محلی. |
| `FileDownloadBatch(bot, files, *, max_total_size)` | برنامهٔ محلی ۱–۳۲ فایل، مسیرهای صریح و سقف‌های رزرو؛ یک تلاش ترتیبی، نه تراکنش اتمیک. |
| `FileDownloadBatch.save()` | await و تاپل FileDownloadReceipt برای بازگشت‌های موفق؛ خطا یا لغو ادامه را متوقف می‌کند، نه بازگردانی. |
| `FileDownloadBatch.phase` / `attempted_count` / `receipts` | وضعیت و رسیدهای موفق محلی حتی در خطا؛ سقف رزرو شده اندازهٔ واقعی فایل نیست. |
| `FilterSpec.media_types(*kinds, exact=False)` | شرط ذخیره‌شدنی مجموعهٔ نوع‌های رسانهٔ بومی، قابل کامپایل، نه دسترسی یا محتوای فایل. |
| `FilterSpec.command_for(username, *, include_unaddressed=True)` | قانون ذخیره‌شدنی مقصد فرمان متنی؛ قابل کامپایل، نه ثبت یا اجرا. |
| `Message.media_file_size(kind=None)` | حجم گزارش‌شدهٔ بایت نامنفی یا None برای نوع منتخب؛ Voice اندازه ندارد؛ نه حجم واقعی انتقال. |
| `Message.media_unique_id(kind=None)` | شناسهٔ یکتای گزارش‌شدهٔ نوع رسانهٔ بومی یا None؛ بدون نوع فقط یک نوع خوانا، عکس best_photo؛ نه file_id قابل استفاده برای ارسال و نه هش محتوا. |
| `Message.inspect_media()` | تاپل MediaAttachmentInfo شامل نوع، شناسه‌های گزارش‌شده و اندازهٔ اختیاری؛ بدون دانلود. |
| `Message.prepare_media_downloads(targets, *, max_total_size)` | FileDownloadBatch برای نوع‌های موجود و مقصد/سقف صریح انتخاب‌شده؛ ساخت بدون دانلود. |
| `MessageRevisionTracker(*, max_messages=1024)` | ثبت مبنای محلی پذیرفته‌شده با ظرفیت محدود، بدون متن خام. |
| `MessageRevisionTracker.remember(message)` | پذیرش صریح یا جایگزینی مبنای محلی. |
| `MessageRevisionTracker.observe(message)` | مقایسه و ثبت صریح مبنای پذیرفته‌شده در یک snapshot محلی؛ اولین unknown، نه اثبات تازگی. |
| `MessageRevisionTracker.compare(message)` | MessageRevisionObservation با status و changed_fields؛ بدون تغییر مبنا یا تضمین تازگی. |
| `MessageRevisionTracker.forget(chat_id=..., message_id=...)` | حذف مبنا؛ bool. |
| `MessageRevisionTracker.clear()` | حذف همهٔ مبناها؛ شمار حذف‌شده. |
| `CommandOptions(fields, *, required=())` | تعریف ۱ تا ۳۲ گزینهٔ نام‌دار با FormField و تاپل اجباری اختیاری؛ بدون اجرا. |
| `CommandOptions.parse(tokens)` | CommandOptionsResult با ok/reason/values/positionals؛ شکست بدون خروجی جزئی. |
| `CommandOptionsResult.option` | نام گزینهٔ پیکربندی‌شدهٔ مشکل‌دار در خطای مربوط یا None؛ نام ناشناخته بازتاب نمی‌شود. |
| `CommandOptionsResult.field_reason` | علت قاعدهٔ FormField در مقدار نامعتبر یا None؛ بدون مقدار ورودی. |
| `Message.command_tokens()` | `CommandTokens` شامل `ok`، `tokens: tuple[str, ...] \| None` و `reason`؛ جدا کردن آرگومان‌های نقل‌قول‌دار، بدون اجرای کد یا بررسی مجوز. [راهنما](routing.md) |
| `Message.command_int_arg(*, minimum=None, maximum=None)` | خواندن عددِ تنها بعد از فرمان، شامل ارقام فارسی؛ عدد معتبر در بازه یا `None`. [راهنما](routing.md) |
| `CallbackQuery` | `update_id: int \| None` (شناسهٔ رویداد ورودی)، `id`، `data: str \| None` و `raw`. متد ناهمگام `answer(text=None, *, show_alert=False)` نتیجهٔ بولی را برمی‌گرداند. [حالت‌های پاسخ](callbacks.md) |
| `CallbackQuery.message_thread_id` | شناسهٔ صحیح تاپیک پیام متصل یا None؛ نه شناسهٔ کلیک‌کننده. |
| `CallbackQuery.delete_attached_message()` | await bool؛ درخواست حذف پیام متصل، نه پاسخ به کلیک. |
| `CallbackQuery.pin_attached_message()` | await bool؛ درخواست سنجاق همان پیام. |
| `CallbackQuery.unpin_attached_message()` | await bool؛ درخواست برداشتن سنجاق همان پیام. |
| `CallbackQuery.is_for_message(message_id, *, chat_id, thread_id=None)` | bool تطبیق دقیق آدرس پیام متصل؛ شرط تاپیک اختیاری، None بدون محدودیت تاپیک؛ نه مجوز یا استعلام. |
| `Contact` | مدل کارت مخاطب؛ `phone_number`، `first_name`، `last_name` و `user_id` اختیاری از طریق `message.contact`؛ در نامزد محلی، `contact.full_name` برای نمایش نام‌های موجود یا `None` (نه اثبات هویت فرستنده). |
| `Location` | `latitude` و `longitude`؛ از طریق `message.location` |
| `WebAppData` | `data: str` دادهٔ خام و غیرقابل‌اعتماد مینی‌اپ؛ از طریق `message.web_app_data` |
| `WebAppData.parse_json()` | WebAppJSONResult از پردازش صریح شیء JSON محدود؛ payload تازه یا None، دلیل شکست خنثی؛ نه schema، احراز هویت یا اجرا. |
| `Update` | `update_id`، شاخه‌های پیام تازه، ویرایش، callback و پیش‌پرداخت، و `raw`. ویژگی `kind` فقط شکل شاخهٔ محلی را دسته‌بندی می‌کند. |

در نامزد توسعهٔ 0.2.8.18، `message.text_or_caption` متن موجود را در اولویت می‌گذارد وگرنه کپشن را می‌دهد. در 0.2.8.22، `message.sender_id` و `message.sender_chat_id` شناسهٔ صحیح فرستندهٔ فعلی یا `None` را بدون درخواست شبکه می‌دهند. فرستندهٔ کانالی با فرستندهٔ کاربر جایگزین نمی‌شود؛ مقصد پیام و اطلاعات فوروارد هم با شناسهٔ فرستنده اشتباه گرفته نمی‌شوند. این ویژگی‌ها به‌تنهایی مجوز کاربر را تعیین نمی‌کنند.

ویژگی محلی `message.media_types` تاپل نام رسانه‌های شناخته‌شده را می‌دهد، نه شناسهٔ فایل: به‌ترتیب `photo`، `video`، `document`، `audio`، `voice`، `animation` و `sticker`. چند اندازهٔ عکس یک نوع است. فایل با شناسهٔ غایب، سفید یا ناسازگار، یا جای‌نگهدار آپلود، به‌عنوان رسانهٔ قابل دانلود شمرده نمی‌شود؛ دادهٔ اصلی هنوز در `raw` است. این بررسی بدون شبکه و دیسک است و در دسترس بودن فایل را تضمین نمی‌کند. با چند نوع رسانه، `download_media` حدس نمی‌زند؛ نوع موردنظر را صریح انتخاب کنید. [راهنمای رسانه](media.md)

`message.media_file_id(kind=None)` شناسهٔ گزارش‌شدهٔ رسانهٔ معتبرِ محلی یا None را می‌دهد؛ بدون kind فقط با دقیقاً یک نوع، با kind نوع مشخص. عکس از بهترین اندازه انتخاب می‌شود. بدون دانلود یا تضمین دسترسی/مجوز.

در پیام سرویس گروه، `Message.new_chat_members` نوع `tuple[User, ...]` و `Message.left_chat_member` نوع `User | None` دارد. این‌ها عضوهای رویداد را نشان می‌دهند، نه فرستندهٔ پیام یا نقش فعلی عضو. [فیلترها و نمونه](filters.md#membership-events).

`Message.from_dict(bot, data)`، `CallbackQuery.from_dict(bot, data)` و `Update.from_dict(bot, data)` دادهٔ خام بله را به مدل تبدیل می‌کنند. Bot به مدل متصل است تا `reply()` و `answer()` بتوانند درخواست بفرستند. مدل‌های یک Update آماده باید به همان Bot تعلق داشته باشند؛ Router در صورت اختلاف پیش از اجرای هندلر خطای ValueError می‌دهد. ساخت مدل به معنی اعتبار رویداد برای dispatch نیست: خواندن `Message` می‌تواند مقدار غیررشته‌ای متن را `None` کند، اما یک آپدیت خام با `text` غیررشته‌ای (به‌جز `null`) پذیرفته نمی‌شود. در مسیر تایپ‌دار هم شکل نامعتبر شاخهٔ فعال یا دادهٔ خامِ ناسازگار پیش از هندلر رد می‌شود. شناسهٔ رویداد از Update.from_dict به مدل پیام تازه، پیام ویرایش‌شده یا callback ورودی منتقل می‌شود؛ مدل مستقل یا پیام ارسال‌شده به‌صورت پیش‌فرض update_id=None دارد. [راهنمای App](app.md).

```python
event = bt.Update.from_dict(bot, payload)
print(event.kind)  # فقط دستهٔ رویداد؛ نه دادهٔ دکمه
```

### نوع رویداد و مرز نمایش مدل

`update.kind` یکی از `message`، `edited_message`، `callback_query`، `pre_checkout_query`، `unknown` و `invalid` است. رویدادِ بدون شاخهٔ شناخته‌شده می‌تواند `unknown` باشد؛ شناسه یا شکل ناسازگار، یا چند شاخهٔ شناخته‌شدهٔ هم‌زمان، `invalid` است. این بررسی، مسیر را اجرا نمی‌کند، مالکیت پیام یا اعتبار وب‌هوک را نمی‌سنجد و تأیید پرداخت نیست. برای شمارش دسته‌ها، `kind` را ثبت کنید، نه دادهٔ کامل رویداد.

`update.context()` → UpdateContext یا None؛ نوع شناخته‌شده، مختصات گزارش‌شده و فرستندهٔ فعلی، بدون شبکه یا احراز هویت.

در نمایش پیش‌فرض `repr()`، مدل‌هایی مثل `Chat`، `ChatFullInfo`، `ChatPhoto`، `File` و `Message` بعضی جزئیات حساس مانند نام و شناسهٔ گفتگو، شناسه و مسیر فایل، متن و دادهٔ خام پیام را نشان نمی‌دهند. این **حذف از نمایش** است، نه حذف فیلد یا ناشناس‌سازی: خواندن مستقیم ویژگی‌هایی مثل `message.text`، `file.file_path` و `raw`، یا تبدیل مدل به دیکشنری، دوباره می‌تواند همان داده را بیرون بدهد. بعضی داده‌ها مثل `message_id` همچنان در نمایش می‌آیند؛ مدل کامل را به‌عنوان گزارش بی‌خطر نفرستید. [لاگ امن و گزارش محدود](client.md#safe-logging)

## وضعیت موقت گفتگو

`await bot.send_chat_action(chat_id, action)` یک `ChatAction` مثل `"typing"` می‌گیرد و نتیجهٔ بولی برمی‌گرداند. برای پیامِ خارج از تاپیک، `await message.send_chat_action(action)` مقصد را از همان پیام می‌گیرد؛ `await message.typing()` میان‌برِ عمل `"typing"` است. این دو میان‌بر روی پیام تاپیک‌دار پیش از درخواست خطا می‌دهند. [مثال نمایش وضعیت پیش از گزارش](client.md#typing-before-report)

## تاپیک‌های گفتگوی خصوصی

`message.message_thread_id` شناسهٔ تاپیک پیام دریافتی را به‌صورت `int | None` می‌دهد. [مثال خواندن شناسهٔ تاپیک](client.md)

`await bot.edit_forum_topic(chat_id, message_thread_id, name)` نام تاپیک را عوض می‌کند و نتیجهٔ بولی برمی‌گرداند. [مثال تغییر نام تاپیک](client.md)

`await bot.delete_forum_topic(chat_id, message_thread_id)` تاپیک را حذف می‌کند و نتیجهٔ بولی برمی‌گرداند. [مثال حذف تاپیک آزمایشی](client.md)

## فیلدهای User

| فیلد | کاربرد |
| --- | --- |
| `id` | شناسهٔ عددی و یکتای کاربر یا بازو |
| `first_name` و `last_name` | نام و نام خانوادگی |
| `username` | نام کاربری |
| `is_bot` | اگر فرستنده بازو باشد، `True` است |
| `language_code` | کد زبان کاربر، در صورت وجود |
| `has_main_web_app` | وضعیت داشتن مینی‌اپ اصلی بازو |
| `has_topics_enabled` | وضعیت تاپیک در گفتگوهای خصوصی بازو |
| `allows_users_to_create_topics` | اجازهٔ ایجاد و حذف تاپیک توسط کاربر |
| `can_join_groups` | امکان اضافه شدن بازو به گروه |
| `raw` | دیکشنری اصلی کاربر، شامل فیلدهای اضافه‌ای که بله فرستاده |

جز `id`، فیلدی که در داده نباشد `None` می‌گیرد. چهار فیلد مربوط به تنظیمات بازو از پاسخ `getMe` می‌آیند. برای مدل‌کردن آن پاسخ می‌توانید از `bt.User.from_dict(await bot.get_me())` استفاده کنید. [ساختار User در بله](https://docs.bale.ai/#user)

## انتخاب متن زبان

| عضو | قرارداد |
| --- | --- |
| `LocaleCatalog(translations, *, default)` | متن‌های تعریف‌شدهٔ برنامه؛ زبان پیش‌فرض باید همهٔ کلیدها را داشته باشد. |
| `LocaleCatalog.text(key, *, language_code=None)` | انتخاب متن دقیق، سپس زبان اصلی و بعد پیش‌فرض؛ بدون ترجمه، حدس هویت یا درخواست. [راهنما](routing.md) |
| `LocaleCatalog.coverage(*, language_code=None)` | LocaleCoverage؛ تعداد کلیدهای exact، primary، default و total، بدون متن یا استعلام. |
| `MessageRateGate(*, max_events, window_seconds, max_keys=512)` | محدودکنندهٔ محلی پذیرش بر پایهٔ جفت کاربر فعلی/گفتگو؛ سیاست مسیر و حساب با برنامه. |
| `MessageRateGate.admit_callback(callback)` | MessageRateDecision در همان سهمیهٔ محلی کاربرِ کلیک و گفتگوی متصل، مشترک با admit؛ نه احراز یا پاسخ. |
| `MessageRateGate.admit(message)` | MessageRateDecision با status و retry_after_seconds فقط در limited؛ تنها permitted سهمیه مصرف می‌کند. |
| `MessageRateGate.admit_update(update)` | سهمیهٔ همان فرستنده/گفتگو در پیام، ویرایش و callback بومی؛ سایر رویدادها بدون مصرف. |
| `MessageRateGate.inspect(*, chat_id, user_id)` | پیش‌نمایش سهمیهٔ محلی بدون مصرف یا حذف رخداد؛ نتیجهٔ بعدی رزرو نشده است. |
| `MessageRateGate.prune()` / `MessageRateGate.forget(chat_id=..., user_id=...)` | حذف کلیدهای منقضی و شمار حذف؛ پاک‌کردن صریح یک سهمیه با bool نتیجه. |

## فیلدهای ChatMember

| فیلد | کاربرد |
| --- | --- |
| `status` | نقش گزارش‌شده توسط بله، مثل `creator`، `administrator`، `member` یا `restricted` |
| `user` | مدل `User` عضو |
| `can_pin_messages`، `can_delete_messages` | دسترسی سنجاق و حذف پیام |
| `can_manage_video_chats`، `can_restrict_members`، `can_promote_members` | مدیریت تماس، محدودکردن اعضا و ارتقای نقش |
| `can_change_info`، `can_invite_users` | تغییر اطلاعات گفتگو و دعوت اعضا |
| `can_post_stories`، `can_post_messages`، `can_edit_messages` | مجوزهای انتشار ماجرا، ارسال و ویرایش پیام |
| `is_member`، `can_send_messages`، `can_send_audios`، `can_send_documents`، `can_send_photos`، `can_send_videos` | وضعیت و دسترسی‌های ارسال عضو محدودشده |
| `raw` | پاسخ خام بله |

مجوزی که بله نفرستاده باشد `None` است. مالک گروه با نقش `creator` شناخته می‌شود و ممکن است پرچم‌های جداگانهٔ مجوز را نداشته باشد. [مثال بررسی نقش و مجوز سنجاق](routing.md) · [ساختار ChatMember در بله](https://docs.bale.ai/#chatmember)

`await bot.get_chat_members_count(chat_id)` تعداد اعضای گفتگو را به‌صورت `int` برمی‌گرداند. [مثال فرمان /stats](client.md)

## مدیریت گفتگو، عضویت و دعوت

| متد | خروجی |
| --- | --- |
| `set_chat_title(chat_id, title)`، `set_chat_description(chat_id, description)`، `delete_chat_photo(chat_id)` | مقدار خام result؛ شکل خروجی در مرجع بله مشخص نشده است. متن Unicode نامعتبر پیش از درخواست رد می‌شود، بدون نمایش مقدار ورودی در خطا. |
| `unpin_all_chat_messages(chat_id)` | bool؛ پیام‌ها حذف نمی‌شوند. |
| `ban_chat_member(chat_id, user_id)` | bool |
| `unban_chat_member(chat_id, user_id, *, only_if_banned=True)` | bool؛ پیش‌فرض از حذف عضو مسدودنشده جلوگیری می‌کند. |
| `promote_chat_member` | bool؛ پرچم‌ها کلیدی و از پیش تعریف‌شده‌اند. [امضای دقیق](bot-api.md) |
| `create_chat_invite_link(chat_id)`، `revoke_chat_invite_link(chat_id, invite_link)`، `export_chat_invite_link(chat_id)` | مقدار خام result؛ ساختار پاسخ مشخص نیست؛ لینک خصوصی را چاپ نکنید. |
| `leave_chat(chat_id)` | bool؛ بازو از گروه یا کانال خارج می‌شود. |

در این جدول همهٔ متدها async هستند و به Bot تعلق دارند. عملیات فقط با فراخوانی صریح انجام می‌شود؛ مجوزها، نتایج احتمالی و هشدار تغییر لینک را در [راهنمای کلاینت](client.md) بخوانید.

</div>

<div class="reading-panel" data-tab-title="ذخیره و مسیریابی" markdown="1">

## ذخیرهٔ وضعیت گفتگو

| نوع و متد | کاربرد |
| --- | --- |
| `FormField.integer(*, minimum, maximum, trim=False)` | قانون عدد با کران بسته، شامل ارقام فارسی. |
| `FormField.text(*, min_length=1, max_length=4096, trim=False)` | قانون متن با طول محدود. |
| `FormField.choice(choices, *, trim=False, persian_letters=False)` | انتخاب دقیق رشته به‌صورت پیش‌فرض. با `persian_letters=True` فقط `ي` با `ی` و `ك` با `ک` معادل می‌شوند؛ نتیجه همان گزینهٔ تعریف‌شده است. گزینه‌های مبهم که با این قاعده یکسان می‌شوند، رد می‌شوند. |
| `FormField.iso_date(*, minimum=None, maximum=None, trim=False)` | تاریخ میلادی معتبر با قالب `YYYY-MM-DD` و خط تیرهٔ ASCII؛ ارقام ده‌دهی Unicode (از جمله فارسی) مجازند و خروجی رشتهٔ استاندارد ASCII است. حداقل و حداکثر اختیاری و شامل خود تاریخ‌اند؛ `trim` فقط روی ورودی اعمال می‌شود. سال ۰۰۰۱ تا ۹۹۹۹، بدون تبدیل تقویم. |
| `FormField.fixed_decimal(*, scale, minimum, maximum, trim=False)` | عدد اعشاری با دقت ثابت ۱ تا ۶ رقم اعشار، کران‌های رشته‌ای اجباری و شامل خود کران؛ ارقام ده‌دهی Unicode و علامت ASCII اختیاری و نقطهٔ ASCII. خروجی رشتهٔ ASCII دقیق با تعداد اعشار تعیین‌شده، بدون گرد کردن یا float. |
| `FormField.parse(value)` | نتیجهٔ محلی `FormResult` با `ok`، `value` و `reason`؛ بدون ثبت یا پاسخ خودکار. [راهنما](state-data.md) |
| `FormSchema(fields)` | تعریف ۱ تا ۳۲ فیلد اجباری با قانون‌های FormField. |
| `FormSchema.validate(values)` | نتیجهٔ `FormSchemaResult`؛ `values` تنها در صورت اعتبار کل فرم، مستقل و آمادهٔ بررسی برای ذخیره. [راهنما](state-data.md) |
| `FormSchema.validate_partial(values)` | اعتبارسنجی تنها فیلدهای داده‌شده با همان قوانین و محدودیت‌ها؛ غایب‌ها نادیده گرفته می‌شوند، نامعتبر یا ناشناخته شکست است. ok در این حالت اثبات کامل بودن فرم نیست؛ values فقط تغییرهای معتبر است. |
| `FormDraft(schema, *, values=None)` | پیش‌نویس محلی مرحله‌ای با پیشوند معتبر، next_key، complete و values تازه. |
| `FormDraft.submit(value)` | FormDraftStep؛ در موفقیت پیش‌نویس مستقل تازه، در خطا None و دلیل؛ بدون ذخیره. |
| `FormDraft.submit_reply(message, *, bot, chat_id, prompt_id, user_id, thread_id=None)` | FormDraftReplyStep؛ تطبیق گزارش‌شدهٔ پرسش و فرستنده، اعتبارسنجی فیلد بعدی، پیش‌نویس تازه فقط در موفقیت. |
| `FormDraft.rewind(key)` | پیش‌نویس تازه تا قبل از پاسخ قبلاً ثبت‌شده؛ حذف همان پاسخ و پاسخ‌های بعدی در مدل جدید، نه ذخیره‌ساز. |
| `FormSchemaResult.is_partial` | آیا نتیجه فقط برای اعتبارسنجی بخشی از فرم تولید شده است؟ True یعنی کامل بودن بررسی نشده است. |
| `FormSchemaResult.issues` | tuple تغییرناپذیر `FormIssue` برای تمام مشکل‌ها؛ فیلدهای شناخته‌شده به ترتیب تعریف و سپس کلیدهای ناشناخته به ترتیب ورودی. `key`، `kind` (`missing`، `invalid`، `unknown`) و `reason` (فقط برای ورودی نامعتبر مقدار دارد). نتیجهٔ معتبر tuple خالی دارد. [راهنما](state-data.md) |
| `bt.validate_date_range(start, end, *, minimum_days=0, maximum_days=None)` | `DateRangeResult` محلی با `ok`، `reason` و تاریخ‌های ASCII و روزهای سپری‌شده فقط در موفقیت. کران‌های روز شامل خود مقدارند؛ تاریخ یکسان ۰ روز است. بدون تبدیل تقویم، ساعت یا ذخیرهٔ خودکار. [راهنما](state-data.md) |
| `ConversationState` | نمای مستقل دارای `state` (مرحله) و `data` (دیکشنری JSON). |
| `StateStore` | قرارداد async متدهای get، set و clear روی جفت شناسهٔ گفتگو و کاربر. |
| `SQLiteStateStore.peek(chat_id, user_id)` | در نامزد توسعهٔ 0.3.4.1: خواندن وضعیت قبلی بدون ایجاد فایل یا جدول؛ غیاب به صورت `None`. |
| `MemoryStateStore()` | حافظهٔ موقت در process؛ پیش‌فرض برای هر App جداگانه. |
| `SQLiteStateStore(path, *, project_key)` | فضای پایدار با کلید پروژهٔ جدا؛ داده رمزنگاری نشده است. |
| <code>App.state_for(message: Message &#124; CallbackQuery) -&gt; BoundState</code> | فقط اتصال محلی گفتگو/کاربر متعلق به همان شیء Bot: پیام باید فرستندهٔ کاربر (نه `sender_chat`) و شناسه‌های صحیح گفتگو، پیام و کاربر داشته باشد. callback باید شناسهٔ رشته‌ای، دادهٔ رشته‌ای یا `None`، پیام متصل معتبر و شناسهٔ صحیح کلیک‌کننده داشته باشد. کلید شامل تاپیک نیست. خواندن و نوشتن همچنان صریح است؛ بررسی مجوز انجام نمی‌شود. |
| `App.state_for_update(update)` | BoundState برای Update بومی پیام/ویرایش/callback متعلق به Bot App، بدون I/O. |
| `BoundState.peek()` | در نامزد توسعهٔ 0.3.4.6: بررسی وضعیت قبلی بدون ایجاد فضای ذخیره؛ نیازمند قابلیت `InspectingStateStore`. |
| `InspectingStateStore` | قرارداد جدا و اختیاری `peek`؛ حافظه و SQLite آن را دارند. |
| `BoundState.current_stage() -> str or None` | در نامزد توسعهٔ 0.3.2.1، نام مرحلهٔ فعلی یا نبود رکورد در یک خواندن. |
| `BoundState.is_stage(name) -> bool` | نام فعلی را در یک بار خواندن با نام داده‌شده مقایسه می‌کند؛ غیاب رکورد یا ناهماهنگی: `False`. مرحله را برای نوشتن بعدی رزرو نمی‌کند. |
| `BoundState.get_if_stage(name)` | ConversationState یا None از یک خواندن؛ نمای معتبر فقط با نام دقیق مرحله، بدون رزرو یا تغییر وضعیت. |
| `BoundState.is_any_stage(*names) -> bool` | در نامزد توسعهٔ 0.3.3.6: مقایسهٔ چند نام مرحله با یک snapshot؛ غیاب رکورد یا ناهماهنگی، `False`. |
| `BoundState.data_value(key, *, default=None)` | مقدار یک کلید سطح اول؛ پیش‌فرض فقط برای کلید یا رکورد غایب است و مقدار ذخیره‌شدهٔ `None`، `False` یا صفر را عوض نمی‌کند. |
| `BoundState.data_values(*keys)` | در نامزد توسعهٔ 0.3.2.6: چند کلید سطح اول از یک خواندن؛ کلیدهای غایب در دیکشنری نیستند. |
| `BoundState.has_data_key(key) -> bool` | در نامزد توسعهٔ 0.3.0.3: بررسی یک‌بارهٔ وجود کلید سطح اول، حتی اگر مقدار آن `None` باشد. |
| `BoundState.clear_if(expected) -> bool` | حذف اتمی همهٔ رکورد اگر نام فعلی عیناً همان `expected` باشد؛ در صورت حذف `True`، در غیر این صورت `False`. نام، شناسهٔ نوبت ورود به مرحله نیست. |
| `ConditionalClearStateStore` | قرارداد جدا و اختیاری حذف مشروط؛ حافظه و SQLite آن را دارند. ذخیره‌ساز سفارشی بدون این قابلیت برای `clear_if` خطای `NotImplementedError` می‌دهد، نه حذف بدون شرط. |
| `BoundState.start_if_missing(stage, *, data=None) -> bool` | در نامزد توسعهٔ 0.3.3.1: شروع اتمی گفتگو فقط در غیاب رکورد؛ بدون بازنشانی فرم موجود. |
| `PromptBinding(bot, *, chat_id, prompt_id, user_id, field, thread_id=None)` | پیوند محلی قانون FormField با آدرس پرسش و فرستندهٔ گزارش‌شده، بدون شبکه/مجوز. |
| `PromptBinding.decode(message)` | PromptResult نوع‌دار با ok/value/reason/field_reason؛ فقط متن فعلی، نه کپشن یا اثبات اصالت. |
| `WorkflowSpec.check_cases(*cases)` | WorkflowCaseReport شمار و اختلاف شمارهٔ نمونهٔ ساختگی و rule/action؛ بدون اجرای واقعی. |
| `BoundState.transition_take(expected, new_state, *, remove, data=None)` | تغییر اتمی مرحله/حذف/ادغام و گرفتن TakenStateData یا None؛ رسید خالی موفق با None فرق دارد. |
| `TakenStateData.values` | دیکشنری تازهٔ مقادیر موجود حذف‌شده؛ کلید غایب omitted، None/False/صفر حفظ. |
| `TakingTransitionStateStore` | قابلیت اختیاری انتقال اتمیک همراه رسید مقادیر حذف‌شده، بدون fallback قدیمی. |
| `BoundState.transition_prune(expected, new_state, *, remove, data=None)` | تغییر اتمی مرحلهٔ موجود، حذف کلیدهای سطح اول و ادغام؛ bool، نه پاک‌کردن تاریخچه. |
| `PruningTransitionStateStore` | قابلیت اختیاری پیاده‌سازی اتمی انتقال همراه حذف و ادغام، بدون fallback قدیمی. |
| `BoundState.transition(expected, new_state, *, data=None)` | [تغییر اتمی مرحله](app.md#atomic-state-transition)؛ فقط اگر نام فعلی برابر `expected` باشد نام و داده‌ها را جایگزین می‌کند. `None` یعنی انتظار نبودن رکورد. |
| `TransitionStateStore` | قابلیت اختیاری تغییر اتمی مرحله برای ذخیره‌ساز سفارشی؛ قرارداد قبلی `StateStore` تغییری نکرده است. |
| `BoundState.update_data(data, *, expected=None)` | [ادغام اتمی کلیدهای سطح اول](state-data.md) بدون تغییر نام مرحله. موفق: نمای مستقل `ConversationState`؛ رکورد غایب یا ناسازگاری مرحله: `None`. `expected=None` یعنی بدون شرط اضافه روی نامِ رکورد موجود، نه ایجاد رکورد غایب. |
| `UpdatingStateStore` | قابلیت اختیاری ادغام؛ ذخیره‌ساز سفارشی باید آن را صریح پیاده کند، وگرنه `BoundState.update_data` خطای `NotImplementedError` می‌دهد. |
| `BoundState.remove_data(*keys, expected=None)` | [حذف اتمی کلیدهای سطح اول](state-data.md)، بدون حذف رکورد یا تغییر مرحله. دست‌کم یک نام کلید بدهید؛ اگر کلیدها از قبل غایب‌اند رکورد بازنویسی نمی‌شود. نتیجه نمای مستقل `ConversationState` است؛ رکورد غایب یا مرحلهٔ نامنطبق: `None`. حذف از رکورد فعلی به معنی پاک کردن پیام یا پشتیبان نیست. |
| `RemovingStateStore` | قرارداد جدا و اختیاری حذف؛ حافظه و SQLite آن را دارند. ذخیره‌ساز قدیمی بدون آن همچنان کار می‌کند، ولی `remove_data` خطای `NotImplementedError` می‌دهد. |
| `App(..., state_store=store)` | استفاده از ذخیره‌ساز انتخابی به‌جای حافظهٔ پیش‌فرض. |

[آموزش مرحله‌ای و محدودیت‌ها](app.md#conversation-state).

## Router و دریافت

| عضو | قرارداد |
| --- | --- |
| `Router.describe_routes(*, include_callback_data=False)` | [گزارش فقط‌خواندنی](routing.md#route-manifest) از نوع `RouteManifest`؛ نام فرمان‌ها در آن هست و دادهٔ دقیق callback پیش‌فرض پنهان است. |
| `Router.route_summary()` یا `App.route_summary()` | مدل تغییرناپذیر `RouteSummary`، فقط شمارنده‌ها و پرچم‌های محلی؛ نام مسیر، دادهٔ دکمه، هندلر و فیلتر اجرا یا نمایش داده نمی‌شوند. `to_dict()` دیکشنری تازهٔ قابل تبدیل به JSON می‌دهد. |
| `Router.include_conflicts(other, *, include_command_names=False)` یا `App.include_conflicts(router, ...)` | پیش‌نمایش تعارضِ ساختاری، به شکل `tuple[RouterIncludeConflict, ...]` و در صورت نبود تعارض `()`. هیچ فیلتر یا هندلری فراخوانی نمی‌شود و هم‌پوشانی شرط‌ها سنجیده نمی‌شود. |
| `Router.include_router(other)` | [ترکیب مسیرهای روترها](routing.md#router-composition)؛ در صورت تداخل قبل از تغییر مقصد روی نخستین مورد خطا می‌دهد. مسیرهای مبدأ تغییر نمی‌کنند. |
| `Router.command(name, *, aliases=(), filter=None, description=None, replace_aliases=False)` | ثبت هندلر؛ با `True` برای `replace_aliases`، نام‌های حذف‌شده از فهرست فقط اگر هنوز به همین نام اصلی تعلق دارند پاک می‌شوند. App همین گزینه را دارد. [راهنما](routing.md#replace-command-aliases) |
| `Router.command_menu()` یا `App.command_menu()` | پیش‌نمایش محلی `list[BotCommand]` از فرمان‌های اصلیِ دارای توضیح به ترتیب ثبت؛ بدون نام مستعار، بدون ارزیابی فیلتر، بدون انتشار. |
| `bt.filters.command_for(username, *, include_unaddressed=True)` | MessageFilter محلی فرمان متنی خطاب‌شده به نام بازوی تعیین‌شده؛ با False فقط فرمان خطاب‌شده. |
| `App.on_unknown_update()` یا `Router.on_unknown_update()` | ثبت یک هندلر async اختیاری برای Update ناشناختهٔ پذیرفته‌شده؛ پیش‌فرض بدون هندلر. |
| `App.command_menu_diff(current)` | `CommandMenuDiff` شامل نام‌های افزوده/حذف‌شده/تغییریافته، ترتیب فعلی و مطلوب؛ بدون انتشار. |
| `Router.command_route_for(message, *, username=None)` یا همتای App | نمای `CommandRoute` شامل `name`، `alias_of` و `has_filter`، یا `None`. برای فرمان خطاب‌به یک بازو، نام کاربری منطبق لازم است؛ این متد فیلتر را اجرا و مجوز را تأیید نمی‌کند. |
| `Router.explain_command_route(message, *, username=None, edited=False, include_handler_name=False)` یا همتای App | `CommandRouteExplanation` با دلیل انتخاب اولیه، جزئیات فرمان ثبت‌شده یا `None`، شمار فیلترهای مسیر و وجود هندلر عمومی؛ با درخواست صریح handler_name فقط نام نامزد فرمان است، نه مسیر قطعی بعد از فیلتر. پیام App باید متعلق به بازوی خودش باشد. |
| `Router.message_route_for(message, *, username=None, edited=False)` یا همتای App | `MessageRoute` با `kind` برابر `command`، `filtered` یا `fallback`، یا `None`. فیلترها واقعاً فراخوانی می‌شوند؛ هندلر اجرا نمی‌شود. `route.command` جزئیات فرمان و `route.filter_position` شمارهٔ فیلتر از ۱ را می‌دهد. App پیام متعلق به همان بازو را می‌خواهد. `edited=True` فقط مسیر ویرایش را بررسی می‌کند. |
| `Router.on_message` | دکوراتور پیام عمومی با یک Message |
| `Router.on_message(filter)` | دکوراتور پیام با [شرط متن یا رسانه](filters.md) |
| `Router.on_edited_message` یا `Router.on_edited_message(filter)` | دکوراتور عمومی یا شرطی [پیام ویرایش‌شده](routing.md#edited-messages) |
| `Router.callback(data)` | دکوراتور هندلر CallbackQuery برای تطبیق دقیق داده |
| `Router.callback_group(namespace)` | دکوراتور [گروه callback](callbacks.md#callback-groups) با ورودی `(callback, value: str)`؛ بعد از کلید دقیق و قبل از هندلر عمومی |
| `Router.explain_callback_route(data, include_handler_name=True)` یا App | CallbackRouteExplanation شامل reason/route/has_fallback؛ handler_name فقط با درخواست صریح و برای تابع بومی قابل تشخیص. بدون داده یا اجرای هندلر. |
| `Router.inspect_inline_keyboard(keyboard)` یا App | KeyboardRouteReport؛ شمار مسیرها و موقعیت دکمه‌های بدون مسیر اختصاصی، بدون متن یا اجرای هندلر. |
| `Router.callback_route_for(data)` یا همتای App | پیش‌نمایش رشته یا `None`؛ نتیجهٔ `"exact"`، `"group"`، `"fallback"` یا `None` است. کلید داخلی، هندلر و مجوز اجرا را برنمی‌گرداند و به شبکه وصل نمی‌شود. [مثال مسیر](media-routing-practice.md) |
| `Router.on_callback` | دکوراتور عمومی برای callbackهایی که با کلید دقیق یا گروه تطبیق ندارند |
| آرگومان هندلر | فرمان، پیام تازه و پیام ویرایش‌شده یک `message` می‌گیرند. callback دقیق و عمومی یک `callback` و گروهی دو آرگومان موقعیتی `callback, value` می‌گیرد. Batoon سازگاری تابع معمولی و متد متصل را پیش از ثبت مسیر می‌سنجد؛ نتیجهٔ همهٔ هندلرها باید قابل `await` باشد. |
| `app.parse_update(payload) -> Update` | بررسی ساختار ابتدایی دیکشنری خام و اتصال به Bot همین App، بدون شبکه، رزرو رسید، انتخاب مسیر یا احراز هویت؛ ورودی نامعتبر: `ValueError`. [وب‌هوک و رسید](webhook-receipts.md) |
| `app.parse_update_batch(payloads)` | پیش‌بررسی فهرست محلی صفر تا ۱۰۰ آپدیت decoded و رد ID تکراری؛ تاپل مرتب، بدون dispatch یا ACK. |
| `await app.dispatch_with_receipt(payload, receipts=receipts, username=None)` | پردازش محلی فقط برای رزرو جدید در دفتر SQLite؛ username نامعتبر پیش از رزرو رد می‌شود؛ بدون احراز HTTP، تکرار خودکار یا تضمین دقیقاً یک‌بار. |
| `bt.inspect_update_payload(payload)` | UpdatePayloadInfo نوع محلی رویداد و شناسهٔ گزارش‌شده؛ کلید‌های سطح اول باید رشتهٔ ساده باشند؛ بدون Bot، نگه‌داری بدنه یا اجرا. |
| `bt.parse_webhook_body(body, *, max_bytes=1048576)` | دیکشنری تازهٔ JSON معتبر از bytes خوانده‌شده، ساختار محلی Update و حدود بایت/عمق را بررسی می‌کند؛ نه خواندن HTTP، احراز هویت، رسید یا dispatch. |
| `await router.dispatch(bot, update, username=None)` | قبول دیکشنری خام یا Update |
| `run_polling(bot, router, *, offset_store=None, timeout=20, on_error=None, max_rate_limit_wait=None)` | اجرای مستقل؛ همتای App: `app.run(...)` |
| `await start_polling(bot, router, *, offset_store=None, timeout=20, on_error=None, max_rate_limit_wait=None)` | اجرا در حلقهٔ رویداد موجود؛ همتای App: `await app.start(...)` |
| `App.validate_polling_configuration(*, offset_store=None, timeout=20, on_error=None, max_rate_limit_wait=None)` | بررسی تنظیمات اولیهٔ polling بومی، بدون شروع یا قفل؛ موفقیت None. |
| `max_rate_limit_wait` | `None` غیرفعال؛ عدد صحیح ۱ تا ۶۰، سقف انتظار **فقط هنگام دریافت polling** با ۴۲۹ و پیشنهاد عددی معتبر بله. تلاش‌های دریافت بودجهٔ مشترک دارند؛ این گزینه ارسال و خطای هندلر را دوباره اجرا نمی‌کند. [راهنمای اجرای پایدار](running-reliably.md) |
| `bt.explain_polling_retry(error, *, failures, max_rate_limit_wait=None)` | تصمیم محلی `PollingRetryDecision` برای خطای `NetworkError` یا `APIError` هنگام `getUpdates`، با `reason`، `delay_seconds` و `will_retry`. `failures` تعداد تلاش‌های مجدد پیاپی است که قبلاً برنامه‌ریزی شده‌اند؛ این تابع وضعیت واقعی polling را نمی‌خواند و انتظار، درخواست یا اجرای مجددی انجام نمی‌دهد. [راهنما](updates.md) |
| `on_error` | تابع ناهمگام اختیاری با ورودی `(update_id: int, error: Exception)`. [مثال ثبت خطا](updates.md) |
| `OffsetStore` | پروتکل دارای `async load() -> int \| None` و `async save(offset: int) -> None` |
| `AdvancingOffsetStore` | کلاس پایهٔ اختیاری برای ذخیره‌سازهای سفارشی با `async advance(next_offset)` اتمی و غیرکاهشی، علاوه بر `load/save`. [راهنما](updates.md) |
| `ProjectStores.sqlite(path, *, project_key)` | [سه ذخیره‌ساز محلی با فایل و کلید یکسان](app.md#project-stores)، بدون باز کردن فایل در زمان ساخت |
| `SQLiteOffsetStore(path, *, project_key=None)` | پیاده‌سازی آمادهٔ `OffsetStore` برای فایل SQLite محلی. [مثال استفاده در polling](updates.md) |
| `await store.inspect_checkpoint()` | مدل `OffsetCheckpoint` فقط‌خواندنی برای فایل و کلید همان ذخیره‌ساز: وضعیت `missing_database`، `missing_table`، `unset` یا `stored`. دادهٔ خراب یا فایل غیرقابل‌دسترسی خطاست، نه `unset`. `next_offset=0` مقدار ثبت‌شده است. |
| `await stores.receipts.counts()` | مدل `WebhookReceiptCounts` برای همان پروژه با `processing`، `completed`، `uncertain` و `total`. خواندن گزارش رسید را تغییر نمی‌دهد، رویدادی را اجرا یا نتیجهٔ بیرونی را تأیید نمی‌کند. [دفتر رسید](webhook-receipts.md) |

در `RouteSummary`، `command_keys` هم نام اصلی و هم جایگزین را می‌شمارد؛ `command_aliases` زیرمجموعهٔ آن است، نه موردی برای جمع دوباره. `route_count` شمار جایگاه‌های ثبت مؤثر است، نه تعداد تابع‌ها یا Routerهای اضافه‌شده. مثلاً یک تابع ثبت‌شده با دو نام فرمان، دو جایگاه است. این شمارش اتصال به بله یا موفقیت اجرای بازو را نشان نمی‌دهد.

پیش‌نمایش‌های پیام، `command_route_for()`، `explain_command_route()` و `message_route_for()`، شیء `Message` می‌خواهند؛ دیکشنری خام `TypeError` می‌دهد. شناسهٔ نادرست گفتگو یا پیام، یا متن مدل که نه رشته است نه `None`، `ValueError` می‌دهد **پیش از اجرای هر فیلتر**؛ `None` نتیجهٔ «مسیر پیدا نشد» برای ورودی معتبر است، نه علامت خرابی ورودی.

در گزارش ترکیب، `RouterIncludeConflict.kind` نوع تعارض و `count` تعداد آن است. مثلاً یک نام مستعار فرمان و دو کلید دقیق callback مشترک، دو مورد `command` با تعداد ۱ و `callback` با تعداد ۲ می‌دهند. نام فرمان‌های متداخل فقط با `include_command_names=True` در `command_names` می‌آید؛ داده یا نام گروه callback هیچ‌وقت در این گزارش نیست. در مقابل، `message_route_for()` انتخاب برای **یک پیام** را با ارزیابی فیلترهای موجود بررسی می‌کند؛ اگر فیلتر سفارشی اثر جانبی داشته باشد یا خطا بدهد، پیش‌نمایش آن را خنثی یا پنهان نمی‌کند. [راهنمای ترکیب، فیلتر و پیش‌نمایش](routing.md)

### ترکیب فیلترهای ورودی

`bt.filters.any_of(*conditions)` با دست‌کم یک تطبیق و `bt.filters.all_of(*conditions)` فقط با تطبیق همهٔ شرط‌ها موفق می‌شود. `any_of()` خالی هیچ پیامی را نمی‌پذیرد ولی `all_of()` خالی برای جلوگیری از پذیرش ناخواسته خطا می‌دهد. `bt.filters.regex(pattern, *, flags=0)` یا `bt.filters.Regex(pattern, *, flags=0)` الگوی مورداعتماد برنامه‌نویس را روی متن پیام جست‌وجو می‌کند، نه کپشن آن. [راهنمای فیلترها](filters.md)

| فیلتر | کاربرد |
| --- | --- |
| `bt.filters.reply_to(condition, *, same_chat=False, same_thread=False)` | بررسی شرط روی پیام متصل به پاسخ؛ در نامزد توسعه same_thread=True همان چت و دو شناسهٔ تاپیک صحیحِ موجود و برابر را لازم می‌کند. MessageFilter محلی است، نه مجوز. |
| `bt.filters.message_ids(*ids, chat_id, thread_id=None)` | تطبیق شناسهٔ پیام فعلی در گفتگوی صریح و تاپیک اختیاری؛ نه مالکیت یا مجوز. |
| `bt.filters.reply_to_current_sender(*, same_thread=False)` | تطبیق محلی شناسهٔ فرستندهٔ کاربری و گفتگو در هر دو پیام، با تاپیک اختیاری؛ نه اثبات مجوز. |
| `bt.filters.reply_to_id(message_id, *, chat_id, thread_id=None)` | MessageFilter محلی شناسهٔ دقیق پیامِ متصل به پاسخ و گفتگوی هر دو پیام؛ تاپیک اختیاری برای هر دو، None یعنی بدون شرط تاپیک. |
| `bt.filters.no_forward_metadata` | MessageFilter آمادهٔ محلی نبودن یا null بودن پنج نشانگر شناخته‌شدهٔ فوروارد در دادهٔ خام پیام فعلی؛ نه معکوس forwarded، نه اثبات منشأ یا مجوز. [راهنما](filters.md#origin-and-attachment-filters) |
| `bt.filters.caption_command(name, *, username=None)` | MessageFilter محلی نام کامل فرمان در کپشن؛ نام و مقصد بدون توجه به بزرگی حروف، مقصد فقط با username صریحِ مطابق؛ نه ثبت فرمان یا بررسی مجوز. [راهنما](filters.md#caption-filter) |
| `bt.filters.persian_text(expected)` | تطبیق کامل متن پس از معادل‌سازی فقط ي/ی و ك/ک؛ بدون تغییر متن اصلی، کپشن یا تشخیص مجوز. |
| `bt.filters.sender_chat_type(value)` | MessageFilter محلی نوع دقیق گفتگوی فرستندهٔ فعلی با مدل معتبر و شناسهٔ صحیح؛ نه مقصد، کاربر یا مبدأ فوروارد. [راهنما](filters.md) |
| `bt.filters.sender_language(tag, *, primary=False)` | تطبیق زبان اعلام‌شدهٔ فرستندهٔ فعلی؛ پیش‌فرض کامل، حالت primary فقط بخش اصلی زبان را مقایسه می‌کند. |
| `bt.filters.sender_username(value, *, ignore_case=False)` | MessageFilter محلی تطبیق دقیق نام کاربری فعلی؛ گزینهٔ True با casefold، بدون حذف @ و فاصله؛ نه احراز هویت. |
| `bt.filters.has_media_group` | MessageFilter آمادهٔ وجود شناسهٔ معتبر گروه رسانه، نه وجود پیوست یا تکمیل آلبوم. |
| `bt.filters.media_group_id(value)` | MessageFilter محلی تطبیق رشتهٔ دقیق گروه رسانه؛ گفتگو و پیوست را جداگانه محدود کنید. [راهنما](filters.md#origin-and-attachment-filters) |
| `bt.filters.document(require_typed=True)` | شرط محلی وجود مدل خوانای سند، در کنار شرط‌های فراداده؛ برای photo، video، animation، audio، voice و sticker نیز وجود دارد. پیش‌فرض False؛ بدون دانلود یا تأیید محتوا. |
| `bt.filters.media_types(*kinds, exact=False)` | MessageFilter محلی وجود تمام نوع‌های خوانای انتخابی؛ exact=True برابری مجموعهٔ نوع‌ها بدون ترتیب. ۱ تا ۷ نوع متمایز، نه محتوا یا مجوز. |
| `bt.filters.document(file_name_ends_with=".pdf", ignore_file_name_case=True)` | شرط محلی پسوند نام گزارش‌شده؛ برای document، audio، video و animation. نام کامل و پسوند در صورت تعیین هر دو تطبیق می‌خواهند؛ نه بررسی فرمت یا محتوای فایل. [راهنما](filters.md) |
| `bt.filters.joined_member_ids(*ids)` | MessageFilter محلی وجود دست‌کم یک شناسهٔ عضو از فهرست در رویداد ورود پیام فعلی؛ فهرست خالی هیچ تطبیقی ندارد و مدل رویداد حفظ می‌شود. |
| `bt.filters.left_member_ids(*ids)` | MessageFilter محلی شناسهٔ عضو خارج‌شدهٔ گزارش‌شده در پیام فعلی؛ نه عامل خروج یا وضعیت فعلی عضویت. [راهنما](filters.md#membership-events) |
| `bt.filters.web_app_data(value=None, *, contains=None, starts_with=None, ends_with=None, ignore_case=False)` | شرط محلی متن دادهٔ مینی‌اپ؛ بدون پرانتز فقط وجود مدل، با مقدار رشتهٔ دقیق یا شرط متنی؛ نه JSON، هویت یا مجوز. [راهنما](filters.md) |
| `bt.filters.sender_contact` | شرط آمادهٔ محلی تطبیق شناسهٔ کاربرِ فعلی با contact.user_id، متن پایهٔ UTF-8 و نبود فرادادهٔ صریح فوروارد؛ نه اثبات مالکیت شماره یا مجوز. [راهنما](filters.md) |
| `bt.filters.invoice` | MessageFilter آماده برای مدل Invoice در پیام فعلی؛ نه ایجاد صورتحساب. |
| `bt.filters.successful_payment` | MessageFilter آماده برای مدل SuccessfulPayment در پیام فعلی؛ نه استعلام تسویه، نه تصمیم پیش‌پرداخت یا مجوز تحویل. |

### کنترل هویت پیش از polling

پس از بررسی وب‌هوک، polling پاسخ `getMe` را از نظر شکل هویت بازو بررسی می‌کند. اگر `id` حاضر باشد باید عدد صحیح مثبت، اگر `is_bot` حاضر باشد باید `True`، و اگر نام کاربری مقداری جز `None` داشته باشد باید نام سادهٔ قابل استفاده در فرمان باشد؛ مثل `team_bot`، نه `@team_bot` یا URL. پاسخ ناسازگار `ResponseError` می‌دهد **پیش از خواندن موقعیت ذخیره‌شده یا درخواست دریافت پیام**.

نبودن نام کاربری یا `None` معتبر است: فرمان سادهٔ `/start` هنوز مسیر دارد، ولی فرمان `/start@team_bot` بدون نام قابل تطبیق به هندلر همان فرمان نمی‌رسد. این قاعده از اجرای هندلر عمومی پیام منع نمی‌کند؛ اگر چنین هندلری دارید خودتان متن نامرتبط را فیلتر کنید. `get_me_user()` مدل عمومیِ جداگانه با شرایط سخت‌گیرانه‌تر برای فیلدهای لازم است؛ polling از `get_me()` استفاده می‌کند و راهی برای تأیید مجوز مقصد نیست.

`bt.filters.entity(kind, *, text=None, caption=False, ignore_case=False)` وجود قطعهٔ معتبر دریافتی را با نوع دقیق می‌سنجد؛ `text` در صورت تعیین باید متن **کامل قطعه** باشد و `ignore_case` فقط بر تطبیق متن اثر دارد، نه نوع. `caption=True` متن معمول پیام را بررسی نمی‌کند. [مثال فیلتر هشتگ کپشن](media-routing-practice.md)

`bt.filters.forwarded` با مبدأ گزارش‌شدهٔ قابل خواندن، `bt.filters.has_sender_chat` با فرستندهٔ گفتگویی قابل خواندن و `bt.filters.has_attachment` با یکی از مدل‌های عکس، ویدیو، سند، فایل صوتی، صدای ضبط‌شده، انیمیشن یا استیکر تطبیق می‌خورند. `has_reply` و `has_thread` وجود پیام نقل‌شده و شناسهٔ صحیح تاپیک را می‌سنجند. این‌ها به‌تنهایی دسترسی یا امکان دانلود را تأیید نمی‌کنند؛ پیام فورواردی ممکن است دادهٔ مبدأ قابل استفاده نداشته باشد. [راهنمای فیلترها](filters.md)

`bt.filters.no_forward_metadata` فیلتر آماده برای نبود فیلدهای شناخته‌شدهٔ فورواردِ پیام فعلی است. فیلد غیر `null`، حتی نامعتبر، شرط را رد می‌کند؛ فقدان این اطلاعات اثبات نمی‌کند پیام واقعاً فوروارد نشده یا فرستنده صاحب محتواست.

## دکمه و کیبورد

`CallbackQuery.message` از نوع `Message | None` است. برای ویرایش از `await message.edit_text(text, reply_markup=...)`، `await message.edit_caption(caption, reply_markup=...)` و `await message.edit_reply_markup(reply_markup)` استفاده کنید. برای جایگزینی کیبورد، `InlineKeyboard`، دیکشنری یا `None` (پاک‌کردن) بدهید؛ اگر آرگومان کیبورد را در ویرایش متن یا کپشن ندهید، کیبورد موجود در **مدل همین پیام** حفظ می‌شود. نتیجه دیکشنری خام یا مقدار بولی است. اگر دیکشنری شناسهٔ پیام یا گفتگو را دارد، آن شناسه باید عدد صحیح و مطابق مقصد ویرایش باشد. دیکشنری قدیمیِ بدون یکی از این فیلدها و پاسخ بولی هنوز پذیرفته می‌شوند؛ نبود شناسه، تأیید مستقل مقصد نیست. در نامزد توسعه، تاپیک عددیِ معلوم پیام پیش از ویرایش هم با مقدار صریح غیر `null` در پاسخ مقایسه می‌شود؛ تناقض یا نوع نامعتبر خطاست، اما مقدار غایب یا `null` تأیید تاپیک نیست. نتیجهٔ ناسازگار `ResponseError` می‌دهد و کیبورد محلی را به‌روز نمی‌کند. این خطا اثرِ احتمالی درخواست در بله را برنمی‌گرداند. [حالت‌های حفظ و حذف کیبورد](callbacks.md)

| عضو | قرارداد |
| --- | --- |
| `InlineButton.callback(text, data, *, style=None)` | دکمهٔ callback |
| `InlineButton.callback_group(text, namespace, value, *, style=None)` | دکمه با `namespace:value` و مقدار رشته یا عدد صحیح، با سقف ۶۴ بایت UTF-8. فقط داده را می‌سازد و مسیر ثبت نمی‌کند. |
| `callback_value(data, *, namespace)` از `batoon.keyboard` | پسوند دست‌نخورده برای نام گروه دقیق یا `None`؛ مثلاً `"items:17:detail"` برای گروه `items` مقدار `"17:detail"` می‌دهد. اعتبار دامنهٔ مقدار و حق کلیک جداست. |
| `batoon.keyboard.callback_int(data, *, namespace, minimum, maximum)` | عدد صحیح استاندارد ASCII در محدودهٔ بسته یا `None`؛ مجوز و تازگی دکمه جداست. |
| `CallbackQuery.group_value(namespace)` | مقدار رشته‌ای دست‌نخوردهٔ گروه از دادهٔ تایپ‌شدهٔ کلیک یا None؛ خواندن محلی بدون بررسی مجوز. |
| `CallbackQuery.group_int(namespace, *, minimum, maximum)` | عدد صحیح ASCII استاندارد گروه در بازهٔ شامل یا None؛ همان قواعد callback_int. |
| `InlineMenuBinding(bot, *, chat_id, message_id, user_id, codec, thread_id=None)` | دامنهٔ صریح نمونه Bot و آدرس/فرستنده/بازبینی برای تطبیق محلی، بدون شبکه یا احراز. |
| `InlineMenuBinding.decode(callback)` | InlineMenuResult با ok/value/reason؛ غلط بودن مقصد یا کاربر نیز تشخیص محلی دارد، نه مجوز یا پاسخ کلیک. |
| `CallbackRevision(namespace, *, revision, minimum, maximum)` | کدک انتخاب عددی با شمارهٔ بازبینی صریح و کران بسته. |
| `CallbackRevision.encode(value)` | ساخت دادهٔ کامل دکمه؛ ثبت مسیر انجام نمی‌شود. |
| `CallbackRevision.decode(data)` | `CallbackRevisionResult` با `ok`، `value`، `reason`؛ رد دادهٔ خراب، قدیمی یا خارج از محدوده، نه بررسی مجوز. [راهنما](keyboard.md) |
| `InlineButton.link(text, url, *, style=None)` | دکمهٔ لینک |
| `InlineButton.copy_text(text, value, *, style=None)` | کپی متن |
| `InlineButton.web_app(text, url, *, style=None)` | باز کردن مینی‌اپ HTTPS |
| `InlineButton.disabled(text)` | دکمهٔ غیرفعال |
| `ButtonStyle` | یکی از `"primary"`، `"success"` یا `"danger"` |
| `InlineButton.to_dict()` | تبدیل دکمه به قالب ارسالی |
| `InlineRow(*buttons)` | ساخت ردیف با ۱ تا ۴ دکمه. `to_list()` دادهٔ ارسالی ردیف را می‌دهد |
| `ReplyKeyboardMarkup.from_dict(payload)` | بازسازی منوی پاسخ ذخیره‌شده؛ متن و دکمه نوع‌دار مستقل، اعتبارسنجی شکل و عمل بومی، بدون ارسال. |
| `InlineKeyboard.from_dict(payload)` | بازسازی مستقل و محدود قالب بومی اینلاین از دادهٔ ذخیره‌شده؛ نه ارسال یا ثبت هندلر. |
| `InlineKeyboard(*rows)` | کیبورد خالی یا با ردیف‌های آماده |
| `InlineKeyboard.paginate(items, *, namespace, page=1, page_size=8, columns=2)` | چیدن یک صفحه با شماره‌گذاری از ۱ و دکمه‌های قبلی و بعدی؛ فقط چیدمان. هندلر، واکشی کالا و بررسی حق دسترسی با برنامهٔ شماست. |
| `InlineKeyboard.paginate_revisioned(items, *, codec, page=1, page_size=8, columns=2)` | چیدن صفحه با callback نسخه‌دار، بازهٔ دقیق صفحه‌ها و پیشوند اختصاصی؛ بدون شبکه یا مجوز. |
| `InlineMultiSelect(items, *, namespace, revision, selected=(), minimum=0, maximum=None, columns=2)` | منوی محلی انتخاب چند گزینه با شناسه‌های ثابت و علامت؛ selected، ready و keyboard. |
| `InlineMultiSelect.toggle(data, *, next_revision)` | InlineMultiSelectStep؛ در موفقیت منوی تازه در نسخهٔ صریح جدید، در خطا علت و menu=None. |
| `InlineMultiSelect.toggle_callback(callback, *, bot, chat_id, message_id, user_id, next_revision, thread_id=None)` | InlineMultiSelectCallbackStep؛ تطبیق محلی پیام و کلیک‌کننده قبل از تغییر انتخاب. |
| `InlineMultiSelect.to_dict()` / `InlineMultiSelect.from_dict(payload)` | ذخیره و بازیابی صریح ساختار نسخهٔ ۱، بدون تغییر نسخه یا ذخیرهٔ خودکار. |
| `keyboard.row(*buttons)` | افزودن یک ردیف و برگرداندن همان کیبورد |
| `keyboard.to_dict()` | قالب `reply_markup` برای وب‌سرویس بله |
| `ReplyKeyboardMarkup(*rows)` | سازندهٔ [کیبورد پاسخ گفتگو](keyboard.md#reply-keyboard)؛ هر ردیف دنباله‌ای از رشته یا `KeyboardButton` است. |
| `InlineKeyboard.copy()` / `ReplyKeyboardMarkup.copy()` | در نامزد توسعهٔ 0.3.5.1: کپی مستقل چیدمان برای افزودن ردیف بدون تغییر الگو. |
| `ReplyChoiceMenu(options, *, columns=2, trim=False, persian_letters=False)` | نگاشت کلید ثابت به برچسب متنی؛ ۱–۶۴ گزینه، رد برچسب مبهم بعد از تطبیق. |
| `ReplyChoiceMenu.from_catalog(catalog, keys, *, language_code=None, columns=2, trim=False, persian_letters=False)` | ثبت برچسب‌های زبان انتخابی در زمان ساخت، بدون ترجمه. |
| `ReplyChoiceMenu.labels` | دیکشنری تازه و مرتبِ کلید/برچسب. |
| `ReplyChoiceMenu.to_dict()` / `ReplyChoiceMenu.from_dict(payload)` | خروجی JSON سازگار شامل برچسب‌ها، ترتیب و تنظیمات تطبیق؛ بازیابی نسخهٔ ۱ با اعتبارسنجی، بدون ذخیرهٔ خودکار. |
| `ReplyChoiceMenu.keyboard()` | ReplyKeyboardMarkup متنی تازه، بدون ارسال. |
| `ReplyChoiceMenu.parse(value)` | FormResult[str]؛ کلید ثابت معتبر یا علت خنثی شکست؛ نه اثبات کلیک یا مجوز. |
| `ReplyChoiceMenu.parse_reply(message, *, bot, chat_id, prompt_id, user_id, thread_id=None)` | PromptResult[str] کلید ثابت در پاسخ مرتبط با پرسش و فرستنده، بدون ذخیره یا مجوز. |
| `InlineKeyboard.disable_callbacks(*data)` | چیدمان مستقل با جایگزینی تمام callbackهای دارای رشتهٔ دقیق با دکمهٔ غیرفعال؛ برچسب حفظ و سبک/دادهٔ قبلی حذف می‌شود، ارسال یا ویرایش خودکار ندارد. |
| `InlineKeyboard.remove_callbacks(*data)` | حذف همهٔ callbackهای مطابق و ردیف‌های خالی از چیدمان مستقل؛ بدون ویرایش پیام. |
| `InlineKeyboard.replace_callbacks(replacements)` | جایگزینی کامل دکمهٔ بومی با عمل/داده/سبک تازه، فقط روی تطبیق‌های اولیه؛ بدون ویرایش پیام. |
| `InlineKeyboard.rename_callbacks(labels)` | چیدمان مستقل با تغییر برچسب همهٔ callbackهای دارای رشتهٔ دقیق؛ داده، سبک و ترتیب حفظ می‌شوند؛ نه ویرایش پیام واقعی. |
| `ReplyKeyboardMarkup.from_buttons(buttons, *, columns=2)` | یک فهرست دکمهٔ پاسخ را به ردیف‌ها می‌چیند. |
| `reply_keyboard.row(*buttons)` | افزودن یک ردیف غیرخالی و برگرداندن همان کیبورد |
| `KeyboardButton(text, ...)` | دکمهٔ تایپ‌دار کیبورد پاسخ؛ سازنده‌های `.contact()`، `.location()` و `.web_app()` برای رفتار ویژه |
| `ReplyKeyboardRemove()` | بازگرداندن صفحه‌کلید عادی با `reply_markup` یک پیام تازه، نه ویرایش پیام قدیمی |

امضاها و مثال‌های Bot و خطاها در [مرجع کلاینت](client.md) و نمونهٔ انتها‌به‌انتها در [راهنمای کیبورد](keyboard.md) آمده‌اند.

## خواندن وضعیت گفتگو از روی پیام

| امضا | نتیجه |
| --- | --- |
| `await message.get_chat_info()` | `ChatFullInfo` برای `message.chat.id` با همان درخواست `getChat` |
| `await message.get_chat_members_count()` | `int` برای کل گفتگو با `getChatMembersCount`، نه شمارش اعضای یک تاپیک |
| <code>await message.get_sender_member() -&gt; ChatMember &#124; None</code> | `getChatMember` برای فرستندهٔ کاربرِ غیررباتِ مشخص؛ بدون چنین فرستنده‌ای `None` و بدون درخواست. نه فرستندهٔ کانالی و نه مبدأ فوروارد. |

این متدها خواندنی‌اند ولی در صورت اجرا به شبکه نیاز دارند. برای درخواست ارسالی از مدل پیام شناسهٔ صحیح گفتگو لازم است. خطای مجوز در پاسخ بله با `None` جایگزین نمی‌شود. [مثال انتخاب نوع داده](reading-message.md) · [بررسی امن مدیر و فرستنده](group-administration.md)

</div>

<div class="reading-panel" data-tab-title="عملیات و ابزارها" markdown="1">

## کپی، فوروارد و حذف پیام

`await message.copy_to(chat_id)` و `await bot.copy_message(chat_id, from_chat_id, message_id)` پیام را در مقصد کپی می‌کنند و شناسهٔ عددی نسخهٔ جدید را برمی‌گردانند. [مثال کپی به کانال آرشیو](routing.md)

`await message.forward_to(chat_id)` و `await bot.forward_message(chat_id, from_chat_id, message_id)` مدل `Message` پیام فورواردشده را برمی‌گردانند. [مثال فوروارد به گروه مدیران](routing.md)

در پیام **دریافتی**، `message.forward_origin` مدل `ForwardOrigin` با فیلدهای اختیاری `user`، `chat`، `message_id` و `date` است، یا اگر هیچ‌کدام قابل خواندن نباشند `None`. این نما از `forward_from`، `forward_from_chat`، `forward_from_message_id` و `forward_date` گزارش‌شده ساخته می‌شود؛ جای خالی را با فرستندهٔ فعلی پر نمی‌کند و درخواست شبکه ندارد. این اطلاعات هویت یا مجوز کسی را ثابت نمی‌کنند و نباید بی‌دلیل به گفتگو یا لاگ دیگری فرستاده شوند.

`await message.delete()` و `await bot.delete_message(chat_id, message_id)` نتیجهٔ بولی حذف را برمی‌گردانند. [مثال حذف با ریپلای و مجوزهای لازم](routing.md)

## سنجاق پیام

`await message.pin()` و `await message.unpin()` همان پیام را سنجاق می‌کنند یا از سنجاق برمی‌دارند. اگر شناسه‌ها را دارید، از `await bot.pin_chat_message(chat_id, message_id)` و `await bot.unpin_chat_message(chat_id, message_id)` استفاده کنید. `await bot.unpin_latest_chat_message(chat_id)` عمداً بدون شناسهٔ پیام، یک سنجاق را برمی‌دارد: بله جدیدترین پیام سنجاق‌شده را بر اساس **زمان اصلی ارسال پیام** انتخاب می‌کند، نه آخرین نوبت سنجاق‌کردن. با `unpin_all_chat_messages()` که همه را برمی‌دارد متفاوت است. برای عملیات دقیق روی پیام معلوم، شناسهٔ همان پیام را بدهید. [امضای متد و راهنما](bot-api.md)

<a id="typed-admin-errors"></a>

## ورودی عملیات تغییر‌دهنده و خطا

| عملیات | شرط ورودی که کتابخانه محلی بررسی می‌کند |
| --- | --- |
| تنظیم مشخصات بازو | نام، ۱ تا ۶۴ نویسه و نه فقط فاصله؛ معرفی و معرفی کوتاه به‌ترتیب حداکثر ۵۱۲ و ۲۵۵ نویسه، رشتهٔ خالی مجاز. عکس، `pathlib.Path`. هر گزینهٔ تنظیمات، `bool` یا `None`؛ `None` یعنی فیلد ارسال نشود. |
| ساخت، ویرایش یا حذف تاپیک | مقصد عدد یا رشتهٔ معتبر غیرخالی؛ برای ویرایش یا حذف، شناسهٔ تاپیک `int` واقعی. نام حداکثر ۶۴ نویسه؛ ساخت نام خالی نمی‌پذیرد، اما ویرایش می‌تواند نام خالی را به بله بفرستد. |
| حذف، سنجاق، کپی یا فوروارد پیام | شناسهٔ پیام `int` واقعی است، نه `bool` یا رشتهٔ رقم‌ها. مقصد و برای کپی/فوروارد مبدأ باید شناسهٔ عددی یا رشتهٔ معتبر غیرخالی باشند. |

ورودی خارج از نوع یا قالب در مسیرهای بالا پیش از درخواست با `TypeError` یا `ValueError` متوقف می‌شود. قبول محلی یعنی درخواست قابل ساخت است، نه مجوز انجام کار. در بسیاری از این متدهای اختصاصی، توضیح آزاد خطای بله برای جلوگیری از بازتاب متن یا دادهٔ خصوصی حذف می‌شود، اما `APIError.status_code`، `error_code` و در صورت وجود مقدار معتبر `retry_after` قابل استفاده‌اند. این رفتار را به همهٔ فراخوانی‌های خام `bot.call()` تعمیم ندهید. [مدیریت ارسال نامشخص و لاگ امن](operator-checklist.md)

## دانلود رسانه

`await bot.download_file(file_id, destination, max_size=...)` فایل را بدون درخواست تکه‌ای دریافت می‌کند، طول انتقال را در صورت امکان بررسی می‌کند و بدون جایگزینی مقصد موجود، مسیر مطلق `Path` را برمی‌گرداند؛ این بررسی به‌تنهایی تضمین سلامت محتوای فایل نیست. `max_size` اختیاری و برحسب بایت است. متدهای `download_photo`، `download_video`، `download_document`، `download_audio`، `download_voice`، `download_animation` و `download_sticker` روی `Message` همان سقف را می‌پذیرند. `download_media(destination, *, max_size=None)` به‌صورت پیش‌فرض فقط برای یک نوع رسانهٔ قابل دانلود ادامه می‌دهد؛ با نبود رسانه یا وجود چند نوع، پیش از دانلود `ValueError` می‌دهد. در نامزد توسعهٔ 0.2.8.13، `kind=` اختیاری فقط همان نوع انتخابی را دانلود می‌کند؛ برای مثال `kind="document"`. برای عکس، دانلود عمومی از بهترین عکس پیام استفاده می‌کند. در `download_photo` می‌توانید `max_width=` و `max_height=` اختیاری را برحسب پیکسل بدهید تا نسخهٔ مناسب از همان پیام انتخاب شود؛ `message.choose_photo(...)` همین انتخاب را محلی و بدون دانلود انجام می‌دهد و در نبود نسخهٔ مناسب `None` می‌دهد. [مثال‌های دانلود](media.md)

## ابزار خط فرمان

`python -m batoon init PATH --with-test --with-sqlite --env SUPPORT_BOT_TOKEN` پوشهٔ شروع را بدون تغییر پوشهٔ موجود می‌سازد. `python -m batoon project-check PATH --with-test` فقط فایل‌های لازم را بررسی می‌کند و کد را اجرا نمی‌کند. برای پروژهٔ دارای نمونهٔ وب‌هوک، `project-check --with-webhook-example` را اضافه کنید. مقدار محرمانهٔ توکن را در فرمان وارد نکنید. گزینهٔ اختیاری `project-check --check-import-shadowing` فقط دو نام ثابت هم‌نام کتابخانه را در پوشهٔ پروژه بررسی می‌کند؛ از `-I` و پایتون همان محیط مجازی استفاده کنید. [راهنما](starter-tools.md)

`python -m batoon inspect-update` یک JSON UTF-8 از stdin باینری با سقف ۱ میبی‌بایت می‌گیرد و فقط status/kind می‌دهد؛ بدون توکن، بدنهٔ خام، شناسه یا شبکه. ورودی نامعتبر کد ۱؛ موفق کد ۰.

`python -m batoon doctor --check-token-format [--env NAME] [--json]` بررسی محلی اولیهٔ Bot را روی متغیر انتخابی انجام می‌دهد؛ token_format_status خالی/نامعتبر/پذیرفته‌شدهٔ محلی، بدون توکن یا شبکه. اعتبار واقعی یا مجوز را ثابت نمی‌کند؛ با environment-only ناسازگار است.

`python -m batoon doctor --environment-only [--json]` نسخهٔ پایتون، وضعیت محیط مجازی و فرادادهٔ نصب `batoon` و `httpx` را گزارش می‌دهد. توکن و حتی وضعیت متغیر آن را نمی‌خواند، با `--env` ترکیب نمی‌شود و به شبکه وصل نمی‌شود. کد صفر فقط یعنی پایتون حداقل لازم را دارد و فرادادهٔ هر دو بسته قابل خواندن و معتبر است؛ برای بررسی سازگاری وابستگی‌ها `pip check` را جدا اجرا کنید. [فرمان‌ها و خروجی‌ها](starter-tools.md)

</div>

</div>

FilterSpec، ActionSpec و WorkflowSpec برای نگه‌داری تنظیمات ثابت‌اند. برای تغییر تنظیمات یک شیء تازه بسازید؛ فراخوانی دوبارهٔ سازنده روی شیء موجود خطاست.
