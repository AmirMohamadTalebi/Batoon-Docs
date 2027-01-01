# مرجع امضای متدهای Bot

> **افزوده‌های نسخهٔ 1.0.3:** [تغییرها و نمونه‌های هم‌نسخه](release-103.md). جدول تاریخی 1.0.2 زیر تغییر داده نشده و شمار آن به نسخهٔ جدید یا کل سرویس تعمیم داده نمی‌شود.

<span hidden data-command-help-page="bot"></span>

روی دکمهٔ «؟» کنار دستور، توضیح و نمونهٔ کوتاه آن را ببینید.

> **مرجع Batoon 1.0.2:** جدول زیر با سورس همین نسخه تطبیق داده شده است؛ پشتیبانی همهٔ امضاها را در نسخه‌های قدیمی‌تر مانند 1.0.0b2 فرض نکنید. [توضیح تغییرات محلی](b3-preview.md) · [تغییرات بسترها](b3-provider-preview.md).

این جدول نسخهٔ 1.0.2 **۶۷ نام درخواست دارای رابط نام‌دار برای بله** را فهرست می‌کند (۶۳ رابط روی Bot و ۴ رابط روی Message یا CallbackQuery) و ۲۴ ردیف سازنده/کمک‌تابع/رابط اختصاصی تلگرام دارد. ردیف‌های «—» جزو شمار درخواست‌های بله نیستند. این شمار فقط شمار قراردادهای نوع‌دار کد نسخهٔ 1.0.2 است، نه ادعای پوشش کامل مرجع جاری سرویس یا آزمون اجرای زنده. [راهنمای پوشش](api-coverage.md) جدول تاریخی ۶۵ نام و مکمل دو نام تازهٔ کیف پول را جدا می‌کند؛ تطبیق تاریخی به کل مرجع جاری تعمیم داده نشده است.

`bot` یعنی یک شیء `bt.Bot` و `bt` نام کوتاه `batoon` است. همهٔ ردیف‌ها به‌جز ساخت `bt.Bot(...)` و `bt.Bot.from_env(...)` ناهمگام‌اند و در تابع `async` با `await` اجرا می‌شوند. `*` یعنی پارامترهای بعد از آن باید با نام فرستاده شوند؛ `**params` یعنی پارامترهای کلیدی اضافه، نه پشتیبانی تضمینی از هر گزینه. `Any` یعنی نوع خروجی آن متد تضمین نشده است؛ برای رابط‌های با خروجی خام، آن را بدون بررسی رشته یا دیکشنری فرض نکنید. `Self` یعنی نمونه‌ای از همان کلاس. `_DEFAULT_TOKEN_ENV` در امضای from_env نشان‌دهندهٔ نام پیش‌فرض متناسب با بستر انتخابی است؛ آن را وارد نکنید و آرگومان نام متغیر را خالی بگذارید (مقدار صریح None مجاز نیست).

در امضا، `_ReplyMarkup` نام داخلیِ نوع «`InlineKeyboard`، `ReplyKeyboardMarkup`، `ReplyKeyboardRemove` یا `dict[str, Any]`» است. `_MarkupDefault.KEEP` یعنی با ندادن `reply_markup`، ویرایش متن یا کپشن کیبورد ثبت‌شده در همان مدل پیام را دوباره می‌فرستد؛ اگر مدل کیبورد نداشته باشد فیلد را نمی‌فرستد. این مقدار آخرین وضعیت کیبورد را از سرور نمی‌خواند. برای حذف کیبورد اینلاین در ویرایش، `None` را صریح بدهید. این نام‌های داخلی را در کد خودتان import نکنید. `ChatAction` یکی از مقادیر `typing`، `upload_photo`، `record_video`، `upload_video`، `record_voice`، `upload_voice` یا `choose_sticker` در بله است. تلگرام علاوه بر این‌ها `upload_document`، `find_location`، `record_video_note` و `upload_video_note` را می‌پذیرد.

## افزوده‌های Bot در 1.0.3

این جدول پنج رابط جدید را از جدول تاریخی 1.0.2 جدا می‌کند. سه نام تازهٔ اختصاصی تلگرام (`getChatMenuButton`، `setChatMenuButton` و `getStickerSet`) به شمار قراردادهای بله افزوده نمی‌شوند. دو رابط دیگر از endpointهای موجود استفاده می‌کنند.

