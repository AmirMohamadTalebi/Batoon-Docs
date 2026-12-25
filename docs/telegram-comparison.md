# تفاوت بله و تلگرام

هر دو سرویس Bot API دارند؛ شباهت ساختار درخواست‌ها امکان استفادهٔ مجدد از بخش‌هایی از Batoon را فراهم می‌کند، اما قرارداد دو سرویس همیشه یکسان نیست.

| موضوع | بله | تلگرام |
| --- | --- | --- |
| انتخاب بستر | پیش‌فرض یا `platform="bale"` | انتخاب صریح `platform="telegram"` |
| متغیر توکن پیش‌فرض | `BALE_BOT_TOKEN` | `TELEGRAM_BOT_TOKEN` |
| میزبان API | `tapi.bale.ai` | `api.telegram.org` |
| نام درخواست تعداد اعضا | `getChatMembersCount` | `getChatMemberCount` |
| پاسخ متنی به پیام | `reply_to_message_id` | `reply_parameters` |

## چه چیزی خودکار تطبیق داده می‌شود؟

برای نمونه، در هر دو بستر می‌توان این کمکتابع‌ها را با همان شکل فراخوانی کرد:

```python
count = await bot.get_chat_members_count(chat_id)
await message.reply("درخواست شما ثبت شد.")
```

Batoon نام درخواست شمارش اعضا را متناسب با بستر انتخاب می‌کند و برای پاسخ نوع‌دار متن، عکس، ویدئو، سند، صوت، ویس، انیمیشن، آلبوم عکس/ویدئو، مخاطب و موقعیت ثابت در تلگرام، شناسهٔ مرجع را به ساختار ReplyParameters تبدیل می‌کند. این تطبیق فقط شکل پارامتر پاسخ است، نه همهٔ قابلیت‌ها. مثلاً آلبوم در تلگرام باید ۲ تا ۱۰ رسانه داشته باشد.

## نمونهٔ خام در هر سرویس و معادل مشترک

نام درخواست شمارش اعضا متفاوت است:

```python
# بله
count = await bale_bot.call("getChatMembersCount", chat_id=chat_id)
# تلگرام
count = await telegram_bot.call("getChatMemberCount", chat_id=chat_id)
```

و پاسخ به یک پیام نیز شکل متفاوتی دارد:

```python
# بله
await bale_bot.call("sendMessage", chat_id=chat_id, text="سلام", reply_to_message_id=12)
# تلگرام
await telegram_bot.call("sendMessage", chat_id=chat_id, text="سلام", reply_parameters={"message_id": 12})
```

معادل مشترک Batoon بدون شرط‌گذاری دستی:

```python
count = await bot.get_chat_members_count(chat_id)
await message.reply("سلام")
```

در فراخوانی خام `bot.call()` نام و پارامترها بدون تبدیل می‌روند. اگر منطق اختصاصی دارید، `bot.platform` مقدار فقط‌خواندنی `bale` یا `telegram` را بدون درخواست می‌دهد. شناسه‌های استفاده‌شده در مثال فقط نمایشی‌اند و بین سرویس‌ها مشترک نیستند.

## چه چیزی را باید جداگانه بررسی کنید؟

شناسهٔ کاربر، گفتگو و فایل متعلق به سرویس همان ربات است. انواع آپدیت‌، محدودیت‌های رسانه، مجوزهای مدیریت گروه، تنظیمات وب‌هوک و دادهٔ خروجی متدها نیز ممکن است متفاوت باشند. کیف پول بله، Stars تلگرام و مینی‌اپ‌ها خودکار معادل‌سازی نمی‌شوند.

پوشش ۶۵ نام API در Batoon مربوط به مستندات بله است؛ برای تلگرام هنوز چنین ادعایی نداریم.

منابع رسمی: [Bale Bot API](https://docs.bale.ai/) و [Telegram Bot API](https://core.telegram.org/bots/api).
