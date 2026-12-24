# خلاصهٔ دستورها

<span hidden data-command-help-page="glance"></span>

روی دکمهٔ «؟» کنار دستور، توضیح و نمونهٔ کوتاه آن را ببینید.

کاری را که می‌خواهید انجام دهید در جدول پیدا کنید. پیوند هر گروه، مثال و جزئیات ورودی و خروجی را نشان می‌دهد. در نمونه‌ها، `bt` نام کوتاه بستهٔ `batoon` است.

اگر هنوز نمی‌دانید **کدام** دستور مناسب است، از این راه‌ها شروع کنید:

- برای پیام متنی تازه به یک گفتگو، [ارسال متن با Bot](client.md#send-text)؛ برای جواب به پیام ورودی، `message.answer()` بدون نقل آن یا `message.reply()` با نقل آن به‌طور پیش‌فرض. برای تغییر همان پیامِ ارسال‌شده، نمونهٔ [ویرایش پیام زیر دکمه](examples/order-confirmation.md) را ببینید.
- برای عکس یا سند از روی سیستم، [رسانه و مسیر فایل](media.md)؛ برای چند عکس و ویدیو یک‌جا، بخش آلبوم همان راهنما؛ برای موضوع (تاپیک) فعال، ابتدا [راهنمای انتخاب رسانه برای همان تاپیک](media-routing-practice.md) را ببینید.
- برای گرفتن رویداد تازه، [polling و webhook](updates.md)؛ برای انتخاب اینکه چه کسی یا چه متنی پاسخ بگیرد، [مثال دو Router](examples/modular-support.md). برای نگه داشتن مرحلهٔ گفتگو، [تمرین SQLite](examples/state-survey.md) را دنبال کنید.
- برای نصبِ بدون اینترنت، [بستهٔ ZIP](offline-install.md)؛ برای تشخیص محیط اشتباه، [doctor بدون توکن](starter-tools.md). پیش از کار مدیریتی [مجوزها را بخوانید](group-administration.md) و پیش از ارسال گزارش خطا، [اطلاعات خصوصی را حذف کنید](client.md#safe-logging).

## اجرای ربات و ثبت هندلر

| کار | سینتکس |
| --- | --- |
| ساخت و اجرای سادهٔ بازو | `app = bt.App.from_env()` و `app.run()` |
| ثبت فرمان از طریق App | `@app.command("start", description="شروع کار")`؛ توضیح اختیاری است. |
| دیدن فرمان‌های توضیح‌دار بدون انتشار | `menu = app.command_menu()`؛ پیش‌نمایش محلی و بدون درخواست. |
| تغییر صریح منوی قابل مشاهده در بله | `await app.publish_command_menu()`؛ منوی خالی به‌طور پیش‌فرض تغییری نمی‌دهد. برای پاک‌کردن عمدیِ منوی خالی‌شده `clear_if_empty=True` بدهید. |
| شمارش مسیرهای ثبت‌شده بدون نام و payload | `app.route_summary().to_dict()`؛ یک تابع با دو نام فرمان، دو جایگاه ثبت است. |
| دیدن نام فرمان احتمالی، بدون اجرای شرط | `app.command_route_for(message, username="my_bot")`؛ وجود مسیر به‌معنی مجوز اجرا نیست. |
| توضیح دلیل انتخاب اولیهٔ فرمان بدون اجرای فیلتر | `app.explain_command_route(message, username="my_bot")`؛ نام نامعتبر، مقصد متفاوت یا ثبت‌نشده را مشخص می‌کند. |
| پیش‌نمایش انتخاب هندلر با ارزیابی فیلتر | `app.message_route_for(message, username="my_bot")`؛ پیام نامعتبر پیش از فیلتر `ValueError` می‌دهد. روی پیام معتبر هندلر اجرا نمی‌شود، ولی فیلتر سفارشی ممکن است اثر جانبی داشته باشد. |
| بررسی تداخل قبل از ترکیب دو Router | `app.include_conflicts(support_router)`؛ نتیجهٔ خالی یعنی تعارض ساختاری پیدا نشد، نه اینکه شرط‌ها حتماً هیچ هم‌پوشانی ندارند. |
| ساخت کلاینت با توکن | `bot = bt.Bot(token)`؛ خود توکنِ رشته‌ای، نه URL کامل. |
| گرفتن هویت خودِ بازو | `profile = await bot.get_me_user()` برای مدل `User`؛ `await bot.get_me()` برای دیکشنری خام |
| خواندن امن توکن از محیط | `bot = bt.Bot.from_env()` یا `bt.Bot.from_env("SUPPORT_BOT_TOKEN")` |
| تنظیم و خواندن نام نمایشی بازو | `await bot.set_my_name("آمار گروه")` و `await bot.get_my_name()` |
| تنظیم عکس پروفایل از روی فایل | `await bot.set_my_profile_photo(Path("logo.jpg"))` |
| پاک کردن عکس پروفایل بازو | `await bot.remove_my_profile_photo()` |
| اجازهٔ عضویت در گروه و فعال‌کردن تاپیک خصوصی | `await bot.set_my_settings(can_join_groups=True, has_topics_enabled=True)` |
| ساخت تاپیک در گفتگوی خصوصی | `await bot.create_forum_topic(chat_id, "پشتیبانی")` |
| خواندن شناسهٔ تاپیک پیام دریافتی | `message.message_thread_id` |
| تشخیص پیام سرویس ساخت تاپیک | `message.forum_topic_created` یا فیلتر `bt.filters.forum_topic_created` |
| محدود کردن هندلر به تاپیک یک گفتگو | `f.chat_id(chat_id) & f.thread_id(topic_id)` با `f = bt.filters` |
| تغییر نام تاپیک موجود | `await bot.edit_forum_topic(chat_id, thread_id, "پشتیبانی · حل شد")` |
| حذف تاپیک در گفتگوی خصوصی | `await bot.delete_forum_topic(chat_id, thread_id)` |
| تنظیم و خواندن متن معرفی بازو | `await bot.set_my_description("سلام!")` و `await bot.get_my_description()` |
| تنظیم و خواندن معرفی کوتاه پروفایل | `await bot.set_my_short_description("نمایش آمار گروه")` و `await bot.get_my_short_description()` |
| اجرای مستقل | `bt.run_polling(bot, router)` |
| تنظیم مدت انتظار polling | `bt.run_polling(bot, router, timeout=45)` |
| ادامهٔ polling از موقعیت ذخیره‌شده | `bt.run_polling(bot, router, offset_store=bt.SQLiteOffsetStore("updates.sqlite3"))` |
| ثبت خطای آپدیت همراه شناسهٔ آن | `bt.run_polling(bot, router, on_error=log_update_error)` |
| اجرا در برنامهٔ async | `await bt.start_polling(bot, router)` |
| انتظار محدود اختیاری برای ۴۲۹ هنگام دریافت | `app.run(max_rate_limit_wait=10)`؛ فقط دریافت و زمان معتبر در سقف، نه ارسال یا اجرای دوبارهٔ هندلر. |
| توضیح محلی تصمیم تلاش مجدد دریافت | `error = bt.APIError(429, 429, "synthetic", retry_after=8)`؛ `bt.explain_polling_retry(error, failures=0, max_rate_limit_wait=5)` تصمیم عدم انتظار را می‌دهد. [راهنما](updates.md) |
| دیدن موقعیت ذخیره‌شده بدون شروع دریافت | `checkpoint = await stores.offsets.inspect_checkpoint()` و بررسی `checkpoint.status` و `checkpoint.next_offset`؛ [موقعیت دریافت](updates.md) |
| شمردن رسیدهای وب‌هوک همان پروژه | `report = await stores.receipts.counts()`؛ `report.uncertain` تعداد موارد نامشخص است، نه فهرست موارد مجاز برای تکرار. |
| ثبت URL وب‌هوک | `await bot.set_webhook("https://example.com/bale")` |
| بررسی وضعیت وب‌هوک | `(await bot.get_webhook_info()).is_active`؛ جواب نامعتبر خطاست، نه وب‌هوک غیرفعال. |
| غیرفعال کردن صریح وب‌هوک | `await bot.delete_webhook()` |
| پردازش آپدیت وب‌هوک پس از احراز درخواست در میزبان | `await router.dispatch(bot, payload)` پس از تأیید منشأ درخواست و انتخاب بازوی مقصد؛ هندلر ممکن است پیام بفرستد. این متد احراز هویت یا جلوگیری از پردازش تکراری انجام نمی‌دهد. [روش امن دریافت](updates.md#webhook) |
| گرفتن فرمان | `@router.command("start")` |
| جایگزینی و خواندن منوی فرمان‌ها | `await bot.set_my_commands([{"command": "stats", "description": "تعداد اعضا"}])` یا دنبالهٔ `BotCommand`؛ خواندن: `await bot.get_my_commands()` |
| پاک کردن پیشنهادهای منوی فرمان | `await bot.delete_my_commands()` |
| ثبت چند نام برای یک فرمان | `@router.command("search", aliases=("find",))` |
| محدود کردن اجرای فرمان به یک شرط | `@router.command("settings", filter=private_admin)` |
| محدود کردن فرمان به گفتگوی مشخص | `@router.command("pin", filter=bt.filters.chat_id(group_id))` |
| خواندن متن بعد از فرمان | `message.command_args`؛ هندلر فرمان فقط خود `message` را می‌گیرد، نه یک آرگومان جدا برای متن. |
| خواندن چند آرگومان با گیومه | `parsed = message.command_tokens()`؛ عبارت `/search "آموزش پایتون" تهران` را به دو مقدار جدا می‌کند. ابتدا `parsed.ok` را بررسی کنید. |
| گرفتن عدد فارسی یا لاتین بعد از فرمان | `message.command_int_arg(minimum=1, maximum=100)`؛ عدد معتبر یا `None`. [راهنما](routing.md) |
| انتخاب زبان از متن‌های آماده | `catalog = bt.LocaleCatalog({"fa": {"hello": "سلام"}, "en": {"hello": "Hello"}}, default="fa")`؛ `catalog.text("hello", language_code="en-US")`. [راهنما](routing.md) |
| گرفتن پیام عمومی | `@router.on_message` |
| دیدن نوع رویداد در دادهٔ آزمایشی | `update.kind`؛ مثلاً `edited_message`، `unknown` یا `invalid`. این مقدار مجوز یا اصالت ورودی را ثابت نمی‌کند. |
| دریافت [ویرایش پیام](routing.md#edited-messages) | `@app.on_edited_message` یا `@router.on_edited_message(bt.filters.text)` |
| شرط فهرستی و الگوی متن | `bt.filters.any_of(*conditions)`، `bt.filters.all_of(*conditions)` یا `bt.filters.regex(r"^کد [0-9]+$")` |
| شرط منشنِ علامت‌گذاری‌شده در کپشن | `bt.filters.entity("mention", text="@example", caption=True)`؛ نوع‌های دیگر فقط در صورت حضور در دادهٔ ورودی |
| گرفتن متن دقیق یا عکس | `@router.on_message(bt.filters.text("سلام"))` یا `@router.on_message(bt.filters.photo)` |
| پذیرش دو شکل ی و ک در یک برچسب | `bt.filters.persian_text("کیک")`؛ «كيك» هم منطبق می‌شود، اما فاصله یا نویسهٔ اضافه نه. |
| شرط زبان اعلام‌شدهٔ فرستنده | `bt.filters.sender_language("fa", primary=True)`؛ زبان‌های منطقه‌ای فارسی را می‌پذیرد، زبان ناشناخته نه. |
| ترکیب شرط‌های پیام | `(f.photo \| f.video) & f.chat_type("private")` یا `f.text & ~f.sender_id(admin_id)` با `f = bt.filters` |

[اجرای ربات و وب‌هوک](updates.md) · [ترتیب هندلرها و فیلترها](filters.md)

## شروع پروژه و وضعیت گفتگو

| کار | سینتکس |
| --- | --- |
| ساخت پوشهٔ شروع با توکنِ نام‌گذاری‌شده و SQLite اختیاری | `python -m batoon init support-bot --with-test --with-sqlite --env SUPPORT_BOT_TOKEN`؛ مقدار توکن را در فرمان نگذارید. |
| کارکردن با پروژهٔ ساخته‌شده | `python -m batoon project-check support-bot --with-test` فقط چیدمان را بررسی می‌کند؛ نه کد، توکن یا اتصال به بله. |
| بررسی اختیاری فایل محلی هم‌نام `batoon` | `python -I -m batoon project-check support-bot --check-import-shadowing` با پایتون همان محیط مجازی؛ فقط دو نام ثابت، نه اجرای پروژه. [راهنما](starter-tools.md) |
| گرفتن وضعیت همان گفتگو و همان کاربر | `state = app.state_for(message)` یا `app.state_for(callback)`؛ شناسه‌ها و تعلق به همان Bot بررسی می‌شوند؛ کلید شامل تاپیک نیست. |
| خواندن یک مرحله یا مقدار وضعیت | `await state.is_stage("waiting")` یا `await state.data_value("count", default=1)`؛ صفرِ ذخیره‌شده با پیش‌فرض ۱ جایگزین نمی‌شود. |
| پاک کردن کل وضعیت فقط اگر هنوز در مرحلهٔ مشخص است | `await state.clear_if("waiting")`؛ حذف موفق: `True`، نبود رکورد یا ناهماهنگی: `False`. [جزئیات وضعیت](state-data.md) |
| تغییر مرحله در صورت انطباق مرحلهٔ فعلی | `await state.transition("collecting", "ready", data={"topic": "ارسال"})` |
| نگه‌داشتن مرحله و ادغام داده | `await state.update_data({"priority": "urgent"}, expected="ticket_open")` |
| پاک کردن فیلد موقت بدون حذف مرحله | `await state.remove_data("temporary_phone", expected="ticket_open")`؛ بقیهٔ کلیدها می‌مانند. اگر مرحله عوض شده باشد، `None` و بدون تغییر. |
| اعتبارسنجی عدد یک مرحله | `field = bt.FormField.integer(minimum=1, maximum=10, trim=True)`؛ `field.parse("۷")` نتیجهٔ محلی می‌دهد. [راهنما](state-data.md) |
| اعتبارسنجی متن یا انتخاب دقیق | `bt.FormField.text(min_length=1, max_length=80).parse("نمونه")` یا `bt.FormField.choice(["فنی", "مالی"]).parse("فنی")`؛ نتیجهٔ محلی. [راهنما](state-data.md) |
| انتخاب با شکل عربی ی و ک (اختیاری) | `bt.FormField.choice(["کیک", "چای"], persian_letters=True).parse("كيك")`؛ نتیجهٔ موفق گزینهٔ تعریف‌شده `کیک` را می‌دهد. [راهنما](state-data.md) |
| اعتبارسنجی تاریخ میلادی با ارقام فارسی | `bt.FormField.iso_date().parse("۲۰۲۶-۱۲-۲۴")`؛ نتیجهٔ موفق رشتهٔ `2026-12-24` را می‌دهد، نه تبدیل شمسی. [راهنما](state-data.md) |
| اعتبارسنجی وزن اعشاری دقیق | `bt.FormField.fixed_decimal(scale=2, minimum="0", maximum="100").parse("۱۲.۵")`؛ نتیجهٔ موفق رشتهٔ `12.50` است، بدون گرد کردن. [راهنما](state-data.md) |
| بررسی فاصلهٔ دو تاریخ میلادی | `result = bt.validate_date_range("۲۰۲۶-۱۲-۲۴", "2026-12-26", minimum_days=1, maximum_days=7)`؛ در موفقیت `result.days` برابر ۲ روز سپری‌شده است، نه شمارش دو سر بازه. [راهنما](state-data.md) |
| اعتبارسنجی همهٔ فیلدهای فرم | `form = bt.FormSchema({"quantity": bt.FormField.integer(minimum=1, maximum=10)})`؛ `result = form.validate({"quantity": "۷"})`؛ تنها اگر `result.ok` است، `result.values` را بخوانید. [راهنما](state-data.md) |
| دیدن محیط نصب بدون خواندن توکن | `python -m batoon doctor --environment-only`؛ پایتون، محیط و فرادادهٔ نصب، نه آزمون واقعی بله. |

[ابزار شروع پروژه](starter-tools.md) · [وضعیت و ادغام داده](state-data.md) · [پایش و توقف دریافت](monitoring.md)

## خواندن و ارسال پیام

| کار | سینتکس |
| --- | --- |
| خواندن متن، کپشن یا شناسهٔ گفتگو | `message.text`، `message.caption` یا `message.chat.id` |
| گرفتن منشنِ مشخص‌شده در متن یا کپشن | `message.entity_texts("mention")` و `message.entity_texts("mention", caption=True)`؛ بدون درخواست شبکه. نوع‌های دیگر فقط اگر در دادهٔ ورودی موجود باشند |
| دیدن نوع قطعه‌های معتبر | `message.entity_types()`؛ برای جای دقیق قطعه، `message.entities` یا `message.typed_caption_entities` |
| وضعیت فرستندهٔ همین پیام در گفتگو | `await message.get_sender_member()`؛ در نبود فرستندهٔ کاربرِ غیررباتِ مشخص نتیجه `None` است. این متد مبدأ فوروارد را بررسی نمی‌کند. |
| عنوان جاری یا تعداد اعضای کل گفتگو | `await message.get_chat_info()` و `await message.get_chat_members_count()`، با درخواست خواندنی به بله |
| گرفتن کاربر فرستنده یا کاربری که دکمه را زده | `message.sender` یا `callback.sender` |
| خواندن عضوهای تازه یا عضو خارج‌شده | `message.new_chat_members` یا `message.left_chat_member`. [فیلتر و تمرین آفلاین](filters.md#membership-events) |
| فیلتر پیام بر اساس مشخص بودن فرستنده | `bt.filters.has_sender` یا `~bt.filters.has_sender` |
| پاسخ به پیام ورودی | `await message.reply("سلام")` |
| نمایش وضعیت «در حال نوشتن» | `await bot.send_chat_action(chat_id, "typing")` |
| گرفتن پیام اصلی که کاربر به آن پاسخ داده | `message.reply_to_message` |
| کپی پیام به گفتگوی دیگر | `await message.copy_to(chat_id)` |
| فوروارد پیام به گفتگوی دیگر | `await message.forward_to(chat_id)` |
| دیدن مبدأ گزارش‌شدهٔ یک پیام فورواردی | `message.forward_origin`؛ ممکن است غایب یا ناقص باشد و با فرستندهٔ فعلی فرق دارد. |
| فیلتر فوروارد با پیوست | `bt.filters.forwarded & bt.filters.has_attachment`؛ مبدأ قابل خواندن و مدل رسانه، نه هویت تأییدشده یا تضمین دانلود. |
| حذف پیام در صورت داشتن مجوز | `await message.delete()` |
| سنجاق یا برداشتن سنجاق همان پیام | `await message.pin()` یا `await message.unpin()` |
| برداشتن یکی از سنجاق‌ها بر اساس زمان اولیهٔ ارسال | `await bot.unpin_latest_chat_message(chat_id)`؛ آخرین زمان سنجاق‌کردن ملاک نیست. |
| بررسی نقش و مجوز یک عضو | `await bot.get_chat_member(chat_id, user_id)` |
| گرفتن عنوان و نوع گفتگو | `await bot.get_chat(chat_id)` |
| گرفتن فهرست مدیران گفتگو | `await bot.get_chat_administrators(chat_id)` |
| گرفتن تعداد اعضای گفتگو | `await bot.get_chat_members_count(chat_id)` |
| ارسال به گفتگوی مشخص و گرفتن مدل قابل ویرایش | `await bot.send_text(chat_id, "سلام")` |
| تقسیم متن بلند بدون ارسال | `parts = bt.split_text("سلام😀", max_chars=5, max_utf8_bytes=8, max_utf16_units=5)` نتیجهٔ `("سلام", "😀")` را می‌دهد؛ پیوستن قطعات متن اصلی را برمی‌گرداند. سقف‌های بایت و UTF-16 اختیاری‌اند. |
| شمارش طول متن بدون ارسال | `metrics = bt.measure_text("سلام😀")`؛ `metrics.codepoints` برابر ۵، `metrics.utf8_bytes` برابر ۱۲ و `metrics.utf16_units` برابر ۶ است. |
| بررسی سقف دلخواه برنامه | `metrics.fits(max_codepoints=5, max_utf8_bytes=12)` برابر `True` و `metrics.fits(max_utf16_units=5)` برابر `False` است؛ این بررسی پذیرش متن در بله را تضمین نمی‌کند. |
| ارسال متن و گرفتن دیکشنری خام | `await bot.send_message(chat_id, "سلام")` |
| صدا زدن متد مستقیم بله | `await bot.call("getChat", chat_id=chat_id)` |

[مدل پیام و Update](routing.md) · [مثال خواندن متن و فرستنده](reading-message.md) · [مدیریت امن گفتگو](group-administration.md) · [کلاینت و خطاها](client.md)

## مدیریت گفتگو

| کار | سینتکس |
| --- | --- |
| تغییر عنوان یا توضیحات | `await bot.set_chat_title(chat_id, title)` یا `await bot.set_chat_description(chat_id, description)` |
| حذف عکس گفتگو | `await bot.delete_chat_photo(chat_id)` |
| برداشتن همهٔ پین‌ها بدون حذف پیام | `await bot.unpin_all_chat_messages(chat_id)` |
| مسدود کردن عضو یا رفع مسدودیت | `await bot.ban_chat_member(chat_id, user_id)` یا `await bot.unban_chat_member(chat_id, user_id)` |
| تعیین صریح مجوز مدیر | `await bot.promote_chat_member(chat_id, user_id, can_delete_messages=True)` |
| ساخت لینک دعوت | `await bot.create_chat_invite_link(chat_id)` |
| ابطال لینک مشخص یا تعویض لینک فعلی | `await bot.revoke_chat_invite_link(chat_id, invite_link)` یا `await bot.export_chat_invite_link(chat_id)` |
| خروج بازو از گفتگو | `await bot.leave_chat(chat_id)` |

[دسترسی‌ها و اثر هر عملیات](client.md#chat-admin) · [عضویت، مجوزها و لینک دعوت](client.md) · [خروج از گفتگو](client.md#leave-chat)

## دکمه و callback

| کار | سینتکس |
| --- | --- |
| دکمهٔ اجرای کاری در ربات | `bt.InlineButton.callback("راهنما", "help")` |
| دکمهٔ باز کردن لینک | `bt.InlineButton.link("بله", "https://bale.ai")` |
| دکمهٔ کپی متن | `bt.InlineButton.copy_text("کپی کد", "BATOON")` |
| دکمهٔ باز کردن مینی‌اپ | `bt.InlineButton.web_app("فروشگاه", "https://example.com/shop")` |
| دکمهٔ غیرفعال | `bt.InlineButton.disabled("ظرفیت تکمیل است")` |
| تعیین رنگ دکمه | `bt.InlineButton.callback("تأیید", "confirm", style="success")` |
| چیدن دکمه‌ها در یک ردیف | `bt.InlineKeyboard().row(button1, button2)` |
| نمایش یک صفحه از دکمه‌های اینلاین | `bt.InlineKeyboard.paginate(items, namespace="catalog-page", page=2)`؛ پیمایش را باید با هندلر callback خودتان انجام دهید. |
| چیدن فهرست سادهٔ دکمه‌های پاسخ | `bt.ReplyKeyboardMarkup.from_buttons(["راهنما", "پشتیبانی"], columns=2)` |
| رسیدگی به دکمهٔ مشخص | `@router.callback("help")` |
| ساخت دکمهٔ گروهی و خواندن مقدار آن | `bt.InlineButton.callback_group("کالا", "catalog-item", 17)` برای `catalog-item:17`؛ برای خواندن مستقل از `batoon.keyboard.callback_value(data, namespace="catalog-item")` استفاده کنید. |
| خواندن مقدار عددی دکمهٔ گروهی | `from batoon.keyboard import callback_int`؛ `callback_int("catalog:17", namespace="catalog", minimum=1, maximum=100)`؛ عدد ASCII استاندارد یا `None`. [راهنما](keyboard.md) |
| تشخیص دکمهٔ منوی قدیمی | `codec = bt.CallbackRevision("catalog", revision=2, minimum=1, maximum=3)`؛ `codec.encode(2)`، سپس `codec.decode(callback.data)`. مجوز جداست. [راهنما](keyboard.md) |
| رسیدگی به گروه دکمه‌ها | `@router.callback_group("catalog-item")` روی تابع ناهمگام دوآرگومانی `choose(callback, value)`؛ در مسیر دقیق یا عمومی فقط `callback` می‌آید. |
| رسیدگی به callback بدون مسیر اختصاصی | `@router.on_callback` |
| دیدن مسیر احتمالیِ دکمه، بدون اجرا | `app.callback_route_for("catalog-page:2")`؛ فقط نوع مسیر را می‌دهد، نه اجازهٔ کلیک. |
| پاسخ به انتخاب کاربر | `await callback.answer("راهنما")` |
| ویرایش متن پیام زیر دکمه | `await callback.message.edit_text("متن تازه")` پس از بررسی وجود پیام |
| حذف کیبورد اینلاینِ همان پیام | `await message.edit_reply_markup(None)` |
| نمایش [کیبورد پاسخ](keyboard.md#reply-keyboard) | `await message.reply("منو", reply_markup=bt.ReplyKeyboardMarkup().row("راهنما"))` |
| بازگرداندن صفحه‌کلید عادی گفتگو | `await message.reply("منو بسته شد", reply_markup=bt.ReplyKeyboardRemove())` |

[نوع‌های دکمه و گزینه‌های بیشتر بله](keyboard.md) · [تطبیق و پاسخ callback](callbacks.md)

## ارسال مخاطب و موقعیت

| کار | سینتکس |
| --- | --- |
| ارسال کارت مخاطب | `await bot.send_contact(chat_id, phone_number, "نام مخاطب")` |
| ارسال نقطهٔ ثابت روی نقشه | `await bot.send_location(chat_id, latitude, longitude)` |

[نمونه و جزئیات پارامترها](client.md#send-contact-location)

## ارسال و دانلود فایل

| کار | سینتکس |
| --- | --- |
| آپلود عکس، ویدیو یا سند از روی سیستم | `await bot.send_photo(chat_id, Path("cover.jpg"))` یا متدهای `send_video` و `send_document` |
| ارسال گروهی عکس و ویدیو | `await bot.send_media_group(chat_id, [bt.AlbumPhoto(file_id), bt.AlbumVideo(video_id)])`؛ پیش از ارسال آیتم‌ها و مسیرهای محلی بررسی می‌شوند. بعد از درخواست، با مقصد عددی همهٔ شناسه‌های گفتگوی برگشتی باید مطابق باشند. |
| عکس در همان تاپیک | `await message.answer_photo(file_id)` برای پیام تازه، یا `await message.reply_photo(file_id)` برای پاسخ به پیام ورودی. |
| فرستادن آلبوم یا استیکر از روی پیام | `await message.reply_media_group(items)` یا `await message.answer_sticker(sticker_id)`؛ روی پیام تاپیک‌دار رد می‌شوند. |
| ارسال [فایل صوتی، پیام صوتی یا انیمیشن](media.md#audio-voice-animation) | `await bot.send_audio(chat_id, audio)`، `await bot.send_voice(chat_id, voice)`، `await bot.send_animation(chat_id, animation)` |
| ارسال [استیکر](media.md#send-sticker) | `await bot.send_sticker(chat_id, sticker)` |
| ارسال دوبارهٔ فایل موجود در بله | `await bot.send_photo(chat_id, file_id)` یا متد ارسال همان نوع |
| انتخاب نسخهٔ بزرگ‌تر عکس یا نسخهٔ متناسب با ابعاد | `message.best_photo` یا `message.choose_photo(max_width=320, max_height=240)`؛ بدون شبکه |
| ویرایش کپشن رسانهٔ ارسال‌شده | `await message.edit_caption("منقضی شد", reply_markup=None)` |
| ذخیرهٔ فایل با شناسه‌اش | `await bot.download_file(file_id, "downloads/file.pdf")` |
| بررسی حجم پیش از دانلود | `info = await bot.get_file(file_id)` و سپس `info.file_size` |
| تشخیص نوع‌های رسانهٔ پیام بدون دانلود | `message.media_types`؛ مثلاً `("photo",)` حتی با چند اندازهٔ عکس؛ `()` اگر نوع قابل‌شناسایی نیست. |
| ذخیرهٔ تنها رسانهٔ قابل دانلودِ پیام | `await message.download_media(path, max_size=2_000_000)`؛ اگر چند نوع رسانه باشد، نوع را صریح انتخاب کنید. |
| ذخیرهٔ رسانهٔ یک نوع مشخص | `await message.download_photo(path)` یا `download_video`، `download_document`، `download_audio`، `download_voice`، `download_animation`، `download_sticker` |

[راهنمای ارسال و دانلود](media.md) · [نمونهٔ ربات اشتراک فایل](examples/file-links.md)

برای نام دقیق پارامترها، پیش‌فرض‌ها و خروجی‌ها، [مرجع امضای متدهای Bot](bot-api.md) را ببینید. فیلدهای مدل‌ها در [مدل‌ها و API عمومی](reference.md) آمده‌اند.