| نام درخواست | امضای پایتون | نوع خروجی و بستر |
|---|---|---|
| `getChatMenuButton` (تلگرام) | <code>bot.get_chat_menu_button(chat_id: int &#124; None = None)</code> | <code>ChatMenuButton</code>؛ گزارش منوی خصوصی یا پیش‌فرض بازو |
| `setChatMenuButton` (تلگرام) | <code>bot.set_chat_menu_button(menu_button: ChatMenuButton &#124; None, *, chat_id: int &#124; None = None)</code> | <code>bool</code>؛ تغییر صریح، بدون retry یا lookup خودکار |
| `getStickerSet` (تلگرام) | <code>bot.get_sticker_set(name: str)</code> | <code>TelegramStickerSet</code>؛ فرادادهٔ گزارش‌شدهٔ استیکرها، بدون دانلود |
| `getChat` (تلگرام) | <code>bot.get_chat_default_permissions(chat_id: int &#124; str)</code> | <code>TelegramChatDefaultPermissions &#124; None</code>؛ متادیتای پیش‌فرض گروه، نه مجوز فرد |
| سه خواندن پروفایل | <code>bot.get_my_profile_snapshot(*, language_code: str &#124; None = None)</code> | <code>BotProfileSnapshot</code>؛ نام، توضیح و توضیح کوتاه؛ زبان صریح فقط در تلگرام |

در نسخهٔ 1.0.3 امضای دو متد `create_forum_topic` و `edit_forum_topic` همچنان همان است؛ هدف تلگرام می‌تواند username گروه باشد و نام موضوع حداکثر ۱۲۸ نویسه است. قاعدهٔ بله همان هدف عددی و ۶۴ نویسهٔ نسخهٔ قبلی است.

[فهرست کامل تغییرها](release-103.md) · [مرزبندی تلگرام و بله](telegram-comparison.md).

## دریافت رویداد و وب‌هوک

[راهنمای polling، دریافت دستی و وب‌هوک](updates.md). در فراخوانی تکی `get_updates()`، `limit` در بازهٔ ۱ تا ۱۰۰ و `timeout` عدد صحیح نامنفی است. `offset` می‌تواند رویدادهای قبلی صف را تأیید کند؛ آن را برای آزمایش کنار poller فعال همان بازو استفاده نکنید. `set_webhook("")` غیرفعال‌سازی صریح است؛ نشانی پر باید HTTPS معتبر روی درگاه مجاز باشد. در `get_webhook_info()` پاسخ ناسازگار، وضعیت غیرفعال حساب نمی‌شود.

| نام در API بله | امضای پایتون | نوع خروجی |
| --- | --- | --- |
| `getUpdates` | <code>bot.get_updates(*, offset: int &#124; None = None, limit: int &#124; None = None, timeout: int &#124; None = None, allowed_updates: list[str] &#124; tuple[str, ...] &#124; None = None)</code> | <code>list[Update]</code> |
| `setWebhook` | <code>bot.set_webhook(url: str, *, secret_token: str &#124; None = None, allowed_updates: list[str] &#124; tuple[str, ...] &#124; None = None)</code> | <code>bool</code> |
| `deleteWebhook` | <code>bot.delete_webhook()</code> | <code>bool</code> |
| `getWebhookInfo` | <code>bot.get_webhook_info()</code> | <code>WebhookInfo</code> |

## پیام، ویرایش و تعامل

[پیام و مسیریابی](routing.md) · [ویرایش و پاسخ callback](callbacks.md) · [درخواست اختیاری نظر](client.md#ask-review).

در [ارسال متن بله](https://docs.bale.ai/#sendmessage)، `reply_to_message_id`، `message_thread_id` و `reply_markup` گزینه‌های مستندند. `**params` در `send_message()` به معنی تضمین پشتیبانی از گزینه‌ای مثل `parse_mode` نیست. `send_message()` نتیجه را به شکل دیکشنری می‌دهد؛ `send_text()` متن، مقصد و نوع شناسه‌های پاسخ یا تاپیک را پیش از درخواست بررسی می‌کند و مدل `Message` می‌دهد. `message.answer()` و `message.reply()` برای پیام تاپیک‌دار اجازه نمی‌دهند با `message_thread_id=None` تاپیک حذف و مقصد ناخواسته عمومی شود. طبق [راهنمای پاسخ callback بله](https://docs.bale.ai/#answercallbackquery)، پذیرش درخواست به‌معنی نمایش اعلان در همهٔ کلاینت‌ها نیست.

| نام در API بله | امضای پایتون | نوع خروجی |
| --- | --- | --- |
| `sendMessage` | <code>bot.send_message(chat_id: int &#124; str, text: str, **params: Any)</code> | <code>dict[str, Any]</code> |
| `forwardMessage` | <code>bot.forward_message(chat_id: int &#124; str, from_chat_id: int &#124; str, message_id: int, *, message_thread_id: int &#124; None = None, disable_notification: bool &#124; None = None, protect_content: bool &#124; None = None)</code> | <code>Message</code> |
| `copyMessage` | <code>bot.copy_message(chat_id: int &#124; str, from_chat_id: int &#124; str, message_id: int, *, message_thread_id: int &#124; None = None, disable_notification: bool &#124; None = None, protect_content: bool &#124; None = None)</code> | <code>int</code> |
| `editMessageText` | <code>message.edit_text(text: str, *, reply_markup: InlineKeyboard &#124; dict[str, Any] &#124; None &#124; _MarkupDefault = _MarkupDefault.KEEP, **params: Any)</code> | <code>dict[str, Any] &#124; bool</code> |
| `editMessageCaption` | <code>message.edit_caption(caption: str, *, reply_markup: InlineKeyboard &#124; dict[str, Any] &#124; None &#124; _MarkupDefault = _MarkupDefault.KEEP, **params: Any)</code> | <code>dict[str, Any] &#124; bool</code> |
| `editMessageReplyMarkup` | <code>message.edit_reply_markup(reply_markup: InlineKeyboard &#124; dict[str, Any] &#124; None)</code> | <code>dict[str, Any] &#124; bool</code> |
| `deleteMessage` | <code>bot.delete_message(chat_id: int &#124; str, message_id: int)</code> | <code>bool</code> |
| `answerCallbackQuery` | <code>callback.answer(text: str &#124; None = None, *, show_alert: bool = False)</code> | <code>bool</code> |
| `sendChatAction` | <code>bot.send_chat_action(chat_id: int &#124; str, action: ChatAction, *, message_thread_id: int &#124; None = None)</code> | <code>bool</code> |
| `askReview` | <code>bot.ask_review(user_id: int, delay_seconds: int)</code> | <code>bool</code> |

## رسانه، کارت تماس و موقعیت

[ارسال رسانه و دانلود](media.md) · [کارت تماس و موقعیت](client.md#send-contact-location). در متدهای ارسال رسانه، فایل محلی را با `Path` بدهید؛ رشته به‌عنوان شناسهٔ فایل یا نشانی به سرویس می‌رود. `attach://...` ورودی کاربر نیست؛ کتابخانه رشتهٔ پیوست را موقع ارسال فایل محلی می‌سازد. `send_media_group()` همهٔ آیتم‌ها و مسیرهای فایل محلی را پیش از درخواست بررسی می‌کند، ولی قالب و پذیرش سمت سرویس را تضمین نمی‌کند. `get_file()` فقط فراداده را می‌گیرد؛ `download_file()` محتوای فایل را هم می‌گیرد.

| نام در API بله | امضای پایتون | نوع خروجی |
| --- | --- | --- |
| `sendPhoto` | <code>bot.send_photo(chat_id: int &#124; str, photo: Path &#124; str, **params: Any)</code> | <code>Message</code> |
| `sendVideo` | <code>bot.send_video(chat_id: int &#124; str, video: Path &#124; str, **params: Any)</code> | <code>Message</code> |
| `sendDocument` | <code>bot.send_document(chat_id: int &#124; str, document: Path &#124; str, **params: Any)</code> | <code>Message</code> |
| `sendAudio` | <code>bot.send_audio(chat_id: int &#124; str, audio: Path &#124; str, *, caption: str &#124; None = None, reply_to_message_id: int &#124; None = None, reply_markup: _ReplyMarkup &#124; None = None, message_thread_id: int &#124; None = None)</code> | <code>Message</code> |
| `sendVoice` | <code>bot.send_voice(chat_id: int &#124; str, voice: Path &#124; str, *, caption: str &#124; None = None, reply_to_message_id: int &#124; None = None, reply_markup: _ReplyMarkup &#124; None = None, message_thread_id: int &#124; None = None)</code> | <code>Message</code> |
| `sendAnimation` | <code>bot.send_animation(chat_id: int &#124; str, animation: Path &#124; str, *, reply_to_message_id: int &#124; None = None, reply_markup: _ReplyMarkup &#124; None = None, message_thread_id: int &#124; None = None)</code> | <code>Message</code> |
| `sendMediaGroup` | <code>bot.send_media_group(chat_id: int &#124; str, media: Sequence[AlbumPhoto &#124; AlbumVideo &#124; AlbumDocument &#124; AlbumAudio], *, reply_to_message_id: int &#124; None = None, message_thread_id: int &#124; None = None)</code> | <code>list[Message]</code> |
| `sendLocation` | <code>bot.send_location(chat_id: int &#124; str, latitude: float, longitude: float, *, horizontal_accuracy: float &#124; None = None, reply_to_message_id: int &#124; None = None, reply_markup: _ReplyMarkup &#124; None = None, live_period: int &#124; None = None, heading: int &#124; None = None, proximity_alert_radius: int &#124; None = None, message_thread_id: int &#124; None = None)</code> | <code>Message</code> |
| `sendContact` | <code>bot.send_contact(chat_id: int &#124; str, phone_number: str &#124; int, first_name: str, *, last_name: str &#124; None = None, reply_to_message_id: int &#124; None = None, reply_markup: _ReplyMarkup &#124; None = None, message_thread_id: int &#124; None = None)</code> | <code>Message</code> |
| `getFile` | <code>bot.get_file(file_id: str)</code> | <code>File</code> |

## گفت‌وگو، عضویت و دسترسی مدیر

[مدیریت گروه و مجوزها](client.md#chat-admin) · [دعوت و اطلاعات گفتگو](client.md) · [خروج بازو](client.md#leave-chat).

| نام در API بله | امضای پایتون | نوع خروجی |
| --- | --- | --- |
| `getChat` | <code>bot.get_chat(chat_id: int &#124; str)</code> | <code>ChatFullInfo</code> |
| `getChatAdministrators` | <code>bot.get_chat_administrators(chat_id: int &#124; str, *, return_bots: bool &#124; None = None)</code> | <code>list[ChatMember]</code> |
| `getChatMembersCount` | <code>bot.get_chat_members_count(chat_id: int &#124; str)</code> | <code>int</code> |
| `getChatMember` | <code>bot.get_chat_member(chat_id: int &#124; str, user_id: int)</code> | <code>ChatMember</code> |
| `pinChatMessage` | <code>bot.pin_chat_message(chat_id: int &#124; str, message_id: int)</code> | <code>bool</code> |
| `unpinChatMessage` | <code>bot.unpin_chat_message(chat_id: int &#124; str, message_id: int)</code> | <code>bool</code> |
| — | <code>bot.unpin_latest_chat_message(chat_id: int &#124; str)</code> | <code>bool</code> |
| `unpinAllChatMessages` | <code>bot.unpin_all_chat_messages(chat_id: int &#124; str)</code> | <code>bool</code> |
| `setChatTitle` | <code>bot.set_chat_title(chat_id: int &#124; str, title: str)</code> | <code>Any</code> |
| `setChatDescription` | <code>bot.set_chat_description(chat_id: int &#124; str, description: str)</code> | <code>Any</code> |
| `deleteChatPhoto` | <code>bot.delete_chat_photo(chat_id: int &#124; str)</code> | <code>Any</code> |
| `createChatInviteLink` | <code>bot.create_chat_invite_link(chat_id: int &#124; str, *, name: str &#124; None = None, expire_date: int &#124; None = None, member_limit: int &#124; None = None, creates_join_request: bool &#124; None = None)</code> | <code>Any</code> |
| `revokeChatInviteLink` | <code>bot.revoke_chat_invite_link(chat_id: int &#124; str, invite_link: str)</code> | <code>Any</code> |
| `exportChatInviteLink` | <code>bot.export_chat_invite_link(chat_id: int &#124; str)</code> | <code>Any</code> |
| `banChatMember` | <code>bot.ban_chat_member(chat_id: int &#124; str, user_id: int, *, until_date: int &#124; None = None, revoke_messages: bool &#124; None = None)</code> | <code>bool</code> |
| `unbanChatMember` | <code>bot.unban_chat_member(chat_id: int &#124; str, user_id: int, *, only_if_banned: bool = True)</code> | <code>bool</code> |
| `promoteChatMember` | <code>bot.promote_chat_member(chat_id: int &#124; str, user_id: int, *, can_change_info: bool &#124; None = None, can_post_messages: bool &#124; None = None, can_edit_messages: bool &#124; None = None, can_delete_messages: bool &#124; None = None, can_manage_video_chats: bool &#124; None = None, can_invite_users: bool &#124; None = None, can_restrict_members: bool &#124; None = None, is_anonymous: bool &#124; None = None, can_manage_chat: bool &#124; None = None, can_promote_members: bool &#124; None = None, can_post_stories: bool &#124; None = None, can_edit_stories: bool &#124; None = None, can_delete_stories: bool &#124; None = None, can_pin_messages: bool &#124; None = None, can_manage_topics: bool &#124; None = None, can_manage_direct_messages: bool &#124; None = None, can_manage_tags: bool &#124; None = None, can_send_welcome_messages: bool &#124; None = None)</code> | <code>bool</code> |
| `leaveChat` | <code>bot.leave_chat(chat_id: int &#124; str)</code> | <code>bool</code> |

`unpin_latest_chat_message()` متد جداگانه‌ای در API بله نیست: همان [`unpinChatMessage`](https://docs.bale.ai/#unpinchatmessage) را بدون `message_id` می‌فرستد. بله فقط سنجاق یک پیام را برمی‌دارد و پیام را بر اساس **زمان اصلی ارسال پیام** انتخاب می‌کند، نه زمان سنجاق‌شدن. برای یک پیامِ معلوم، شناسهٔ آن را به `unpin_chat_message()` بدهید؛ `unpin_all_chat_messages()` همهٔ سنجاق‌ها را برمی‌دارد.

## پروفایل بازو، منوی فرمان و تاپیک

[تنظیمات، فرمان‌ها و تاپیک‌ها](client.md).

| نام در API بله | امضای پایتون | نوع خروجی |
| --- | --- | --- |
| `getMe` | <code>bot.get_me()</code> | <code>dict[str, Any]</code> |
| `createForumTopic` | <code>bot.create_forum_topic(chat_id: int &#124; str, name: str)</code> | <code>ForumTopic</code> |
| `editForumTopic` | <code>bot.edit_forum_topic(chat_id: int &#124; str, message_thread_id: int, name: str)</code> | <code>bool</code> |
| `deleteForumTopic` | <code>bot.delete_forum_topic(chat_id: int &#124; str, message_thread_id: int)</code> | <code>bool</code> |
| `setMyCommands` | <code>bot.set_my_commands(commands: Sequence[BotCommand &#124; Mapping[str, str]], *, language_code: str &#124; None = None, scope: dict[str, Any] &#124; None = None)</code> | <code>bool</code> |
| `getMyCommands` | <code>bot.get_my_commands(*, language_code: str &#124; None = None, scope: dict[str, Any] &#124; None = None)</code> | <code>list[BotCommand]</code> |
| `deleteMyCommands` | <code>bot.delete_my_commands(*, language_code: str &#124; None = None, scope: dict[str, Any] &#124; None = None)</code> | <code>bool</code> |
| `setMySettings` | <code>bot.set_my_settings(*, can_join_groups: bool &#124; None = None, has_topics_enabled: bool &#124; None = None, allows_users_to_create_topics: bool &#124; None = None)</code> | <code>bool</code> |
| `setMyName` | <code>bot.set_my_name(name: str, *, language_code: str &#124; None = None)</code> | <code>bool</code> |
| `getMyName` | <code>bot.get_my_name(*, language_code: str &#124; None = None)</code> | <code>str</code> |
| `setMyDescription` | <code>bot.set_my_description(description: str, *, language_code: str &#124; None = None)</code> | <code>bool</code> |
| `getMyDescription` | <code>bot.get_my_description(*, language_code: str &#124; None = None)</code> | <code>str</code> |
| `setMyShortDescription` | <code>bot.set_my_short_description(short_description: str, *, language_code: str &#124; None = None)</code> | <code>bool</code> |
| `getMyShortDescription` | <code>bot.get_my_short_description(*, language_code: str &#124; None = None)</code> | <code>str</code> |
| `setMyProfilePhoto` | <code>bot.set_my_profile_photo(photo: Path)</code> | <code>bool</code> |
| `removeMyProfilePhoto` | <code>bot.remove_my_profile_photo()</code> | <code>bool</code> |

## استیکر و بستهٔ استیکر

[ارسال استیکر](media.md#send-sticker) · [آپلود و ساخت بسته](media.md#sticker-packs). خروجی آپلود خام است و فیلدهای داخلی `InputSticker` در مرجع عمومی بله کامل مستند نشده‌اند.

| نام در API بله | امضای پایتون | نوع خروجی |
| --- | --- | --- |
| `sendSticker` | <code>bot.send_sticker(chat_id: int &#124; str, sticker: Path &#124; str, *, message_thread_id: int &#124; None = None, reply_to_message_id: int &#124; None = None, reply_markup: _ReplyMarkup &#124; None = None)</code> | <code>Message</code> |
| `uploadStickerFile` | <code>bot.upload_sticker_file(user_id: int, sticker: Path)</code> | <code>Any</code> |
| `createNewStickerSet` | <code>bot.create_new_sticker_set(user_id: int, name: str, title: str, stickers: Sequence[Mapping[str, Any]])</code> | <code>bool</code> |
| `addStickerToSet` | <code>bot.add_sticker_to_set(user_id: int, name: str, sticker: Mapping[str, Any])</code> | <code>bool</code> |

## صورتحساب و کیف‌پول

[مدل‌های پرداخت، تصمیم صریح و استعلام](client.md). ساخت صورتحساب یا پذیرش درخواست پیش‌پرداخت تأیید نهایی نیست و خودکار انجام نمی‌شود؛ استعلام فقط خواندنی است.

| نام در API بله | امضای پایتون | نوع خروجی |
| --- | --- | --- |
| `sendInvoice` | <code>bot.send_invoice(chat_id: int &#124; str, *, title: str, description: str, payload: str, provider_token: str, prices: Sequence[LabeledPrice], photo_url: str &#124; None = None, reply_to_message_id: int &#124; None = None, message_thread_id: int &#124; None = None)</code> | <code>Message</code> |
| `createInvoiceLink` | <code>bot.create_invoice_link(*, title: str, description: str, payload: str, provider_token: str, prices: Sequence[LabeledPrice])</code> | <code>str</code> |
| `answerPreCheckoutQuery` | <code>bot.answer_pre_checkout_query(pre_checkout_query_id: str, *, ok: bool, error_message: str &#124; None = None)</code> | <code>bool</code> |
| `inquireTransaction` | <code>bot.inquire_transaction(transaction_id: str)</code> | <code>Transaction</code> |
| `getWalletBalance` | <code>bot.get_wallet_balance(provider_token: str)</code> | <code>WalletBalance</code> |
| `getWalletTransactions` | <code>bot.get_wallet_transactions(provider_token: str, *, page_number: int &#124; None = None, page_size: int &#124; None = None, from_date: int &#124; None = None, to_date: int &#124; None = None)</code> | <code>list[WalletTransaction]</code> |

## سازنده و کمک‌تابع‌ها

[ساخت کلاینت](client.md) · [فراخوانی خام](client.md#raw-api-call) · [دانلود فایل](media.md). `download_file`، `get_me_user` و `send_text` کمک‌تابع‌های کتابخانه‌اند، نه نام‌های جدا در API بله. `get_me_user` از همان `getMe` برای گرفتن مدل کاربر و `send_text` از همان `sendMessage` برای گرفتن مدل پیام استفاده می‌کنند.

**چه وقت `call()`؟** اگر رابط اختصاصی هست، معمولاً اول آن را انتخاب کنید. اگر لازم است درخواست JSON مستندِ دیگری بسازید، `bot.call("getChatMembersCount", chat_id=42)` نام بله را می‌گیرد و مقدار خام `result` را برمی‌گرداند، نه مسیر پایتون یا مدل اختصاصی. خطاهای عمومی پاسخ همچنان برقرارند، ولی همهٔ بررسی‌های اختصاصی و سیاست عدم تغییر مسیر هر رابط را در آن فرض نکنید. فایل محلی، فرمان روتر و تصمیم دسترسی را نمی‌توان با این راه جایگزین کرد.

| نام در API بله | امضای پایتون | نوع خروجی |
| --- | --- | --- |
| — | <code>bt.Bot(token: str, *, http_client: httpx.AsyncClient &#124; None = None, platform: Literal['bale', 'telegram'] = 'bale')</code> | <code>Bot</code> |
| — | <code>bt.Bot.from_env(variable: str = _DEFAULT_TOKEN_ENV, *, http_client: httpx.AsyncClient &#124; None = None, platform: Literal['bale', 'telegram'] = 'bale')</code> | <code>Self</code> |
| — | <code>bot.aclose()</code> | <code>None</code> |
| — | <code>bot.call(method: str, **params: Any)</code> | <code>Any</code> |
| — | <code>bot.get_me_user()</code> | <code>User</code> |
| — | <code>bot.get_user_profile_photos(user_id: int, *, offset: int &#124; None = None, limit: int &#124; None = None)</code> | <code>UserProfilePhotos</code> |
| — | <code>bot.send_text(chat_id: int &#124; str, text: str, **params: Any)</code> | <code>Message</code> |
| — | <code>bot.copy_messages(chat_id: int &#124; str, from_chat_id: int &#124; str, message_ids: Sequence[int], *, message_thread_id: int &#124; None = None, disable_notification: bool &#124; None = None, protect_content: bool &#124; None = None, remove_caption: bool &#124; None = None)</code> | <code>list[int]</code> |
| — | <code>bot.forward_messages(chat_id: int &#124; str, from_chat_id: int &#124; str, message_ids: Sequence[int], *, message_thread_id: int &#124; None = None, disable_notification: bool &#124; None = None, protect_content: bool &#124; None = None)</code> | <code>list[int]</code> |
| — | <code>bot.delete_messages(chat_id: int &#124; str, message_ids: Sequence[int])</code> | <code>bool</code> |
| — | <code>bot.send_message_draft(chat_id: int, draft_id: int, text: str, *, message_thread_id: int &#124; None = None, can_stop: bool &#124; None = None, keep_on_stop: bool &#124; None = None)</code> | <code>bool</code> |
| — | <code>bot.send_poll(chat_id: int &#124; str, question: str, options: Sequence[str], *, is_anonymous: bool &#124; None = None, allows_multiple_answers: bool &#124; None = None, message_thread_id: int &#124; None = None)</code> | <code>Message</code> |
| — | <code>bot.send_dice(chat_id: int &#124; str, emoji: str = '🎲', *, message_thread_id: int &#124; None = None, reply_to_message_id: int &#124; None = None)</code> | <code>Message</code> |
| — | <code>bot.set_message_reaction(chat_id: int &#124; str, message_id: int, emoji: str &#124; None, *, is_big: bool = False)</code> | <code>bool</code> |
| — | <code>bot.answer_inline_query(inline_query_id: str, results: Sequence[InlineArticle], *, cache_time: int = 0, is_personal: bool = True)</code> | <code>bool</code> |
| — | <code>bot.stop_poll(chat_id: int &#124; str, message_id: int)</code> | <code>Poll</code> |
| — | <code>bot.approve_chat_join_request(chat_id: int &#124; str, user_id: int)</code> | <code>bool</code> |
| — | <code>bot.decline_chat_join_request(chat_id: int &#124; str, user_id: int)</code> | <code>bool</code> |
| — | <code>bot.restrict_chat_member(chat_id: int &#124; str, user_id: int, permissions: dict[str, bool], *, until_date: int &#124; None = None, use_independent_chat_permissions: bool = True)</code> | <code>bool</code> |
| — | <code>bot.edit_chat_invite_link(chat_id: int &#124; str, invite_link: str, *, name: str &#124; None = None, expire_date: int &#124; None = None, member_limit: int &#124; None = None, creates_join_request: bool &#124; None = None)</code> | <code>Any</code> |
| — | <code>bot.download_file(file_id: str, destination: Path &#124; str, *, max_size: int &#124; None = None)</code> | <code>Path</code> |
| — | <code>bot.upload_sticker_file_info(user_id: int, sticker: Path)</code> | <code>File</code> |
| — | <code>bot.download_chat_photo(chat_id: int &#124; str, destination: Path &#124; str, *, size: Literal['small', 'big'] = 'big', max_size: int &#124; None = None)</code> | <code>Path &#124; None</code> |
