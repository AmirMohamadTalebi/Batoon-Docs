/* Explicit examples from the documented SDK interfaces; symbolic values are explanatory. */
window.batoonCommandHelp = {
  "bt.measure_text": ["شمارش محلی code point، بایت UTF-8 و واحد UTF-16؛ بدون نگه‌داری متن یا ارسال.", "metrics = bt.measure_text(\"سلام😀\")\n# 5 code points, 12 UTF-8 bytes, 6 UTF-16 units"],
  "measure_text": ["شمارش محلی code point، بایت UTF-8 و واحد UTF-16؛ بدون نگه‌داری متن یا ارسال.", "metrics = bt.measure_text(\"سلام😀\")\n# 5 code points, 12 UTF-8 bytes, 6 UTF-16 units"],
  "TextMetrics.fits": ["بررسی همهٔ سقف‌های دلخواه؛ دست‌کم یک سقف لازم است و این بررسی حد سرویس نیست.", "metrics = bt.measure_text(\"سلام😀\")\nmetrics.fits(max_codepoints=5, max_utf8_bytes=12)  # True\nmetrics.fits(max_utf16_units=5)  # False"],
  "metrics.fits": ["بررسی همهٔ سقف‌های دلخواه؛ دست‌کم یک سقف لازم است و این بررسی حد سرویس نیست.", "metrics = bt.measure_text(\"سلام😀\")\nmetrics.fits(max_codepoints=5, max_utf8_bytes=12)  # True\nmetrics.fits(max_utf16_units=5)  # False"],
  "bt.filters.sender_language": ["تطبیق زبان اعلام‌شدهٔ فرستنده؛ با primary فقط بخش اصلی زبان بررسی می‌شود، نه هویت یا مجوز.", "condition = bt.filters.sender_language(\"fa\", primary=True)"],
  "filters.sender_language": ["تطبیق زبان اعلام‌شدهٔ فرستنده؛ با primary فقط بخش اصلی زبان بررسی می‌شود، نه هویت یا مجوز.", "condition = bt.filters.sender_language(\"fa\", primary=True)"],
  "sender_language": ["تطبیق زبان اعلام‌شدهٔ فرستنده؛ با primary فقط بخش اصلی زبان بررسی می‌شود، نه هویت یا مجوز.", "condition = bt.filters.sender_language(\"fa\", primary=True)"],
  "bt.split_text": ["تقسیم متن بدون حذف نویسه، با سقف نویسه و سقف‌های اختیاری بایت و UTF-16؛ بدون ارسال.", "parts = bt.split_text(\"سلام😀\", max_chars=5, max_utf8_bytes=8, max_utf16_units=5)\n# (\"سلام\", \"😀\")"],
  "split_text": ["تقسیم متن بدون حذف نویسه، با سقف نویسه و سقف‌های اختیاری بایت و UTF-16؛ بدون ارسال.", "parts = bt.split_text(\"سلام😀\", max_chars=5, max_utf8_bytes=8, max_utf16_units=5)\n# (\"سلام\", \"😀\")"],
  "bt.filters.persian_text": ["تطبیق کل متن با معادل‌سازی فقط دو شکل ی و ک، بدون تغییر متن اصلی یا تأیید مجوز.", "condition = bt.filters.persian_text(\"کیک\")"],
  "filters.persian_text": ["تطبیق کل متن با معادل‌سازی فقط دو شکل ی و ک، بدون تغییر متن اصلی یا تأیید مجوز.", "condition = bt.filters.persian_text(\"کیک\")"],
  "persian_text": ["تطبیق کل متن با معادل‌سازی فقط دو شکل ی و ک، بدون تغییر متن اصلی یا تأیید مجوز.", "condition = bt.filters.persian_text(\"کیک\")"],
  "Message.command_tokens": ["جدا کردن آرگومان‌های گیومه‌دار بدون اجرای کد؛ ابتدا معتبر بودن نتیجه را بررسی کنید.", "parsed = message.command_tokens()\nif parsed.ok:\n    print(len(parsed.tokens or ()))"],
  "message.command_tokens": ["جدا کردن آرگومان‌های گیومه‌دار بدون اجرای کد؛ ابتدا معتبر بودن نتیجه را بررسی کنید.", "parsed = message.command_tokens()\nif parsed.ok:\n    print(len(parsed.tokens or ()))"],
  "command_tokens": ["جدا کردن آرگومان‌های گیومه‌دار بدون اجرای کد؛ ابتدا معتبر بودن نتیجه را بررسی کنید.", "parsed = message.command_tokens()\nif parsed.ok:\n    print(len(parsed.tokens or ()))"],
  "Message.command_int_arg": ["خواندن آرگومان عددی فرمان با رقم‌های ده‌دهی؛ انتخاب مسیر و مجوز جداست", "number = message.command_int_arg(minimum=1, maximum=10)"],
  "message.command_int_arg": ["خواندن آرگومان عددی فرمان با رقم‌های ده‌دهی؛ انتخاب مسیر و مجوز جداست", "number = message.command_int_arg(minimum=1, maximum=10)"],
  "command_int_arg": ["خواندن آرگومان عددی فرمان با رقم‌های ده‌دهی؛ انتخاب مسیر و مجوز جداست", "number = message.command_int_arg(minimum=1, maximum=10)"],
  "callback_int": ["خواندن عدد صحیح استاندارد ASCII از دادهٔ کامل دکمه، در بازهٔ تعیین‌شده", "from batoon.keyboard import callback_int\npage = callback_int(callback.data, namespace=\"pages\", minimum=1, maximum=5)"],
  "batoon.keyboard.callback_int": ["خواندن عدد صحیح استاندارد ASCII از دادهٔ کامل دکمه، در بازهٔ تعیین‌شده", "from batoon.keyboard import callback_int\npage = callback_int(callback.data, namespace=\"pages\", minimum=1, maximum=5)"],
  "LocaleCatalog": ["ساخت کاتالوگ متن‌های از پیش نوشته‌شده با زبان پیش‌فرض؛ بدون ترجمه", "catalog = bt.LocaleCatalog({\"fa\": {\"hello\": \"سلام\"}, \"en\": {\"hello\": \"Hello\"}}, default=\"fa\")"],
  "LocaleCatalog.text": ["انتخاب متنِ کلید از زبان دقیق، زبان اصلی یا پیش‌فرض؛ زبان را خودتان بدهید", "text = catalog.text(\"hello\", language_code=\"en-US\")"],
  "FormField.integer": ["تعریف عدد صحیح در بازهٔ بسته؛ رقم فارسی/لاتین مجاز و trim اختیاری", "quantity = bt.FormField.integer(minimum=1, maximum=10, trim=True)"],
  "FormField.text": ["تعریف طول متن برحسب نویسه؛ حذف فاصله‌های دو سر فقط با trim=True", "note = bt.FormField.text(min_length=1, max_length=100, trim=True)"],
  "FormField.choice": ["انتخاب دقیق؛ با persian_letters فقط شکل عربی ی و ک هم معادل است و نتیجه همان گزینهٔ تعریف‌شده است.", "field = bt.FormField.choice([\"کیک\", \"چای\"], persian_letters=True)\nfield.parse(\"كيك\").value  # \"کیک\""],
  "FormField.iso_date": ["اعتبارسنجی تاریخ میلادی YYYY-MM-DD با ارقام فارسی و خروجی ASCII؛ بدون تبدیل تقویم.", "field = bt.FormField.iso_date()\nfield.parse(\"۲۰۲۶-۱۲-۲۴\").value  # 2026-12-24"],
  "FormField.fixed_decimal": ["عدد اعشاری دقیق با کران بسته و تعداد اعشار ثابت؛ بدون گرد کردن یا float.", "field = bt.FormField.fixed_decimal(scale=2, minimum=\"0\", maximum=\"100\")\nfield.parse(\"۱۲.۵\").value  # \"12.50\""],
  "bt.validate_date_range": ["بررسی محلی ترتیب دو تاریخ میلادی و فاصلهٔ سپری‌شده با کران بسته؛ بدون رزرو یا تبدیل تقویم.", "result = bt.validate_date_range(\"۲۰۲۶-۱۲-۲۴\", \"2026-12-26\", minimum_days=1, maximum_days=7)\n# result.ok is True; result.days == 2"],
  "validate_date_range": ["بررسی محلی ترتیب دو تاریخ میلادی و فاصلهٔ سپری‌شده با کران بسته؛ بدون رزرو یا تبدیل تقویم.", "result = bt.validate_date_range(\"۲۰۲۶-۱۲-۲۴\", \"2026-12-26\", minimum_days=1, maximum_days=7)\n# result.ok is True; result.days == 2"],
  "FormField.parse": ["بررسی یک متن ورودی؛ در صورت موفقیت value و در غیر این صورت reason", "result = quantity.parse(message.text)\nif result.ok:\n    value = result.value"],
  "FormSchema": ["تعریف مجموعهٔ فیلدهای الزامی؛ بدون ذخیره یا اجرای خودکار مراحل فرم", "schema = bt.FormSchema({\"quantity\": bt.FormField.integer(minimum=1, maximum=10)})"],
  "FormSchema.validate": ["بررسی همهٔ فیلدها؛ values فقط پس از اعتبار کامل در دسترس است", "result = schema.validate({\"quantity\": \"۲\"})\nif result.ok:\n    values = result.values"],
  "CallbackRevision": ["تعریف نسخه و بازهٔ شناسهٔ منو به انتخاب برنامه؛ نه مجوز یا امضای دکمه", "menu = bt.CallbackRevision(\"catalog\", revision=7, minimum=1, maximum=10)"],
  "CallbackRevision.encode": ["ساخت دادهٔ کامل دکمه شامل نام گروه، نسخه و شناسه", "button = bt.InlineButton.callback(\"کالا\", menu.encode(3))"],
  "CallbackRevision.decode": ["تفکیک دادهٔ بدشکل، نسخهٔ متفاوت و شناسهٔ خارج از بازه؛ مجوز جداست", "result = menu.decode(callback.data)\nif result.ok:\n    item_id = result.value"],
  "App.from_env": ["ساخت App از متغیر محیطی", "app = bt.App.from_env()"],
  "message.answer": ["ارسال پیام جداگانه به همان گفتگو", "await message.answer(\"سلام\")"],
  "callback.answer": ["پاسخ کوتاه به کلیک کاربر", "await callback.answer(\"راهنما\")"],
  "message.chat_id": ["شناسهٔ گفتگوی همین پیام", "chat_id = message.chat_id"],
  "InlineKeyboard.from_buttons": ["ساخت چند ردیف دکمهٔ اینلاین", "bt.InlineKeyboard.from_buttons([button1, button2], columns=2)"],
  "message.send_chat_action": ["نمایش وضعیت در گفتگوی بدون تاپیک", "await message.send_chat_action(\"typing\")"],
  "SQLiteStateStore.peek": ["خواندن وضعیت موجود بدون ایجاد فایل یا جدول", "previous = await store.peek(chat_id, user_id)"],
  "message.message_thread_id": ["شناسهٔ تاپیک یا None", "topic_id = message.message_thread_id"],
  "from_env": [
    "ساخت Bot از متغیر محیطی؛ بدون نوشتن توکن در کد",
    "bot = bt.Bot.from_env()"
  ],
  "run": [
    "ساخت و اجرای سادهٔ بازو",
    "app.run()"
  ],
  "command": [
    "ثبت فرمان با تابع ناهمگام",
    "@app.command(\"help\")\nasync def help_message(message):\n    await message.reply(\"راهنما\")"
  ],
  "command_menu": [
    "دیدن فرمان‌های توضیح‌دار بدون انتشار",
    "menu = app.command_menu()"
  ],
  "publish_command_menu": [
    "تغییر صریح منوی قابل مشاهده در بله",
    "await app.publish_command_menu()"
  ],
  "route_summary": [
    "شمارش مسیرهای ثبت‌شده بدون نام و payload",
    "app.route_summary().to_dict()"
  ],
  "explain_command_route": [
    "دلیل انتخاب اولیهٔ فرمان را بدون اجرای فیلتر یا هندلر نشان می‌دهد؛ مسیر نهایی یا مجوز را تأیید نمی‌کند.",
    "report = app.explain_command_route(message, username=\"my_bot\")\nprint(report.reason)"
  ],
  "command_route_for": [
    "دیدن نام فرمان احتمالی، بدون اجرای شرط",
    "app.command_route_for(message, username=\"my_bot\")"
  ],
  "message_route_for": [
    "پیش‌نمایش انتخاب هندلر با ارزیابی فیلتر",
    "app.message_route_for(message, username=\"my_bot\")"
  ],
  "include_conflicts": [
    "بررسی تداخل قبل از ترکیب دو Router",
    "app.include_conflicts(support_router)"
  ],
  "Bot": [
    "ساخت کلاینت با توکن",
    "bot = bt.Bot(token)"
  ],
  "get_me_user": [
    "گرفتن هویت خودِ بازو",
    "profile = await bot.get_me_user()"
  ],
  "get_me": [
    "گرفتن هویت خودِ بازو",
    "await bot.get_me()"
  ],
  "set_my_name": [
    "تنظیم و خواندن نام نمایشی بازو",
    "await bot.set_my_name(\"آمار گروه\")"
  ],
  "get_my_name": [
    "تنظیم و خواندن نام نمایشی بازو",
    "await bot.get_my_name()"
  ],
  "set_my_profile_photo": [
    "تنظیم عکس پروفایل از روی فایل",
    "await bot.set_my_profile_photo(Path(\"logo.jpg\"))"
  ],
  "remove_my_profile_photo": [
    "پاک کردن عکس پروفایل بازو",
    "await bot.remove_my_profile_photo()"
  ],
  "set_my_settings": [
    "اجازهٔ عضویت در گروه و فعال‌کردن تاپیک خصوصی",
    "await bot.set_my_settings(can_join_groups=True, has_topics_enabled=True)"
  ],
  "create_forum_topic": [
    "ساخت تاپیک در گفتگوی خصوصی",
    "await bot.create_forum_topic(chat_id, \"پشتیبانی\")"
  ],
  "chat_id": [
    "محدود کردن هندلر به تاپیک یک گفتگو",
    "f.chat_id(chat_id) & f.thread_id(topic_id)"
  ],
  "edit_forum_topic": [
    "تغییر نام تاپیک موجود",
    "await bot.edit_forum_topic(chat_id, thread_id, \"پشتیبانی · حل شد\")"
  ],
  "delete_forum_topic": [
    "حذف تاپیک در گفتگوی خصوصی",
    "await bot.delete_forum_topic(chat_id, thread_id)"
  ],
  "set_my_description": [
    "تنظیم و خواندن متن معرفی بازو",
    "await bot.set_my_description(\"سلام!\")"
  ],
  "get_my_description": [
    "تنظیم و خواندن متن معرفی بازو",
    "await bot.get_my_description()"
  ],
  "set_my_short_description": [
    "تنظیم و خواندن معرفی کوتاه پروفایل",
    "await bot.set_my_short_description(\"نمایش آمار گروه\")"
  ],
  "get_my_short_description": [
    "تنظیم و خواندن معرفی کوتاه پروفایل",
    "await bot.get_my_short_description()"
  ],
  "run_polling": [
    "اجرای مستقل",
    "bt.run_polling(bot, router)"
  ],
  "bt.explain_polling_retry": ["توضیح محلی تصمیم تلاش مجدد getUpdates؛ بدون انتظار یا درخواست واقعی.", "error = bt.APIError(429, 429, \"synthetic\", retry_after=8)\ndecision = bt.explain_polling_retry(error, failures=0, max_rate_limit_wait=5)\n# decision.will_retry is False"],
  "explain_polling_retry": ["توضیح محلی تصمیم تلاش مجدد getUpdates؛ بدون انتظار یا درخواست واقعی.", "error = bt.APIError(429, 429, \"synthetic\", retry_after=8)\ndecision = bt.explain_polling_retry(error, failures=0, max_rate_limit_wait=5)\n# decision.will_retry is False"],
  "start_polling": [
    "اجرا در برنامهٔ async",
    "await bt.start_polling(bot, router)"
  ],
  "inspect_checkpoint": [
    "دیدن موقعیت ذخیره‌شده بدون شروع دریافت",
    "checkpoint = await stores.offsets.inspect_checkpoint()"
  ],
  "counts": [
    "شمردن رسیدهای وب‌هوک همان پروژه",
    "report = await stores.receipts.counts()"
  ],
  "set_webhook": [
    "ثبت URL وب‌هوک",
    "await bot.set_webhook(\"https://example.com/bale\")"
  ],
  "get_webhook_info": [
    "بررسی وضعیت وب‌هوک",
    "(await bot.get_webhook_info()).is_active"
  ],
  "delete_webhook": [
    "غیرفعال کردن صریح وب‌هوک",
    "await bot.delete_webhook()"
  ],
  "dispatch": [
    "پردازش آپدیت وب‌هوک پس از احراز درخواست در میزبان",
    "await router.dispatch(bot, payload)"
  ],
  "set_my_commands": [
    "جایگزینی و خواندن منوی فرمان‌ها",
    "await bot.set_my_commands([{\"command\": \"stats\", \"description\": \"تعداد اعضا\"}])"
  ],
  "get_my_commands": [
    "جایگزینی و خواندن منوی فرمان‌ها",
    "await bot.get_my_commands()"
  ],
  "delete_my_commands": [
    "پاک کردن پیشنهادهای منوی فرمان",
    "await bot.delete_my_commands()"
  ],
  "on_edited_message": [
    "ثبت هندلر مستقل برای پیام ویرایش‌شده",
    "@router.on_edited_message\nasync def edited(message):\n    pass"
  ],
  "any_of": [
    "شرط فهرستی و الگوی متن",
    "bt.filters.any_of(*conditions)"
  ],
  "all_of": [
    "شرط فهرستی و الگوی متن",
    "bt.filters.all_of(*conditions)"
  ],
  "regex": [
    "شرط فهرستی و الگوی متن",
    "bt.filters.regex(r\"^کد [0-9]+$\")"
  ],
  "entity": [
    "شرط منشنِ علامت‌گذاری‌شده در کپشن",
    "bt.filters.entity(\"mention\", text=\"@example\", caption=True)"
  ],
  "on_message": [
    "ثبت هندلر عمومی پیام",
    "@router.on_message\nasync def echo(message):\n    if message.text:\n        await message.reply(message.text)"
  ],
  "chat_type": [
    "ترکیب شرط‌های پیام",
    "(f.photo | f.video) & f.chat_type(\"private\")"
  ],
  "sender_id": [
    "ترکیب شرط‌های پیام",
    "f.text & ~f.sender_id(admin_id)"
  ],
  "state_for": [
    "اتصال محلی وضعیت به همان گفتگو و کاربر",
    "state = app.state_for(message)"
  ],
  "is_stage": [
    "خواندن یک مرحله یا مقدار وضعیت",
    "await state.is_stage(\"waiting\")"
  ],
  "data_value": [
    "خواندن یک مرحله یا مقدار وضعیت",
    "await state.data_value(\"count\", default=1)"
  ],
  "clear_if": [
    "پاک کردن کل وضعیت فقط اگر هنوز در مرحلهٔ مشخص است",
    "await state.clear_if(\"waiting\")"
  ],
  "transition": [
    "تغییر مرحله در صورت انطباق مرحلهٔ فعلی",
    "await state.transition(\"collecting\", \"ready\", data={\"topic\": \"ارسال\"})"
  ],
  "update_data": [
    "نگه‌داشتن مرحله و ادغام داده",
    "await state.update_data({\"priority\": \"urgent\"}, expected=\"ticket_open\")"
  ],
  "remove_data": [
    "پاک کردن فیلد موقت بدون حذف مرحله",
    "await state.remove_data(\"temporary_phone\", expected=\"ticket_open\")"
  ],
  "entity_texts": [
    "گرفتن منشنِ مشخص‌شده در متن یا کپشن",
    "message.entity_texts(\"mention\")"
  ],
  "entity_types": [
    "دیدن نوع قطعه‌های معتبر",
    "message.entity_types()"
  ],
  "get_sender_member": [
    "وضعیت فرستندهٔ همین پیام در گفتگو",
    "await message.get_sender_member()"
  ],
  "get_chat_info": [
    "عنوان جاری یا تعداد اعضای کل گفتگو",
    "await message.get_chat_info()"
  ],
  "get_chat_members_count": [
    "عنوان جاری یا تعداد اعضای کل گفتگو",
    "await message.get_chat_members_count()"
  ],
  "reply": [
    "پاسخ به پیام ورودی",
    "await message.reply(\"سلام\")"
  ],
  "send_chat_action": [
    "نمایش وضعیت موقت تایپ در گفتگو",
    "await bot.send_chat_action(chat_id, \"typing\")"
  ],
  "copy_to": [
    "کپی پیام به گفتگوی دیگر",
    "await message.copy_to(chat_id)"
  ],
  "forward_to": [
    "فوروارد پیام به گفتگوی دیگر",
    "await message.forward_to(chat_id)"
  ],
  "delete": [
    "حذف پیام در صورت داشتن مجوز",
    "await message.delete()"
  ],
  "pin": [
    "سنجاق یا برداشتن سنجاق همان پیام",
    "await message.pin()"
  ],
  "unpin": [
    "سنجاق یا برداشتن سنجاق همان پیام",
    "await message.unpin()"
  ],
  "unpin_latest_chat_message": [
    "برداشتن یکی از سنجاق‌ها بر اساس زمان اولیهٔ ارسال",
    "await bot.unpin_latest_chat_message(chat_id)"
  ],
  "get_chat_member": [
    "بررسی نقش و مجوز یک عضو",
    "await bot.get_chat_member(chat_id, user_id)"
  ],
  "get_chat": [
    "گرفتن عنوان و نوع گفتگو",
    "await bot.get_chat(chat_id)"
  ],
  "get_chat_administrators": [
    "گرفتن فهرست مدیران گفتگو",
    "await bot.get_chat_administrators(chat_id)"
  ],
  "send_text": [
    "ارسال به گفتگوی مشخص و گرفتن مدل قابل ویرایش",
    "await bot.send_text(chat_id, \"سلام\")"
  ],
  "send_message": [
    "ارسال متن و گرفتن دیکشنری خام",
    "await bot.send_message(chat_id, \"سلام\")"
  ],
  "call": [
    "صدا زدن متد مستقیم بله",
    "await bot.call(\"getChat\", chat_id=chat_id)"
  ],
  "set_chat_title": [
    "تغییر عنوان یا توضیحات",
    "await bot.set_chat_title(chat_id, title)"
  ],
  "set_chat_description": [
    "تغییر عنوان یا توضیحات",
    "await bot.set_chat_description(chat_id, description)"
  ],
  "delete_chat_photo": [
    "حذف عکس گفتگو",
    "await bot.delete_chat_photo(chat_id)"
  ],
  "unpin_all_chat_messages": [
    "برداشتن همهٔ پین‌ها بدون حذف پیام",
    "await bot.unpin_all_chat_messages(chat_id)"
  ],
  "ban_chat_member": [
    "مسدود کردن عضو یا رفع مسدودیت",
    "await bot.ban_chat_member(chat_id, user_id)"
  ],
  "unban_chat_member": [
    "مسدود کردن عضو یا رفع مسدودیت",
    "await bot.unban_chat_member(chat_id, user_id)"
  ],
  "promote_chat_member": [
    "تعیین صریح مجوز مدیر",
    "await bot.promote_chat_member(chat_id, user_id, can_delete_messages=True)"
  ],
  "create_chat_invite_link": [
    "ساخت لینک دعوت",
    "await bot.create_chat_invite_link(chat_id)"
  ],
  "revoke_chat_invite_link": [
    "ابطال لینک مشخص یا تعویض لینک فعلی",
    "await bot.revoke_chat_invite_link(chat_id, invite_link)"
  ],
  "export_chat_invite_link": [
    "ابطال لینک مشخص یا تعویض لینک فعلی",
    "await bot.export_chat_invite_link(chat_id)"
  ],
  "leave_chat": [
    "خروج بازو از گفتگو",
    "await bot.leave_chat(chat_id)"
  ],
  "callback": [
    "ساخت دکمه، با ثبت هندلر جداگانه",
    "bt.InlineButton.callback(\"راهنما\", \"help\")"
  ],
  "link": [
    "دکمهٔ باز کردن لینک",
    "bt.InlineButton.link(\"بله\", \"https://bale.ai\")"
  ],
  "copy_text": [
    "دکمهٔ کپی متن",
    "bt.InlineButton.copy_text(\"کپی کد\", \"BATOON\")"
  ],
  "web_app": [
    "دکمهٔ باز کردن مینی‌اپ",
    "bt.InlineButton.web_app(\"فروشگاه\", \"https://example.com/shop\")"
  ],
  "disabled": [
    "دکمهٔ غیرفعال",
    "bt.InlineButton.disabled(\"ظرفیت تکمیل است\")"
  ],
  "InlineKeyboard": [
    "ساخت کیبورد اینلاین",
    "keyboard = bt.InlineKeyboard(row)"
  ],
  "paginate": [
    "نمایش یک صفحه از دکمه‌های اینلاین",
    "bt.InlineKeyboard.paginate(items, namespace=\"catalog-page\", page=2)"
  ],
  "from_buttons": [
    "چیدن فهرست سادهٔ دکمه‌های پاسخ",
    "bt.ReplyKeyboardMarkup.from_buttons([\"راهنما\", \"پشتیبانی\"], columns=2)"
  ],
  "callback_group": [
    "ساخت دکمه با دادهٔ گروهی؛ هندلر گروه جداگانه ثبت می‌شود",
    "bt.InlineButton.callback_group(\"کالا\", \"catalog-item\", 17)"
  ],
  "callback_value": [
    "ساخت دکمهٔ گروهی و خواندن مقدار آن",
    "batoon.keyboard.callback_value(data, namespace=\"catalog-item\")"
  ],
  "choose": [
    "رسیدگی به گروه دکمه‌ها",
    "choose(callback, value)"
  ],
  "callback_route_for": [
    "دیدن مسیر احتمالیِ دکمه، بدون اجرا",
    "app.callback_route_for(\"catalog-page:2\")"
  ],
  "answer": [
    "پاسخ به انتخاب کاربر",
    "await callback.answer(\"راهنما\")"
  ],
  "edit_text": [
    "ویرایش متن پیام مجاز و قابل ویرایش",
    "await message.edit_text(\"متن تازه\")"
  ],
  "edit_reply_markup": [
    "حذف کیبورد اینلاینِ همان پیام",
    "await message.edit_reply_markup(None)"
  ],
  "send_contact": [
    "ارسال کارت مخاطب",
    "await bot.send_contact(chat_id, phone_number, \"نام مخاطب\")"
  ],
  "send_location": [
    "ارسال نقطهٔ ثابت روی نقشه",
    "await bot.send_location(chat_id, latitude, longitude)"
  ],
  "send_photo": [
    "آپلود عکس، ویدیو یا سند از روی سیستم",
    "await bot.send_photo(chat_id, Path(\"cover.jpg\"))"
  ],
  "send_media_group": [
    "ارسال گروهی عکس و ویدیو",
    "await bot.send_media_group(chat_id, [bt.AlbumPhoto(file_id), bt.AlbumVideo(video_id)])"
  ],
  "answer_photo": [
    "ارسال رسانه یا کارت به مقصد همان پیام؛ محدودیت هر نوع در جدول مرجع",
    "await message.answer_photo(file_id)"
  ],
  "reply_photo": [
    "ارسال رسانه یا کارت به مقصد همان پیام؛ محدودیت هر نوع در جدول مرجع",
    "await message.reply_photo(file_id)"
  ],
  "reply_media_group": [
    "ارسال رسانه یا کارت به مقصد همان پیام؛ محدودیت هر نوع در جدول مرجع",
    "await message.reply_media_group(items)"
  ],
  "answer_sticker": [
    "ارسال رسانه یا کارت به مقصد همان پیام؛ محدودیت هر نوع در جدول مرجع",
    "await message.answer_sticker(sticker_id)"
  ],
  "send_audio": [
    "ارسال فایل صوتی، پیام صوتی یا انیمیشن",
    "await bot.send_audio(chat_id, audio)"
  ],
  "send_voice": [
    "ارسال فایل صوتی، پیام صوتی یا انیمیشن",
    "await bot.send_voice(chat_id, voice)"
  ],
  "send_animation": [
    "ارسال فایل صوتی، پیام صوتی یا انیمیشن",
    "await bot.send_animation(chat_id, animation)"
  ],
  "send_sticker": [
    "ارسال استیکر",
    "await bot.send_sticker(chat_id, sticker)"
  ],
  "choose_photo": [
    "انتخاب نسخهٔ بزرگ‌تر عکس یا نسخهٔ متناسب با ابعاد",
    "message.choose_photo(max_width=320, max_height=240)"
  ],
  "edit_caption": [
    "ویرایش کپشن رسانهٔ ارسال‌شده",
    "await message.edit_caption(\"منقضی شد\", reply_markup=None)"
  ],
  "download_file": [
    "ذخیرهٔ فایل با شناسه‌اش",
    "await bot.download_file(file_id, \"downloads/file.pdf\")"
  ],
  "get_file": [
    "بررسی حجم پیش از دانلود",
    "info = await bot.get_file(file_id)"
  ],
  "download_media": [
    "ذخیرهٔ تنها رسانهٔ قابل دانلودِ پیام",
    "await message.download_media(path, max_size=2_000_000)"
  ],
  "download_photo": [
    "ذخیرهٔ رسانهٔ یک نوع مشخص",
    "await message.download_photo(path)"
  ],
  "get_updates": [
    "دریافت یک دسته رویداد؛ نه هم‌زمان با polling همان بازو",
    "updates = await bot.get_updates(limit=10)"
  ],
  "forward_message": [
    "فوروارد پیام موجود به گفتگوی مجاز",
    "await bot.forward_message(chat_id, from_chat_id, message_id)"
  ],
  "copy_message": [
    "کپی پیام موجود؛ شناسهٔ پیام تازه را برمی‌گرداند",
    "new_id = await bot.copy_message(chat_id, from_chat_id, message_id)"
  ],
  "delete_message": [
    "حذف پیام مشخص با مجوز کافی",
    "await bot.delete_message(chat_id, message_id)"
  ],
  "pin_chat_message": [
    "سنجاق پیام مشخص در گفتگو",
    "await bot.pin_chat_message(chat_id, message_id)"
  ],
  "unpin_chat_message": [
    "برداشتن سنجاق یک پیام مشخص",
    "await bot.unpin_chat_message(chat_id, message_id)"
  ],
  "ask_review": [
    "درخواست نمایش فرم ثبت نظر؛ نه ثبت خود نظر",
    "await bot.ask_review(user_id, delay_seconds=10)"
  ],
  "send_video": [
    "ارسال ویدیو با فایل محلی یا شناسهٔ معتبر",
    "await bot.send_video(chat_id, video_id)"
  ],
  "send_document": [
    "ارسال سند با فایل محلی یا شناسهٔ معتبر",
    "await bot.send_document(chat_id, file_id)"
  ],
  "upload_sticker_file": [
    "آپلود فایل محلی برای بستهٔ استیکر؛ خروجی خام",
    "await bot.upload_sticker_file(user_id, Path(\"sticker.webp\"))"
  ],
  "create_new_sticker_set": [
    "ساخت بسته با فهرست InputSticker معتبر و مقادیر تأییدشده",
    "await bot.create_new_sticker_set(user_id, name, title, stickers)"
  ],
  "add_sticker_to_set": [
    "افزودن InputSticker معتبر به بسته",
    "await bot.add_sticker_to_set(user_id, name, sticker)"
  ],
  "send_invoice": [
    "ارسال صورتحساب با داده‌های پرداخت تأییدشده",
    "await bot.send_invoice(chat_id, title=title, description=description, payload=payload, provider_token=provider_token, prices=prices)"
  ],
  "create_invoice_link": [
    "ساخت لینک صورتحساب با داده‌های تأییدشده",
    "await bot.create_invoice_link(title=title, description=description, payload=payload, provider_token=provider_token, prices=prices)"
  ],
  "answer_pre_checkout_query": [
    "اعلام تصمیم صریح برنامه؛ رد پرداخت به عنوان نمونه",
    "await bot.answer_pre_checkout_query(query_id, ok=False, error_message=\"سفارش موجود نیست\")"
  ],
  "inquire_transaction": [
    "استعلام خواندنی تراکنش",
    "transaction = await bot.inquire_transaction(transaction_id)"
  ],
  "aclose": [
    "بستن کلاینت HTTP متعلق به Bot",
    "await bot.aclose()"
  ],
  "peek": [
    "خواندن وضعیت موجود بدون ایجاد فایل یا جدول",
    "previous = await state.peek()"
  ],
  "current_stage": [
    "خواندن نام مرحلهٔ ذخیره‌شده یا None",
    "stage = await state.current_stage()"
  ],
  "is_any_stage": [
    "مقایسهٔ مرحله با چند نام",
    "if await state.is_any_stage(\"waiting\", \"ready\"): ..."
  ],
  "data_values": [
    "خواندن چند کلید سطح اول در یک نوبت",
    "values = await state.data_values(\"count\", \"topic\")"
  ],
  "has_data_key": [
    "بررسی وجود کلید حتی اگر مقدار آن None باشد",
    "found = await state.has_data_key(\"count\")"
  ],
  "start_if_missing": [
    "شروع اتمی گفتگو فقط اگر رکورد وجود نداشته باشد",
    "created = await state.start_if_missing(\"waiting\")"
  ],
  "describe_routes": [
    "مشاهدهٔ ساختار مسیرها بدون اجرای آنها",
    "manifest = router.describe_routes()"
  ],
  "include_router": [
    "افزودن روتر بدون تغییر مسیرهای مبدأ",
    "app.include_router(support_router)"
  ],
  "parse_update": [
    "اعتبارسنجی محلی شکل آپدیت؛ نه احراز منشأ",
    "update = app.parse_update(payload)"
  ],
  "ProjectStores.sqlite": [
    "ساخت ذخیره‌سازهای صریح پروژه",
    "stores = bt.ProjectStores.sqlite(\"support.db\", project_key=\"support\")"
  ],
  "MemoryStateStore": [
    "ساخت حافظهٔ موقت وضعیت",
    "store = bt.MemoryStateStore()"
  ],
  "SQLiteStateStore": [
    "ساخت ذخیره‌ساز پایدار با کلید پروژه",
    "store = bt.SQLiteStateStore(\"state.db\", project_key=\"support\")"
  ],
  "SQLiteOffsetStore": [
    "ذخیرهٔ موقعیت دریافت polling",
    "store = bt.SQLiteOffsetStore(\"updates.db\")"
  ],
  "InlineRow": [
    "ساخت ردیف دکمهٔ اینلاین",
    "row = bt.InlineRow(button1, button2)"
  ],
  "ReplyKeyboardMarkup": [
    "ساخت کیبورد پاسخ",
    "keyboard = bt.ReplyKeyboardMarkup().row(\"راهنما\")"
  ],
  "KeyboardButton": [
    "ساخت دکمهٔ پاسخ متنی",
    "button = bt.KeyboardButton(\"راهنما\")"
  ],
  "ReplyKeyboardRemove": [
    "بازگرداندن صفحه‌کلید عادی",
    "await message.reply(\"بسته شد\", reply_markup=bt.ReplyKeyboardRemove())"
  ],
  "copy": [
    "ساخت نسخهٔ مستقل کیبورد",
    "other = keyboard.copy()"
  ],
  "InlineButton.to_dict": [
    "تبدیل یک دکمهٔ اینلاین به دادهٔ قابل ارسال، بدون درخواست شبکه",
    "button = bt.InlineButton.callback(\"راهنما\", \"help\")\ndata = button.to_dict()"
  ],
  "to_dict": [
    "تبدیل کیبورد به دیکشنری مستقل",
    "data = keyboard.to_dict()"
  ],
  "capabilities": [
    "خواندن فهرست محلی قابلیت‌های تعریف گردش‌کار",
    "info = bt.WorkflowSpec.capabilities()"
  ],
  "ActionSpec": [
    "تعریف پاسخ متنی پیشنهادی بدون ارسال",
    "action = bt.ActionSpec.reply_text(\"سلام\")"
  ],
  "FilterSpec": [
    "ساخت تعریف محلی شرط متن",
    "condition = bt.FilterSpec.text_exact(\"سلام\")"
  ],
  "getUpdates": [
    "دریافت یک دسته رویداد؛ نه هم‌زمان با polling همان بازو",
    "updates = await bot.get_updates(limit=10)"
  ],
  "setWebhook": [
    "ثبت نشانی HTTPS پس از آماده‌سازی سرویس وب",
    "await bot.set_webhook(\"https://example.com/bale\")"
  ],
  "deleteWebhook": [
    "غیرفعال کردن صریح وب‌هوک",
    "await bot.delete_webhook()"
  ],
  "getWebhookInfo": [
    "بررسی وضعیت وب‌هوک",
    "(await bot.get_webhook_info()).is_active"
  ],
  "sendMessage": [
    "ارسال متن و گرفتن دیکشنری خام",
    "await bot.send_message(chat_id, \"سلام\")"
  ],
  "forwardMessage": [
    "فوروارد پیام موجود به گفتگوی مجاز",
    "await bot.forward_message(chat_id, from_chat_id, message_id)"
  ],
  "copyMessage": [
    "کپی پیام موجود؛ شناسهٔ پیام تازه را برمی‌گرداند",
    "new_id = await bot.copy_message(chat_id, from_chat_id, message_id)"
  ],
  "editMessageText": [
    "ویرایش متن پیام مجاز و قابل ویرایش",
    "await message.edit_text(\"متن تازه\")"
  ],
  "editMessageCaption": [
    "ویرایش کپشن رسانهٔ ارسال‌شده",
    "await message.edit_caption(\"منقضی شد\", reply_markup=None)"
  ],
  "editMessageReplyMarkup": [
    "حذف کیبورد اینلاینِ همان پیام",
    "await message.edit_reply_markup(None)"
  ],
  "deleteMessage": [
    "حذف پیام مشخص با مجوز کافی",
    "await bot.delete_message(chat_id, message_id)"
  ],
  "answerCallbackQuery": [
    "پاسخ به کلیک کاربر",
    "await callback.answer(\"راهنما\")"
  ],
  "sendChatAction": [
    "نمایش وضعیت موقت تایپ در گفتگو",
    "await bot.send_chat_action(chat_id, \"typing\")"
  ],
  "askReview": [
    "درخواست نمایش فرم ثبت نظر؛ نه ثبت خود نظر",
    "await bot.ask_review(user_id, delay_seconds=10)"
  ],
  "sendPhoto": [
    "آپلود عکس، ویدیو یا سند از روی سیستم",
    "await bot.send_photo(chat_id, Path(\"cover.jpg\"))"
  ],
  "sendVideo": [
    "ارسال ویدیو با فایل محلی یا شناسهٔ معتبر",
    "await bot.send_video(chat_id, video_id)"
  ],
  "sendDocument": [
    "ارسال سند با فایل محلی یا شناسهٔ معتبر",
    "await bot.send_document(chat_id, file_id)"
  ],
  "sendAudio": [
    "ارسال فایل صوتی، پیام صوتی یا انیمیشن",
    "await bot.send_audio(chat_id, audio)"
  ],
  "sendVoice": [
    "ارسال فایل صوتی، پیام صوتی یا انیمیشن",
    "await bot.send_voice(chat_id, voice)"
  ],
  "sendAnimation": [
    "ارسال فایل صوتی، پیام صوتی یا انیمیشن",
    "await bot.send_animation(chat_id, animation)"
  ],
  "sendMediaGroup": [
    "ارسال گروهی عکس و ویدیو",
    "await bot.send_media_group(chat_id, [bt.AlbumPhoto(file_id), bt.AlbumVideo(video_id)])"
  ],
  "sendLocation": [
    "ارسال نقطهٔ ثابت روی نقشه",
    "await bot.send_location(chat_id, latitude, longitude)"
  ],
  "sendContact": [
    "ارسال کارت مخاطب",
    "await bot.send_contact(chat_id, phone_number, \"نام مخاطب\")"
  ],
  "getFile": [
    "بررسی حجم پیش از دانلود",
    "info = await bot.get_file(file_id)"
  ],
  "getChat": [
    "گرفتن عنوان و نوع گفتگو",
    "await bot.get_chat(chat_id)"
  ],
  "getChatAdministrators": [
    "گرفتن فهرست مدیران گفتگو",
    "await bot.get_chat_administrators(chat_id)"
  ],
  "getChatMembersCount": [
    "عنوان جاری یا تعداد اعضای کل گفتگو",
    "await message.get_chat_members_count()"
  ],
  "getChatMember": [
    "بررسی نقش و مجوز یک عضو",
    "await bot.get_chat_member(chat_id, user_id)"
  ],
  "pinChatMessage": [
    "سنجاق پیام مشخص در گفتگو",
    "await bot.pin_chat_message(chat_id, message_id)"
  ],
  "unpinChatMessage": [
    "برداشتن سنجاق یک پیام مشخص",
    "await bot.unpin_chat_message(chat_id, message_id)"
  ],
  "unpinAllChatMessages": [
    "برداشتن همهٔ پین‌ها بدون حذف پیام",
    "await bot.unpin_all_chat_messages(chat_id)"
  ],
  "setChatTitle": [
    "تغییر عنوان یا توضیحات",
    "await bot.set_chat_title(chat_id, title)"
  ],
  "setChatDescription": [
    "تغییر عنوان یا توضیحات",
    "await bot.set_chat_description(chat_id, description)"
  ],
  "deleteChatPhoto": [
    "حذف عکس گفتگو",
    "await bot.delete_chat_photo(chat_id)"
  ],
  "createChatInviteLink": [
    "ساخت لینک دعوت",
    "await bot.create_chat_invite_link(chat_id)"
  ],
  "revokeChatInviteLink": [
    "ابطال لینک مشخص یا تعویض لینک فعلی",
    "await bot.revoke_chat_invite_link(chat_id, invite_link)"
  ],
  "exportChatInviteLink": [
    "ابطال لینک مشخص یا تعویض لینک فعلی",
    "await bot.export_chat_invite_link(chat_id)"
  ],
  "banChatMember": [
    "مسدود کردن عضو یا رفع مسدودیت",
    "await bot.ban_chat_member(chat_id, user_id)"
  ],
  "unbanChatMember": [
    "مسدود کردن عضو یا رفع مسدودیت",
    "await bot.unban_chat_member(chat_id, user_id)"
  ],
  "promoteChatMember": [
    "تعیین صریح مجوز مدیر",
    "await bot.promote_chat_member(chat_id, user_id, can_delete_messages=True)"
  ],
  "leaveChat": [
    "خروج بازو از گفتگو",
    "await bot.leave_chat(chat_id)"
  ],
  "getMe": [
    "خواندن هویت بازو از بله؛ نتیجهٔ خام",
    "profile = await bot.get_me()"
  ],
  "createForumTopic": [
    "ساخت تاپیک در گفتگوی خصوصی",
    "await bot.create_forum_topic(chat_id, \"پشتیبانی\")"
  ],
  "editForumTopic": [
    "تغییر نام تاپیک موجود",
    "await bot.edit_forum_topic(chat_id, thread_id, \"پشتیبانی · حل شد\")"
  ],
  "deleteForumTopic": [
    "حذف تاپیک در گفتگوی خصوصی",
    "await bot.delete_forum_topic(chat_id, thread_id)"
  ],
  "setMyCommands": [
    "جایگزینی و خواندن منوی فرمان‌ها",
    "await bot.set_my_commands([{\"command\": \"stats\", \"description\": \"تعداد اعضا\"}])"
  ],
  "getMyCommands": [
    "جایگزینی و خواندن منوی فرمان‌ها",
    "await bot.get_my_commands()"
  ],
  "deleteMyCommands": [
    "پاک کردن پیشنهادهای منوی فرمان",
    "await bot.delete_my_commands()"
  ],
  "setMySettings": [
    "اجازهٔ عضویت در گروه و فعال‌کردن تاپیک خصوصی",
    "await bot.set_my_settings(can_join_groups=True, has_topics_enabled=True)"
  ],
  "setMyName": [
    "تنظیم و خواندن نام نمایشی بازو",
    "await bot.set_my_name(\"آمار گروه\")"
  ],
  "getMyName": [
    "تنظیم و خواندن نام نمایشی بازو",
    "await bot.get_my_name()"
  ],
  "setMyDescription": [
    "تنظیم و خواندن متن معرفی بازو",
    "await bot.set_my_description(\"سلام!\")"
  ],
  "getMyDescription": [
    "تنظیم و خواندن متن معرفی بازو",
    "await bot.get_my_description()"
  ],
  "setMyShortDescription": [
    "تنظیم و خواندن معرفی کوتاه پروفایل",
    "await bot.set_my_short_description(\"نمایش آمار گروه\")"
  ],
  "getMyShortDescription": [
    "تنظیم و خواندن معرفی کوتاه پروفایل",
    "await bot.get_my_short_description()"
  ],
  "setMyProfilePhoto": [
    "تنظیم عکس پروفایل از روی فایل",
    "await bot.set_my_profile_photo(Path(\"logo.jpg\"))"
  ],
  "removeMyProfilePhoto": [
    "پاک کردن عکس پروفایل بازو",
    "await bot.remove_my_profile_photo()"
  ],
  "sendSticker": [
    "ارسال استیکر",
    "await bot.send_sticker(chat_id, sticker)"
  ],
  "uploadStickerFile": [
    "آپلود فایل محلی برای بستهٔ استیکر؛ خروجی خام",
    "await bot.upload_sticker_file(user_id, Path(\"sticker.webp\"))"
  ],
  "createNewStickerSet": [
    "ساخت بسته با فهرست InputSticker معتبر و مقادیر تأییدشده",
    "await bot.create_new_sticker_set(user_id, name, title, stickers)"
  ],
  "addStickerToSet": [
    "افزودن InputSticker معتبر به بسته",
    "await bot.add_sticker_to_set(user_id, name, sticker)"
  ],
  "sendInvoice": [
    "ارسال صورتحساب با داده‌های پرداخت تأییدشده",
    "await bot.send_invoice(chat_id, title=title, description=description, payload=payload, provider_token=provider_token, prices=prices)"
  ],
  "createInvoiceLink": [
    "ساخت لینک صورتحساب با داده‌های تأییدشده",
    "await bot.create_invoice_link(title=title, description=description, payload=payload, provider_token=provider_token, prices=prices)"
  ],
  "answerPreCheckoutQuery": [
    "اعلام تصمیم صریح برنامه؛ رد پرداخت به عنوان نمونه",
    "await bot.answer_pre_checkout_query(query_id, ok=False, error_message=\"سفارش موجود نیست\")"
  ],
  "inquireTransaction": [
    "استعلام خواندنی تراکنش",
    "transaction = await bot.inquire_transaction(transaction_id)"
  ],
  "router.callback": [
    "ثبت هندلر دقیق کلیک",
    "@router.callback(\"help\")\nasync def help_click(callback):\n    await callback.answer(\"راهنما\")"
  ],
  "router.callback_group": [
    "ثبت هندلر گروهی کلیک",
    "@router.callback_group(\"catalog-item\")\nasync def choose(callback, value):\n    await callback.answer(\"انتخاب شد\")"
  ],
  "on_callback": [
    "ثبت هندلر عمومی کلیک",
    "@router.on_callback\nasync def clicked(callback):\n    await callback.answer(\"دریافت شد\")"
  ],
  "sqlite": [
    "ساخت ذخیره‌سازهای صریح پروژه",
    "stores = bt.ProjectStores.sqlite(\"support.db\", project_key=\"support\")"
  ],
  "answer_video": [
    "ارسال رسانه یا کارت به مقصد همان پیام؛ محدودیت هر نوع در جدول مرجع",
    "await message.answer_video(video_id)"
  ],
  "reply_video": [
    "ارسال رسانه یا کارت به مقصد همان پیام؛ محدودیت هر نوع در جدول مرجع",
    "await message.reply_video(video_id)"
  ],
  "answer_document": [
    "ارسال رسانه یا کارت به مقصد همان پیام؛ محدودیت هر نوع در جدول مرجع",
    "await message.answer_document(file_id)"
  ],
  "reply_document": [
    "ارسال رسانه یا کارت به مقصد همان پیام؛ محدودیت هر نوع در جدول مرجع",
    "await message.reply_document(file_id)"
  ],
  "answer_audio": [
    "ارسال رسانه یا کارت به مقصد همان پیام؛ محدودیت هر نوع در جدول مرجع",
    "await message.answer_audio(audio_id)"
  ],
  "reply_audio": [
    "ارسال رسانه یا کارت به مقصد همان پیام؛ محدودیت هر نوع در جدول مرجع",
    "await message.reply_audio(audio_id)"
  ],
  "answer_voice": [
    "ارسال رسانه یا کارت به مقصد همان پیام؛ محدودیت هر نوع در جدول مرجع",
    "await message.answer_voice(voice_id)"
  ],
  "reply_voice": [
    "ارسال رسانه یا کارت به مقصد همان پیام؛ محدودیت هر نوع در جدول مرجع",
    "await message.reply_voice(voice_id)"
  ],
  "answer_animation": [
    "ارسال رسانه یا کارت به مقصد همان پیام؛ محدودیت هر نوع در جدول مرجع",
    "await message.answer_animation(animation_id)"
  ],
  "reply_animation": [
    "ارسال رسانه یا کارت به مقصد همان پیام؛ محدودیت هر نوع در جدول مرجع",
    "await message.reply_animation(animation_id)"
  ],
  "answer_media_group": [
    "ارسال رسانه یا کارت به مقصد همان پیام؛ محدودیت هر نوع در جدول مرجع",
    "await message.answer_media_group(items)"
  ],
  "answer_contact": [
    "ارسال رسانه یا کارت به مقصد همان پیام؛ محدودیت هر نوع در جدول مرجع",
    "await message.answer_contact(phone_number, \"نام مخاطب\")"
  ],
  "reply_contact": [
    "ارسال رسانه یا کارت به مقصد همان پیام؛ محدودیت هر نوع در جدول مرجع",
    "await message.reply_contact(phone_number, \"نام مخاطب\")"
  ],
  "answer_location": [
    "ارسال رسانه یا کارت به مقصد همان پیام؛ محدودیت هر نوع در جدول مرجع",
    "await message.answer_location(latitude, longitude)"
  ],
  "reply_location": [
    "ارسال رسانه یا کارت به مقصد همان پیام؛ محدودیت هر نوع در جدول مرجع",
    "await message.reply_location(latitude, longitude)"
  ]
};
