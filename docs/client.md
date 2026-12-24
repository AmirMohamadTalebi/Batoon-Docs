# کلاینت و خطاها

`Bot` درخواست‌های ناهمگام بله را ارسال می‌کند. مسیر پیشنهادی برای استفادهٔ مستقل از کلاینت، context manager است.

```python
import batoon as bt


async def send_greeting(chat_id: int):
    async with bt.Bot.from_env() as bot:
        me = await bot.get_me()
        sent = await bot.send_message(chat_id, "سلام!")
        print(me.get("username"), sent["message_id"])
```

`get_me()` و `send_message()` خروجی خام API را به‌شکل دیکشنری برمی‌گردانند. `send_message` آرگومان‌هایی مثل `reply_markup` را هم می‌پذیرد. اگر Bot خودش کلاینت HTTP را ساخته، بیرون از `async with` پس از پایان کار `await bot.aclose()` را صدا بزنید. اگر کلاینت را خودتان با `http_client=` داده‌اید، `bot.aclose()` آن را نمی‌بندد؛ پس از پایان همهٔ کارهایی که از آن استفاده می‌کنند، کلاینت HTTP را خودتان ببندید.

`send_message()` دیکشنری پاسخ بله را بدون تغییر برمی‌گرداند و اگر پاسخ موفق دیکشنری نباشد، `ResponseError` می‌دهد. در مقابل، `message.reply()` یک `Message` برمی‌گرداند و برای ساخت این مدل، شناسهٔ عدد صحیح پیام و گفتگو را در پاسخ لازم دارد. اگر خود بله درخواست را رد کند، `APIError` دریافت می‌کنید. پاسخ نامعتبر لزوماً به‌معنی ارسال نشدن پیام نیست؛ پیش از تکرار، نتیجه را بررسی کنید.

<div class="reading-tabs" data-tab-label="کلاینت" data-tab-default="0" markdown="1">
<div class="reading-panel" data-tab-title="ارتباط و پیام" markdown="1">

## تقسیم متن بلند، بدون ارسال

`parts = bt.split_text(text, max_chars=30)` متن ساده را به قطعاتی با حداکثر ۳۰ نویسه تقسیم می‌کند؛ `"".join(parts) == text` است. در نیمهٔ دوم بلندترین بازه‌ای که در همهٔ سقف‌ها جا می‌شود، ابتدا آخرین خط تازه، سپس آخرین فاصلهٔ Unicode را ترجیح می‌دهد و اگر نبود در مرز سقف جدا می‌کند. متن خالی `()` می‌دهد. ورودی باید هم حداکثر ۶۵۵۳۶ نویسه و هم حداکثر ۲۵۶ کیبی‌بایت UTF-8 باشد؛ حداکثر ۴۰۹۶ قطعه برمی‌گردد.

`max_chars` الزامی و در بازهٔ ۱ تا ۶۵۵۳۶ است؛ `max_utf8_bytes` و `max_utf16_units` اختیاری‌اند. در صورت تعیین، هر سقف باید عدد صحیح مثبت باشد (نه `bool`). همهٔ سقف‌ها هم‌زمان رعایت می‌شوند:

```python
parts = bt.split_text("سلام😀", max_chars=5, max_utf8_bytes=8, max_utf16_units=5)
# ("سلام", "😀")
```

اگر حتی یک code point در سقف داده‌شده جا نشود، `ValueError` می‌گیرید، بدون نتیجهٔ ناقص. اگر سقف‌های اختیاری را ندهید، رفتار تقسیم قبلی حفظ می‌شود.

سقف ۳۰ فقط یک انتخاب نمونه است، نه حد واقعی بله. تابع نه چیزی ارسال می‌کند، نه قالب‌بندی HTML/Markdown یا مرز ایموجی‌های مرکب را تضمین می‌کند. بعضی قطعات ممکن است فقط فاصله باشند و ارسال آن‌ها پذیرفته نشود. تصمیم ارسال و برخورد با خطا جداست.

<a id="send-text"></a>

## ارسال متن و کار با پیام ارسال‌شده

وقتی به یک گفتگو اعلان می‌فرستید و بعد می‌خواهید **همان پیام** را ویرایش یا سنجاق کنید، از `bot.send_text()` استفاده کنید. این متد یک فراخوانی `sendMessage` را از طریق مسیر سازگار `send_message()` انجام می‌دهد؛ خروجی را به‌جای دیکشنری خام به شکل `Message` می‌دهد. کتابخانه خودش ارسال را تکرار نمی‌کند؛ اگر کلاینت HTTP سفارشی را با `follow_redirects=True` ساخته‌اید، کلاینت می‌تواند در پاسخ ۳۰۷ یا ۳۰۸ همان درخواست را دوباره به مقصد تغییرمسیر ارسال کند. برای متن و پاسخ پیام، `follow_redirects=False` را انتخاب کنید (همان پیش‌فرض)؛ [تفاوت درخواست‌های محافظت‌شده](#protected-http-requests).

```python
sent = await bot.send_text(chat_id, "گزارش امروز آماده است.")
print(sent.message_id)
# اگر متن گزارش عوض شد، همان پیام را ویرایش کنید:
await sent.edit_text("نسخهٔ تازهٔ گزارش امروز آماده است.")
```

- `bot.send_text(chat_id, text, **params)` برای ارسال مستقیم و کار با `Message` است. گزینه‌های مستندِ [ارسال متن بله](https://docs.bale.ai/#sendmessage) مثل `reply_markup`، `reply_to_message_id` و `message_thread_id` بدون تغییر به همان درخواست می‌رسند.
- `bot.send_message(chat_id, text, **params)` همچنان دیکشنری خام می‌دهد، حتی اگر برخی فیلدها در پاسخ نباشد. اگر لازم است، دادهٔ خام مدل `send_text()` نیز در `sent.raw` در دسترس است.
- اگر داخل هندلر به یک پیام ورودی پاسخ می‌دهید، `message.reply("متن")` همچنان انتخاب ساده‌تر است؛ شناسهٔ پیام مرجع و تاپیکش را در صورت وجود خودش می‌گذارد.
- در پاسخ موفقِ بدون شناسهٔ عدد صحیح پیام و گفتگو، `send_text()` به‌جای ساخت مدل ناقص `ResponseError` می‌دهد. `send_text()`، `forward_message()` و `send_invoice()` برای مقصد عدد صحیح یا رشتهٔ رقم‌های انگلیسی با علامت منفی اختیاری، شناسهٔ مقصد را با پاسخ تطبیق می‌دهند؛ رشتهٔ درخواست تغییر نمی‌کند. برای مقصد نام‌دار مثل `@username` تطبیق عددی ممکن نیست. `message.answer()` و `message.reply()` نیز شناسهٔ گفتگوی برگشتی را بررسی می‌کنند. این خطا **بعد از درخواست** رخ می‌دهد. ارسال خودکار تکرار نمی‌شود؛ اگر نتیجه نامعلوم بود، پیش از تکرار وضعیت را بررسی کنید.

## ساخت کلاینت از متغیر محیطی

`Bot.from_env(variable="BALE_BOT_TOKEN", *, http_client=None) -> Bot` کلاینت را از توکن یک متغیر محیطی می‌سازد. این متد همگام است و خودش در زمان ساخت هیچ درخواست شبکه‌ای ارسال نمی‌کند.

| پارامتر | کاربرد |
| --- | --- |
| `variable: str` | نام متغیر محیطی؛ پیش‌فرض `BALE_BOT_TOKEN` |
| `http_client: httpx.AsyncClient \| None` | کلاینت HTTP اختیاری برای آزمون، تنظیمات خاص شبکه یا استفادهٔ مجدد |

```python
async with bt.Bot.from_env() as bot:       # BALE_BOT_TOKEN
    print(await bot.get_me())

async with bt.Bot.from_env("SUPPORT_BOT_TOKEN") as support:
    print(await support.get_me())
```

قبل از ساخت هر کلاینت، متغیر مربوط به همان بازو را تنظیم کنید. اگر متغیر انتخابی پیدا نشود یا مقدارش خالی یا فقط فاصله باشد، `ValueError` می‌گیرید. متن خطا فقط در حالت پیش‌فرض `BALE_BOT_TOKEN` را نام می‌برد؛ نام سفارشی و مقدار توکن را بازگو نمی‌کند. اگر نام متغیر نامعتبر باشد، خطای کلیِ نام نامعتبر می‌گیرید. متغیر سفارشی به پیش‌فرض برنمی‌گردد. به `Bot.from_env` یا `App.from_env` **نام متغیر** را بدهید، نه خود توکن. این متد فایل `.env` را به‌طور خودکار نمی‌خواند. امضای سازندهٔ `Bot(token, *, http_client=None)` ثابت است؛ خود توکن را بدهید، نه URL کامل. [اعتبارسنجی اولیهٔ توکن](reference.md)

اگر کلاینت HTTP را خودتان تزریق کرده‌اید، مسئول بستن آن نیز خودتان هستید؛ در غیر این صورت Batoon با خروج از `async with` یا `await bot.aclose()` کلاینت متعلق به خودش را می‌بندد. اگر کلاینت سفارشی هنگام دریافت پاسخ API با `raise_for_status()` خطای HTTP بدهد، Batoon همان وضعیت را بدون بازگویی URL درخواست گزارش می‌کند. اگر بدنه هنوز خوانده نشده باشد، کد بله و زمان انتظار را حدس نمی‌زند.

</div>

<div class="reading-panel" data-tab-title="مدیریت ربات" markdown="1">

<details markdown="1" class="guide-details">
<summary>مدیریت گفتگو، پروفایل، گروه و فرمان‌ها</summary>

## گرفتن اطلاعات گفتگو

`await bot.get_chat(chat_id)` اطلاعات گفتگو را در مدل `ChatFullInfo` برمی‌گرداند. مقصد می‌تواند شناسهٔ عددی یا نام کاربری کانال به شکل `@username` باشد.

```python
chat = await bot.get_chat(group_id)
if chat.type == "group":
    print(chat.id, chat.title)
```

اگر شناسه را به‌صورت عدد صحیح بدهید، شناسهٔ پاسخ باید دقیقاً همان عدد باشد؛ در غیر این صورت `ResponseError` می‌گیرید. برای ورودی متنی مثل `@username`، کتابخانه آن را به عدد تبدیل نمی‌کند و تطبیق عددی انجام نمی‌دهد.

این مدل فیلدهای اصلی `Chat`، توضیحات، بیو، لینک دعوت، شناسهٔ گروه دیدگاه‌ها و مدل `ChatPhoto` را در صورت وجود در پاسخ دارد. فیلدهای متنیِ اختیاری مثل عنوان، نام کاربری و توضیحات، در صورت نبودن یا داشتن نوع نامعتبر `None` هستند. مقدار اصلی در `chat.raw` حفظ می‌شود. اگر پاسخ یک دیکشنری برای عکس داشته باشد، چهار شناسهٔ آن باید رشتهٔ معتبر و غیرخالی باشند. دو شناسهٔ دانلود نمی‌توانند نشانی HTTP(S) یا جای‌نگهدار آپلود `attach://...` باشند؛ دو شناسهٔ یکتا همچنان رشته‌های شناسایی‌اند. دیکشنریِ ناقص یا شناسهٔ نامعتبر `ResponseError` می‌دهد. [مستندات getChat بله](https://docs.bale.ai/#getchat) · [مرجع مدل‌ها](reference.md)

### لینک دعوت: مشاهده با ایجاد یا تعویض فرق دارد

برای **مشاهده**، مقدار `chat.invite_link` را از همان `await bot.get_chat(chat_id)` بخوانید. طبق [مرجع بله](https://docs.bale.ai/#chatfullinfo)، `invite_link` و `linked_chat_id` رشته‌های اختیاری‌اند: اگر نیامده باشند یا نوعشان رشته نباشد، فیلد مدل `None` است. پاسخ اصلی در `chat.raw` می‌ماند؛ آن را یک‌جا در لاگ چاپ نکنید. هیچ‌یک از سه متد زیر فقط خواندنی نیست و وقتی لینک در اطلاعات گفتگو نیست، برنامه نباید خودش یکی از آن‌ها را اجرا کند.

| متد | اثر |
| --- | --- |
| `await bot.create_chat_invite_link(chat_id)` | برای گروه لینک تازه می‌سازد؛ این متد برای خواندن لینک قبلی نیست. |
| `await bot.revoke_chat_invite_link(chat_id, invite_link)` | همان لینک عضویت را باطل می‌کند. طبق مرجع، بله لینک جایگزین می‌سازد و برمی‌گرداند؛ لینک قبلی را دیگر پخش نکنید. |
| `await bot.export_chat_invite_link(chat_id)` | لینک دعوت تازه ایجاد می‌کند؛ اگر از قبل لینک وجود داشته باشد، قبلی را باطل می‌کند. دکمهٔ آن را «تعویض لینک» بنامید، نه «نمایش لینک». |

`chat_id` شناسهٔ عددی یا نام کاربری کانال است. برای ابطال، لینک فعلی را به شکل رشته بدهید. بله برای این سه متد نوع یا ساختار دقیق `result` و نام مجوز اختصاصی لازم برای هر متد را مشخص نکرده است. بنابراین خروجی همان **مقدار خام `result`** است (`Any`)، نه یک کلاس، رشته، یا دیکشنری تضمین‌شده. کتابخانه گزینه‌های مستندنشده مثل مدت اعتبار یا سقف عضو اضافه نکرده است. در خطا، وضعیت HTTP، کد بله و زمان انتظار احتمالی در `APIError` می‌مانند؛ متن آزاد خطای این سه متد عمداً در استثنا نمی‌آید چون ممکن است حاوی لینک خصوصی باشد.

```python
# در پنل مدیر، فقط وقتی مقصد و عمل «ایجاد» مشخص و تأیید شده‌اند:
result = await bot.create_chat_invite_link(chat_id)
# result را در لاگ چاپ نکنید. برای رابط کاربری، شکل دریافتی را بررسی کنید؛
# مقدار نامنتظر را خطای قابل بررسی بدانید، نه دلیل تلاش مجدد خودکار.
```

پیش از عملیات، اختیار کاربر درخواست‌کننده و گفتگوی هدف را بررسی کنید؛ خطای دسترسی بازو را به مدیر نشان دهید. در صورت قطع شبکه ممکن است تغییر در بله اعمال شده باشد. برای «اطمینان» دوباره ایجاد، ابطال یا تعویض نکنید. نتیجهٔ خام و لینک‌ها را فقط به گیرندهٔ مجاز نشان دهید؛ مخفی بودن لینک در نمایش مدل `ChatFullInfo` به معنی حذف آن از خروجی خام نیست.

[ایجاد لینک در بله](https://docs.bale.ai/#createchatinvitelink) · [ابطال لینک](https://docs.bale.ai/#revokechatinvitelink) · [تعویض لینک](https://docs.bale.ai/#exportchatinvitelink)

## چه اطلاعاتی از اعضای گفتگو در دسترس است؟

| نیاز | متد |
| --- | --- |
| فهرست مدیران | `await bot.get_chat_administrators(chat_id)` |
| وضعیت یک عضو با شناسهٔ معلوم | `await bot.get_chat_member(chat_id, user_id)` |
| تعداد اعضا | `await bot.get_chat_members_count(chat_id)` |

در `get_chat_member`، شناسهٔ گفتگو عدد صحیح یا رشتهٔ غیرخالی است و شناسهٔ عضو باید عدد صحیح باشد، نه رشته یا `True` و `False`. ورودی نامعتبر پیش از درخواست رد می‌شود و اگر شناسهٔ عضو در پاسخ با شناسهٔ درخواستی فرق کند، `ResponseError` می‌گیرید.

در API رسمی بازوی بله متدی برای گرفتن فهرست کامل اعضای گروه یا کانال مستند نشده است. تعداد اعضا فقط یک عدد برمی‌گرداند. [متدهای رسمی گفتگو در بله](https://docs.bale.ai/#getchatadministrators)

## مدیریت عضویت و دسترسی مدیر (عملیات واقعی)

این سه متد **وضعیت گفتگو را تغییر می‌دهند**. برای نمایش نقش فعلی از `get_chat_member` استفاده کنید، نه این متدها. در رابط مدیریتی، پیش از فراخوانی، مجوز کاربرِ درخواست‌کننده را بررسی کنید و خود گفتگو، عضو هدف و تغییر موردنظر را برای تأیید نشان دهید. بازو هم باید در گروه یا کانال مدیر باشد و مجوز لازم برای همان عمل را داشته باشد. این متدها فقط یک درخواست می‌فرستند؛ اگر نتیجهٔ شبکه نامشخص شد، عملیات را کورکورانه تکرار نکنید.

| فراخوانی | اثر |
| --- | --- |
| `await bot.ban_chat_member(chat_id, user_id)` | عضو را مسدود می‌کند؛ تا رفع مسدودیت حتی با لینک دعوت نمی‌تواند به گروه یا کانال برگردد. |
| `await bot.unban_chat_member(chat_id, user_id)` | رفع مسدودیت؛ شخص خودکار دوباره عضو نمی‌شود. کتابخانه **همیشه به‌طور پیش‌فرض** `only_if_banned=True` می‌فرستد تا عضوی که مسدود نیست حذف نشود. |
| `await bot.promote_chat_member(chat_id, user_id, can_invite_users=True)` | درخواست تغییر مجوز مدیریتی می‌فرستد؛ فقط گزینه‌هایی که صریحاً داده‌اید در درخواست می‌آیند. |

`chat_id` شناسهٔ عددی گفتگو یا رشته‌ای مثل نام کاربری کانال است؛ `user_id` شناسهٔ عددی عضو است، نه نام نمایشی او. خروجی هر سه متد بولی است؛ خطای بله (مثلاً نداشتن مجوز) به‌شکل `APIError` به برنامه برمی‌گردد. کتابخانه از روی این خطا خودش مجوز نمی‌گیرد یا دوباره درخواست نمی‌زند.

**هشدار رفع مسدودیت:** اگر عمداً `only_if_banned=False` بدهید، رفتار عمومی بله می‌تواند حتی کاربری را که همین حالا عضو است از گفتگو خارج کند. برای رفع عادی مسدودیت، گزینه را تغییر ندهید.

مجوزهای پذیرفته‌شده در `promote_chat_member`: `can_change_info` برای اطلاعات گفتگو، `can_post_messages` برای ارسال پست، `can_edit_messages` برای ویرایش پیام، `can_delete_messages` برای حذف پیام، `can_manage_video_chats` برای مدیریت تماس ویدیویی، `can_invite_users` برای دعوت عضو و `can_restrict_members` برای محدودکردن اعضا. حداقل یک مجوز را با `True` یا `False` بدهید. `None` یا حذف گزینه یعنی کتابخانه آن را نمی‌فرستد؛ اینکه سرور با بقیهٔ مجوزها چه می‌کند را از روی حذف فیلد فرض نکنید. طبق مرجع بله، فرستادن **همهٔ مجوزها با مقدار False** به معنی تنزل مدیر است.

[مسدودسازی در بله](https://docs.bale.ai/#banchatmember) · [رفع مسدودیت](https://docs.bale.ai/#unbanchatmember) · [تغییر مجوز مدیر](https://docs.bale.ai/#promotechatmember)

**لینک دعوت را برای «مشاهده» تعویض نکنید:** اطلاعات فعلی گفتگو را می‌توانید با `bot.get_chat(chat_id)` بخوانید؛ `invite_link` ممکن است در پاسخ وجود نداشته باشد. `exportChatInviteLink` فقط خواندن نیست: بله لینک قبلی را در صورت وجود باطل و لینک تازه می‌سازد. `revokeChatInviteLink` هم لینک مشخص را باطل و لینک جایگزین ایجاد می‌کند. لینک دعوت خصوصی را در لاگ چاپ نکنید. [مرجع لینک‌های دعوت](https://docs.bale.ai/#createchatinvitelink)

## نمایش تعداد اعضا با فرمان /stats

این مثال تعداد اعضای یک گروه یا کانال مشخص را نشان می‌دهد. بعد از [تنظیم توکن](quickstart.md)، `BALE_STATS_CHAT` را روی شناسهٔ عددی گفتگو یا نام کاربری کانال مثل `@my_channel` بگذارید. سپس کد را اجرا کنید و در گفتگوی بازو `/stats` بفرستید.

```python
import os

import batoon as bt

router = bt.Router()
target = os.environ["BALE_STATS_CHAT"]
target_chat_id = target if target.startswith("@") else int(target)
bot = bt.Bot(os.environ["BALE_BOT_TOKEN"])


@router.command("stats")
async def stats(message: bt.Message):
    count = await bot.get_chat_members_count(target_chat_id)
    await message.reply(f"تعداد اعضا: {count}")


bt.run_polling(bot, router)
```

خروجی متد یک `int` است. برای شمردن اعضای همان گروهی که فرمان در آن اجرا شده، به‌جای `target_chat_id` از `message.chat.id` استفاده کنید. بازو باید به گفتگوی مقصد دسترسی داشته باشد. [مستندات getChatMembersCount بله](https://docs.bale.ai/#getchatmemberscount)

## ثبت و خواندن منوی فرمان‌ها

`set_my_commands()` فهرست فرمان‌هایی را تعیین می‌کند که بله هنگام نوشتن `/` در گفتگوی خصوصی پیشنهاد می‌دهد. نام فرمان را بدون `/` بنویسید. هر ثبت، کل فهرست قبلی را جایگزین می‌کند. اگر بازو فرمان‌های دیگری هم دارد، همه را در همان فهرست بگذارید. [مستندات منوی فرمان بله](https://docs.bale.ai/#setmycommands)

این مثال `/stats` را با توضیح ثبت می‌کند و سپس فهرست فعلی را می‌خواند.

```python
import asyncio
import os

import batoon as bt


async def main():
    async with bt.Bot(os.environ["BALE_BOT_TOKEN"]) as bot:
        registered = await bot.set_my_commands([
            bt.BotCommand("stats", "نمایش تعداد اعضای گفتگو"),
        ])
        if not registered:
            return

        for item in await bot.get_my_commands():
            print(f"/{item.command} — {item.description}")


asyncio.run(main())
```

`get_my_commands()` یک `list[BotCommand]` می‌دهد. پیشنهاد فرمان در منوی بله و ثبت هندلر در Router دو کار جداگانه‌اند. برای پاسخ دادن به فرمان از [هندلر /stats](#stats) استفاده کنید.

### پاک کردن منوی فرمان‌ها

`await bot.delete_my_commands()` همهٔ پیشنهادهای ثبت‌شده در منوی فرمان بله را پاک می‌کند و نتیجهٔ بولی برمی‌گرداند. هندلرهای ثبت‌شده در Router همچنان فرمان‌های دستی را پردازش می‌کنند. [مستندات deleteMyCommands بله](https://docs.bale.ai/#deletemycommands)

```python
if await bot.delete_my_commands():
    print(await bot.get_my_commands())  # []
```

مثلاً بعد از پاک کردن منو، اگر [هندلر /stats](#stats) همچنان ثبت شده باشد، کاربری که `/stats` را دستی بفرستد پاسخ می‌گیرد.

## گرفتن فهرست مدیران دارای مجوز سنجاق

`await bot.get_chat_administrators(chat_id)` فهرست مدیران گفتگو را به‌شکل `list[ChatMember]` برمی‌گرداند. برای پیدا کردن کسانی که می‌توانند پیام سنجاق کنند، مالک را با نقش `creator` و مدیران مجاز را با `can_pin_messages is True` پیدا کنید. اگر بله مقدار یک مجوز را نفرستد، آن فیلد `None` است.

```python
async def find_pin_admins(bot, chat_id):
    members = await bot.get_chat_administrators(chat_id)
    return [
        member.user
        for member in members
        if member.status == "creator"
        or (member.status == "administrator" and member.can_pin_messages is True)
    ]


for user in await find_pin_admins(bot, group_id):
    print(user.id, user.first_name)
```

مثال با یک درخواست، کاربرهای مجاز را پیدا می‌کند. [مستندات getChatAdministrators بله](https://docs.bale.ai/#getchatadministrators) · [فیلدهای ChatMember](reference.md)

<a id="chat-admin"></a>

## تغییر مشخصات گفتگو و برداشتن همهٔ پین‌ها

این متدها **گروه یا کانال مقصد** را تغییر می‌دهند، نه پروفایل بازو. برای مقصد `chat_id` عددی یا نام کاربری کانال با `@` بدهید. قبل از پیاده‌سازی فرمانی برای این کارها، هم دسترسی بازو در بله را بررسی کنید و هم مطمئن شوید کسی که فرمان را در برنامهٔ شما اجرا می‌کند اجازهٔ مدیریت همان گفتگو را دارد.

| کار | روش | اثر و دسترسی |
| --- | --- | --- |
| تغییر عنوان | `await bot.set_chat_title(chat_id, title)` | عنوان برای اعضای گفتگو تغییر می‌کند. برای گفتگوی خصوصی نیست. |
| تغییر توضیحات | `await bot.set_chat_description(chat_id, description)` | توضیحات گروه یا کانال را عوض می‌کند. |
| حذف عکس گفتگو | `await bot.delete_chat_photo(chat_id)` | عکس فعلی گروه یا کانال را حذف می‌کند. برای گفتگوی خصوصی نیست. |
| برداشتن همهٔ پین‌ها | `await bot.unpin_all_chat_messages(chat_id)` | همهٔ پین‌های مقصد را برمی‌دارد، اما پیام‌ها را حذف نمی‌کند. برای گروه و کانال، بازو باید مدیر و دارای `can_pin_messages` باشد. بله در گفتگوی خصوصی بازو با کاربر هم این متد را مستند کرده است. |

```python
# داخل تابع async، پس از بررسی هویت مدیر و تأیید مقصد:
await bot.set_chat_title(chat_id, "گروه آموزش")
```

- `title` و `description` باید رشته باشند. Batoon متن را کوتاه یا اصلاح نمی‌کند و سقف حدسی نمی‌گذارد؛ پذیرش متن با بله است. دسترسی تغییر اطلاعات گفتگو (مثل `can_change_info` برای تغییر عنوان و عکس) را در بله تنظیم کنید.
- برای حذف عکس یا برداشتن همهٔ پین‌ها، قبل از اجرا تأیید جداگانه بگیرید و نام مقصد را به مدیر نشان دهید. برای برداشتن یک پین مشخص، از `bot.unpin_chat_message(chat_id, message_id)` استفاده کنید، نه متد برداشتن همه.
- بله برای برداشتن همهٔ پین‌ها `true` را در حالت موفق مستند کرده؛ اگر پاسخ موفق خروجی غیربولی داشته باشد، Batoon `ResponseError` می‌دهد. نوع خروجی سه متد دیگر در مرجع عمومی بله مشخص نشده است؛ Batoon همان مقدار `result` را بدون تبدیل برمی‌گرداند و نوع ثابتی را تضمین نمی‌کند. اگر بله درخواست را نپذیرد (مثلاً دسترسی کافی نباشد)، `APIError` می‌گیرید.
- هر فراخوانی فقط همان درخواست را می‌فرستد. Batoon قبل از آن دسترسی را از بله استعلام نمی‌کند و عملیات دیگری مثل حذف پیام یا تغییر مجوزها را انجام نمی‌دهد.

[عنوان گفتگو](https://docs.bale.ai/#setchattitle) · [توضیحات](https://docs.bale.ai/#setchatdescription) · [حذف عکس](https://docs.bale.ai/#deletechatphoto) · [برداشتن همهٔ پین‌ها](https://docs.bale.ai/#unpinallchatmessages)

## تنظیم و خواندن متن معرفی بازو

`set_my_description(description)` متن خوش‌آمد را که در گفتگوی خالی با بازو دیده می‌شود تنظیم می‌کند و نتیجهٔ بولی برمی‌گرداند. متن حداکثر ۵۱۲ کاراکتر است. برای پاک کردن آن، رشتهٔ خالی بدهید. متن کوتاه صفحهٔ پروفایل در بله تنظیم جداگانه‌ای دارد. [مستندات متن معرفی در بله](https://docs.bale.ai/#setmydescription)

این مثال متن معرفی را تنظیم می‌کند و مقدار ثبت‌شده را می‌خواند.

```python
import asyncio
import os

import batoon as bt


async def main():
    async with bt.Bot(os.environ["BALE_BOT_TOKEN"]) as bot:
        saved = await bot.set_my_description(
            "سلام! برای دیدن تعداد اعضا، فرمان /stats را بفرست."
        )
        if saved:
            print(await bot.get_my_description())


asyncio.run(main())
```

`get_my_description()` خود متن را به‌صورت `str` برمی‌گرداند. اگر بازو متن معرفی نداشته باشد، خروجی `""` است.

## تنظیم و خواندن معرفی کوتاه پروفایل

`set_my_short_description(short_description)` معرفی کوتاه صفحهٔ پروفایل بازو را تنظیم می‌کند و نتیجهٔ بولی برمی‌گرداند. متن حداکثر ۲۵۵ کاراکتر است. برای پاک کردنش رشتهٔ خالی بدهید. متن خوش‌آمد گفتگوی خالی با `set_my_description()` تنظیم می‌شود. [مستندات معرفی کوتاه بله](https://docs.bale.ai/#setmyshortdescription)

پس از تنظیم `BALE_BOT_TOKEN`، این مثال معرفی کوتاه را ثبت می‌کند و مقدار ثبت‌شده را می‌خواند.

```python
import asyncio
import os

import batoon as bt


async def main():
    async with bt.Bot(os.environ["BALE_BOT_TOKEN"]) as bot:
        saved = await bot.set_my_short_description("نمایش آمار گروه")
        if saved:
            print(await bot.get_my_short_description())


asyncio.run(main())
```

`get_my_short_description()` متن معرفی کوتاه را به‌صورت `str` برمی‌گرداند.

## تنظیم و خواندن نام نمایشی بازو

میان‌برهای تایپ‌دارِ تغییر نام، معرفی، تنظیمات و ساخت/ویرایش/حذف موضوع خصوصی تغییر مسیر HTTP را دنبال نمی‌کنند؛ `bot.call()` خام سیاست کلاینت HTTP را حفظ می‌کند.

`set_my_name(name)` نام نمایشی بازو را تنظیم می‌کند و نتیجهٔ بولی برمی‌گرداند. طبق مستندات بله، نام باید بین ۱ تا ۶۴ کاراکتر باشد. نام کاربری `@username` از مسیر جداگانه‌ای مدیریت می‌شود. `get_my_name()` نام فعلی را به‌صورت `str` برمی‌گرداند. [مستندات نام بازو در بله](https://docs.bale.ai/#setmyname)

پس از تنظیم `BALE_BOT_TOKEN`، این مثال نام «آمار گروه» را ثبت می‌کند و نام فعلی را می‌خواند.

```python
import asyncio
import os

import batoon as bt


async def main():
    async with bt.Bot(os.environ["BALE_BOT_TOKEN"]) as bot:
        if await bot.set_my_name("آمار گروه"):
            print(await bot.get_my_name())


asyncio.run(main())
```

## تنظیم عکس پروفایل بازو از روی فایل

`set_my_profile_photo(Path("logo.jpg"))` تصویر ثابت را از روی سیستم آپلود می‌کند و نتیجهٔ بولی برمی‌گرداند. بله برای عکس پروفایل آپلود فایل تازه می‌خواهد. [مستندات عکس پروفایل بازو در بله](https://docs.bale.ai/#setmyprofilephoto)

پس از تنظیم `BALE_BOT_TOKEN`، فایل `logo.jpg` را در پوشه‌ای بگذارید که اسکریپت را از آن اجرا می‌کنید.

```python
import asyncio
import os
from pathlib import Path

import batoon as bt


async def main():
    async with bt.Bot(os.environ["BALE_BOT_TOKEN"]) as bot:
        if await bot.set_my_profile_photo(Path("logo.jpg")):
            print("عکس پروفایل بازو تنظیم شد.")


asyncio.run(main())
```

اگر مسیر فایل پیدا نشود، `FileNotFoundError` دریافت می‌کنید. آپلود عکس پروفایل تغییر مسیر HTTP را دنبال نمی‌کند، حتی اگر این گزینه در کلاینت HTTP سفارشی روشن باشد.

### پاک کردن عکس پروفایل بازو

`await bot.remove_my_profile_photo()` عکس پروفایل فعلی را در بله حذف می‌کند. ورودی نمی‌گیرد و نتیجهٔ بولی برمی‌گرداند. [مستندات حذف عکس پروفایل بازو در بله](https://docs.bale.ai/#removemyprofilephoto)

پس از تنظیم `BALE_BOT_TOKEN`، می‌توانید این اسکریپت را جداگانه اجرا کنید.

```python
import asyncio
import os

import batoon as bt


async def main():
    async with bt.Bot(os.environ["BALE_BOT_TOKEN"]) as bot:
        if await bot.remove_my_profile_photo():
            print("عکس پروفایل بازو پاک شد.")


asyncio.run(main())
```

## تنظیم عضویت در گروه و تاپیک‌های خصوصی

`set_my_settings()` تنظیمات بازو را تغییر می‌دهد و نتیجهٔ بولی برمی‌گرداند. هر گزینه با `True` فعال و با `False` غیرفعال می‌شود. گزینه‌ای که مقدار ندهید یا `None` بگذارید، از درخواست حذف می‌شود تا مقدار قبلی آن حفظ شود. [مستندات تنظیمات بازو در بله](https://docs.bale.ai/#setmysettings)

| گزینه | کاربرد |
| --- | --- |
| `can_join_groups` | اجازهٔ اضافه شدن بازو به گروه‌ها |
| `has_topics_enabled` | فعال بودن تاپیک در گفتگوی خصوصی بازو |
| `allows_users_to_create_topics` | اجازهٔ ساخت و حذف تاپیک توسط کاربر در گفتگوی خصوصی |

پس از تنظیم `BALE_BOT_TOKEN`، این مثال دو گزینهٔ اول را فعال می‌کند.

```python
import asyncio
import os

import batoon as bt


async def main():
    async with bt.Bot(os.environ["BALE_BOT_TOKEN"]) as bot:
        updated = await bot.set_my_settings(
            can_join_groups=True,
            has_topics_enabled=True,
        )
        if updated:
            print("عضویت در گروه‌ها و تاپیک‌های خصوصی فعال شدند.")


asyncio.run(main())
```

## ساخت تاپیک و ارسال پیام در آن

`await bot.create_forum_topic(chat_id, name)` در گفتگوی خصوصی بازو یک موضوع می‌سازد و مدل `ForumTopic` را برمی‌گرداند. ابتدا قابلیت تاپیک را با `await bot.set_my_settings(has_topics_enabled=True)` فعال کنید. شناسهٔ گفتگو باید عددی باشد و نام موضوع بین ۱ تا ۶۴ کاراکتر است. این قابلیت در بله برای گفتگوهای خصوصی بازو ارائه شده است. [مستندات ساخت موضوع بله](https://docs.bale.ai/#createforumtopic)

مثال زیر فرمان `/support` را در گفتگوی خصوصی می‌گیرد، یک تاپیک می‌سازد و اولین پیام را در همان تاپیک می‌فرستد.

```python
import os

import batoon as bt

router = bt.Router()
bot = bt.Bot(os.environ["BALE_BOT_TOKEN"])


@router.command("support", filter=bt.filters.chat_type("private"))
async def support(message: bt.Message):
    topic = await bot.create_forum_topic(message.chat.id, "پشتیبانی")
    await bot.send_message(
        message.chat.id,
        "سلام! درخواستت رو همین‌جا بنویس.",
        message_thread_id=topic.message_thread_id,
    )


bt.run_polling(bot, router)
```

کد را پس از [تنظیم توکن](quickstart.md) اجرا کنید و `/support` بفرستید. `chat_id` گفتگوی خصوصی را مشخص می‌کند و `message_thread_id` موضوع داخل همان گفتگو را. برای ارسال‌های بعدی در همان موضوع، این دو شناسه را نگه دارید.

### خواندن شناسهٔ تاپیک پیام دریافتی

`message.message_thread_id` شناسهٔ عددی تاپیکی است که پیام در آن دریافت شده. اگر بله شناسهٔ تاپیک را نفرستد، مقدار آن `None` است. این هندلر را به نمونهٔ قبلی اضافه کنید و بعد از ساخت موضوع، داخل همان تاپیک پیام بفرستید.

```python
@router.on_message
async def show_thread(message: bt.Message):
    thread_id = message.message_thread_id
    if thread_id is None:
        return
    await message.reply(f"شناسهٔ این تاپیک: {thread_id}")
```

`message.reply()` به‌طور پیش‌فرض در همان تاپیک جواب می‌دهد. برای پیگیری بعدی، `message.chat.id` و `thread_id` را کنار هم ذخیره کنید و هنگام ارسال مستقیم، هر دو را به `bot.send_message()` بدهید.

### خوش‌آمدگویی هنگام ساخت تاپیک

وقتی بله پیام سرویس ساخت تاپیک را بفرستد، `message.forum_topic_created` یک مدل `ForumTopicCreated` است، حتی اگر بدنهٔ رویداد خالی باشد. برای پیام عادی مقدار آن `None` است. دادهٔ خود رویداد در `event.raw` و شناسهٔ تاپیک در `message.message_thread_id` قرار دارد. [ساختار رویداد در بله](https://docs.bale.ai/#forumtopiccreated)

این هندلر را پیش از `run_polling()` به نمونهٔ ساخت تاپیک اضافه کنید. فیلتر آمادهٔ `bt.filters.forum_topic_created` پیام سرویس را جدا می‌کند؛ لازم نیست هندلر عمومی پیام را عوض کنید. فیلتر به وجود شناسهٔ تاپیک کاری ندارد، پس قبل از ارسال، `message.message_thread_id` را جدا بررسی کنید.

```python
@router.on_message(bt.filters.forum_topic_created)
async def welcome_new_topic(message: bt.Message):
    thread_id = message.message_thread_id
    if thread_id is None:
        return

    await bot.send_message(
        message.chat.id,
        "به تاپیک جدید خوش اومدی! درخواستت رو همین‌جا بنویس.",
        message_thread_id=thread_id,
    )
```

### تغییر نام تاپیک پشتیبانی

برای تغییر نام تاپیک موجود، شناسهٔ گفتگوی خصوصی و شناسهٔ تاپیک را که موقع ساخت ذخیره کرده‌اید به `edit_forum_topic()` بدهید.

```python
async def resolve_support_topic(bot: bt.Bot, chat_id: int, topic: bt.ForumTopic):
    renamed = await bot.edit_forum_topic(
        chat_id, topic.message_thread_id, "پشتیبانی · حل شد",
    )
    if renamed:
        print("عنوان تاپیک تغییر کرد.")
```

متد نتیجهٔ بولی برمی‌گرداند و شناسهٔ تاپیک برای پیام‌های بعدی همان است. نام تازه حداکثر ۶۴ کاراکتر است. بله رشتهٔ خالی را به معنی حفظ نام فعلی در نظر می‌گیرد. این متد برای گفتگوی خصوصی با تاپیک فعال است. [مستندات ویرایش تاپیک بله](https://docs.bale.ai/#editforumtopic)

### حذف تاپیک آزمایشی

`delete_forum_topic()` تاپیک مشخص‌شده را در گفتگوی خصوصی بازو حذف می‌کند و نتیجهٔ بولی برمی‌گرداند. تاپیک‌های گفتگوی خصوصی باید برای بازو فعال باشند. [مستندات حذف تاپیک بله](https://docs.bale.ai/#deleteforumtopic)

این مثال اول یک تاپیک آزمایشی می‌سازد و بعد با شناسهٔ برگشتی همان تاپیک را حذف می‌کند.

```python
async def test_topic_cleanup(bot: bt.Bot, private_chat_id: int):
    topic = await bot.create_forum_topic(private_chat_id, "تاپیک آزمایشی")
    deleted = await bot.delete_forum_topic(private_chat_id, topic.message_thread_id)
    if deleted:
        print("تاپیک آزمایشی حذف شد.")
```

تابع را با یک کلاینت `Bot` باز و شناسهٔ عددی گفتگوی خصوصی آزمایشی فراخوانی کنید. برای حذف تاپیکی که از قبل ساخته شده، شناسهٔ ذخیره‌شدهٔ همان تاپیک را بدهید.

<a id="leave-chat"></a>

## خارج کردن بازو از گروه یا کانال

`await bot.leave_chat(chat_id)` عضویت **خود بازو** را از گروه یا کانال مقصد برمی‌دارد. `chat_id` را به‌شکل شناسهٔ عددی یا نام کاربری کانال با `@` بدهید. در صورت موفقیت بله `True` برمی‌گرداند.

```python
# فقط پس از تأیید مدیر مجاز و بررسی مقصد:
left = await bot.leave_chat(test_group_id)
```

این متد عضو دیگری را اخراج نمی‌کند و پیام‌ها را حذف نمی‌کند. پس از خروج، بازو دیگر به‌عنوان عضو به گفتگو دسترسی ندارد. برای استفادهٔ دوباره، فردی که اجازهٔ افزودن عضو دارد باید بازو را دوباره اضافه کند و اگر لازم است مجوزهایش را دوباره تنظیم کند. خروج را به خاموش کردن یا راه‌اندازی برنامه وصل نکنید؛ آن را فقط برای مقصد تأییدشده اجرا کنید. اگر پاسخ قطعی نگرفتید، پیش از تکرار درخواست، وضعیت عضویت را بررسی کنید.

[قرارداد رسمی خروج بازو از گفتگو](https://docs.bale.ai/#leavechat)

<a id="typing-before-report"></a>

## نمایش وضعیت «در حال نوشتن» پیش از ساخت گزارش

`await bot.send_chat_action(chat_id, "typing")` وضعیت «در حال نوشتن» را بدون ایجاد پیام در گفتگو نشان می‌دهد و نتیجهٔ بولی برمی‌گرداند. طبق مستندات بله، وضعیت حداکثر ۶ ثانیه نمایش داده می‌شود. [مستندات sendChatAction بله](https://docs.bale.ai/#sendchataction)

داخل هندلر یک پیام عادی، `await message.typing()` میان‌بری است که شناسهٔ گفتگوی همان پیام را خودش برمی‌دارد. فقط یک بار درخواست می‌فرستد؛ برای گزارش طولانی، خودش علامت را تمدید نمی‌کند. اگر گزارش از یک تاپیک درخواست شده، این علامت را کنار بگذارید و گزارش را با `message.reply(...)` در همان تاپیک بفرستید؛ `message.typing()` روی پیام تاپیک‌دار پیش از درخواست `ValueError` می‌دهد، نه اینکه علامت را به گفتگوی اصلی بفرستد.

پس از [تنظیم توکن](quickstart.md)، این نمونه را اجرا کنید و در یک گروه معمولی که بازو عضو آن است، `/report` بفرستید. بازو ابتدا وضعیت نوشتن را می‌فرستد، سپس عنوان گروه و تعداد اعضا را می‌خواند و گزارش را پاسخ می‌دهد.

```python
import os

import batoon as bt

router = bt.Router()
bot = bt.Bot(os.environ["BALE_BOT_TOKEN"])


@router.command("report", filter=bt.filters.chat_type("group"))
async def report(message: bt.Message):
    await message.typing()
    chat = await message.get_chat_info()
    count = await message.get_chat_members_count()
    await message.reply(f"گزارش {chat.title or 'گروه'}\nتعداد اعضا: {count}")


bt.run_polling(bot, router)
```

عمل‌های مستند دیگر `upload_photo`، `record_video`، `upload_video`، `record_voice`، `upload_voice` و `choose_sticker` هستند.

<a id="ask-review"></a>

## دعوت اختیاری کاربر به ثبت نظر

`await bot.ask_review(user_id, delay_seconds)` از بله می‌خواهد فرم رسمی ثبت یا ویرایش امتیاز و نظر دربارهٔ **همین بازو** را به کاربر نشان دهد. این متد نظر ثبت نمی‌کند و متن یا امتیاز کاربر را به برنامهٔ شما برنمی‌گرداند.

هر دو آرگومان لازم‌اند: `user_id` شناسهٔ عددی **خود کاربر** است، نه شناسهٔ گروه یا نام کاربری؛ `delay_seconds` تأخیر در نمایش فرم به ثانیه است و باید عدد صحیح و غیرمنفی باشد. برای درخواست بدون تأخیر `0` بدهید. بله تأخیر را اعمال می‌کند و Batoon در برنامهٔ شما منتظر نمایش فرم نمی‌ماند.

```python
# فقط بعد از انتخاب گزینهٔ «می‌خواهم نظر بدهم» توسط خود کاربر:
accepted = await bot.ask_review(user_id, delay_seconds=0)
```

- `True` یعنی درخواست موفق بوده، نه این‌که فرم حتماً دیده شده یا کاربر نظری داده است. بله می‌تواند به‌دلیل شرایط کاربر فرم را نمایش ندهد. فرم فقط در کلاینت‌های پشتیبانی‌شده و زمانی که کاربر در صفحهٔ بازو یا مینی‌اپ آن است نمایش داده می‌شود.
- پس از انجام یک کار مفید، به کاربر امکان انتخاب بدهید؛ ثبت نظر نباید شرط استفاده از بازو باشد. این متد را برای هر پیام، هنگام `/start` یا به‌شکل انبوه اجرا نکنید. اگر نتیجهٔ درخواست نامشخص بود، درخواست را خودکار تکرار نکنید.

[قرارداد بله و شرایط نمایش فرم](https://docs.bale.ai/#askreview)

</details>

</div>

<div class="reading-panel" data-tab-title="مخاطب و عملیات" markdown="1">

<a id="send-contact-location"></a>

## ارسال مخاطب و موقعیت روی نقشه

وقتی کاربر اطلاعات تماس یا نشانی یک محل عمومی را از بازو می‌خواهد، می‌توانید به‌جای متن ساده یک **کارت مخاطب** یا **نقطه روی نقشه** بفرستید. هر دو متد `Message` برمی‌گردانند؛ مثلاً برای دسترسی به شناسهٔ پیام ارسال‌شده از `sent.message_id` استفاده کنید.

این مثال‌ها برای استفاده در یک تابع async هستند که `bot` و `chat_id` را در اختیار دارد. شمارهٔ اول نمونه است و برای ارسال واقعی باید با شمارهٔ مجاز جایگزین شود.

```python
# کارت تماس پشتیبانی با شمارهٔ ساختگی
sent = await bot.send_contact(chat_id, "00000000000", "پشتیبانی", last_name="آموزش")

# یک نقطهٔ نمونه روی نقشه برای نشانی یک محل عمومی
sent = await bot.send_location(chat_id, 35.70, 51.40, horizontal_accuracy=30)
```

| متد | آرگومان‌های لازم | آرگومان‌های اختیاری |
| --- | --- | --- |
| `bot.send_contact(...)` | `chat_id` (عدد یا رشته)، `phone_number` (رشته یا عدد صحیح)، `first_name` (رشته) | `last_name=None`، `reply_to_message_id=None`، `reply_markup=None` |
| `bot.send_location(...)` | `chat_id` (عدد یا رشته)، `latitude` و `longitude` (عدد) | `horizontal_accuracy=None`، `reply_to_message_id=None`، `reply_markup=None` |

- شماره تلفن را معمولاً در **گیومه** بنویسید تا صفر اول یا علامت `+` حذف نشود. Batoon رشته را تغییر نمی‌دهد و معتبر بودن شماره را تضمین نمی‌کند؛ اگر عدد صحیح می‌دهید باید مثبت باشد. نام کوچک و رشتهٔ شماره نباید خالی یا فقط فاصله باشند.
- عرض جغرافیایی از ۹۰− تا ۹۰ و طول از ۱۸۰− تا ۱۸۰ است. `horizontal_accuracy` شعاع تقریبی عدم قطعیت به **متر** است، از ۰ تا ۱۵۰۰. فقط عدد متناهی پذیرفته می‌شود. این متد فقط **یک نقطهٔ ثابت** می‌فرستد؛ موقعیت کاربر را دنبال نمی‌کند. گزینه‌هایی مثل `live_period` یا `message_thread_id` در جدول رسمی `sendLocation` نیامده‌اند و در امضای این متد وجود ندارند.
- گزینه‌های اختیاری را با اسم بدهید. برای پاسخ به پیام ورودی، `reply_to_message_id=message.message_id` را بدهید. برای منو از [کیبورد اینلاین، کیبورد پاسخ یا حذف کیبورد](keyboard.md) استفاده کنید. دیکشنری خام معتبر بله هم پذیرفته می‌شود.
- این متدها شماره یا موقعیت را **از کاربر دریافت نمی‌کنند**. شماره یا موقعیت خصوصی شخص دیگری را بدون رضایت او برای گیرندهٔ مشخص نفرستید. شماره و مختصات خصوصی را در لاگ یا مثال عمومی نگذارید.

[قرارداد رسمی sendContact](https://docs.bale.ai/#sendcontact) · [قرارداد رسمی sendLocation](https://docs.bale.ai/#sendlocation)

<details markdown="1" class="guide-details">
<summary>کیف پول و متدهای تخصصی</summary>

## مشاهدهٔ رویدادهای کیف پول و استعلام تراکنش

این امکانات **برای خواندن** هستند: صورتحساب نمی‌فرستند، پرداخت را تأیید نمی‌کنند و سفارش را تحویل نمی‌دهند. **Batoon با این قابلیت به‌تنهایی پردازشگر آمادهٔ پرداخت نیست.** شناسه‌ها، payload، اطلاعات پرداخت‌کننده و پاسخ خام تراکنش را در گزارش عمومی چاپ نکنید.

| کجا | چه چیزی می‌خوانید؟ |
| --- | --- |
| `message.invoice` → `Invoice` | پیامِ درخواست پول، نه رسید. شامل `title`، `description` و `total_amount` است. |
| `update.pre_checkout_query` → `PreCheckoutQuery` | درخواست تصمیم بازو **پیش از پرداخت نهایی**. شامل `id`، `payer` (فیلد رسمی `from` از نوع `User`)، `currency`، `total_amount` و `invoice_payload` است. |
| `message.successful_payment` → `SuccessfulPayment` | اطلاعات رسید بله: `currency`، `total_amount`، `invoice_payload`، `telegram_payment_charge_id` و `provider_payment_charge_id`. نام فیلد اولِ شناسه دقیقاً همین است؛ در پرداخت کیف پول معادل شناسهٔ درخواست پیش‌پرداخت است. شناسهٔ پیگیری ارائه‌دهنده فیلدی جداگانه است. |

دادهٔ غایب یا با نوع نامعتبر در این نما `None` است؛ دادهٔ خام اصلی در `message.raw` یا `update.raw` باقی می‌ماند. مبلغ کیف پول بله عدد صحیح **ریال** است؛ کتابخانه آن را به تومان یا عدد اعشاری تبدیل نمی‌کند. مقدار ارز دریافتی را بدون حدس برمی‌گرداند؛ قبل از ثبت سفارش، مطابقت با `IRR` و مبلغ دقیق سفارش را بررسی کنید.

**مسیریابی اختیاری:** با `@app.on_pre_checkout_query` یا `@router.on_pre_checkout_query` می‌توانید **یک** هندلر مستقل برای این رویداد ثبت کنید. هندلر یک `PreCheckoutQuery` می‌گیرد: `query.bot` همان شیء بازوی دریافت‌کننده و `query.update_id` شناسهٔ آپدیت است؛ `query.id` شناسهٔ خود درخواست پیش‌پرداخت است. ثبت، فراخوانی یا پایان هندلر به‌خودی‌خود هیچ پاسخی نمی‌فرستد. اگر هندلر ثبت نشده باشد، رویداد به فرمان‌ها، پیام یا callback داده نمی‌شود. ثبت هندلر دوم، مستقیم یا در ترکیب با `include_router`، خطاست. شیء دستی با مالک نامعلوم یا متعلق به بازوی دیگر قابل مسیریابی نیست؛ اتصال به Bot به‌تنهایی اصالت ورودی وب‌هوک را اثبات نمی‌کند. موقعیت polling می‌تواند از این رویداد عبور کند؛ بله اگر ظرف ۱۰ ثانیه پاسخ نگیرد پرداخت را لغو می‌کند. برای «مشاهده» همزمان با poller فعال، مصرف‌کنندهٔ دوم ایجاد نکنید. رویداد `paid` مینی‌اپ، یا یک دیکشنری ساخته‌شده در برنامه، تأیید پرداخت نیست. مبنای ثبت پرداخت، دریافت `message.successful_payment` از مسیر معتبر سرور بله و تطبیق آن با سفارش و پرداخت‌کننده است؛ اجرای دوبارهٔ یک رسید نباید باعث تحویل دوباره شود.

### استعلام فقط‌خواندنی

```python
# داخل یک تابع async، برای تراکنش مربوط به همین بازو که مجوز دیدنش را دارید:
tx = await bot.inquire_transaction(transaction_id)
if tx.status == "pending":
    print("تراکنش هنوز نهایی نشده است.")
```

این متد فقط یک بار `inquireTransaction` را با `transaction_id` صدا می‌زند؛ نه درخواست پرداخت می‌سازد و نه عملیات ناموفق را دوباره امتحان می‌کند. `Transaction` شامل `id`، `status`، `user_id` (در بله `userID`)، `amount` به ریال و `created_at` (در بله `createdAt`) است. `created_at` عدد صحیح خام است؛ واحد آن را ثانیه یا میلی‌ثانیه فرض نکنید. وضعیت‌های مستند `pending`، `paid`، `failed` و `rejected` هستند؛ رشتهٔ تازه و ناشناخته حفظ می‌شود و نباید آن را موفقیت فرض کرد. اگر پاسخ ناقص باشد یا شناسه‌اش با درخواست فرق کند، `ResponseError` می‌گیرید. نتیجهٔ استعلام ابزار تطبیق است، نه مجوز خودکار تحویل سفارش.

مرجع بله: [Invoice](https://docs.bale.ai/#invoice)، [PreCheckoutQuery](https://docs.bale.ai/#precheckoutquery)، [SuccessfulPayment](https://docs.bale.ai/#successfulpayment)، [inquireTransaction](https://docs.bale.ai/#inquiretransaction).

### ایجاد صورتحساب یا پاسخ به درخواست پیش‌پرداخت (تغییر واقعی)

این قسمت با **استعلام** فرق دارد. `send_invoice` یک درخواست پول قابل پرداخت به گفتگو می‌فرستد؛ `create_invoice_link` یک شناسهٔ قابل پرداخت برای مینی‌اپ می‌سازد و رشتهٔ برگشتی لزوماً URL نیست. هیچ‌یک رسید پرداخت نیستند. پیش از اجرا، بازوی فروشنده، مقصد، مشخصات سفارش و مبلغ نهایی را به اپراتور مجاز نشان دهید و عمل را صریحاً تأیید کنید. توکن کیف پول از متغیر محیطی جداگانه خوانده شود؛ توکن، payload، شناسهٔ صورتحساب یا نتیجهٔ خام را در لاگ ننویسید.

```python
import batoon as bt

# این بخش فقط پیش‌نمایش محلی است و درخواست شبکه‌ای نمی‌فرستد:
prices = [bt.LabeledPrice("کتاب", 250_000), bt.LabeledPrice("ارسال", 30_000)]
total_rials = sum(line.amount for line in prices)  # ۲۸۰٬۰۰۰ ریال، نه تومان
```

- `await bot.send_invoice(chat_id, *, title, description, payload, provider_token, prices, photo_url=None, reply_to_message_id=None, message_thread_id=None)` یک `Message` برمی‌گرداند. گزینه‌های نام‌بردهٔ آخر فقط برای ارسال پیام‌اند.
- `await bot.create_invoice_link(*, title, description, payload, provider_token, prices)` یک رشتهٔ شناسه برمی‌گرداند. ارسال یا انتشار این شناسه به کاربر، عملی جداگانه است.
- عنوان ۱ تا ۳۲ نویسه، توضیح ۱ تا ۲۵۵ نویسه و payload از ۱ تا ۱۲۸ **بایت UTF‑8** است. مبلغ هر ردیف باید عدد صحیح به **ریال** باشد؛ کتابخانه عدد اعشاری، بولی یا رشتهٔ عدد را گرد یا تبدیل نمی‌کند. محاسبه و بازبینی مبلغ کل سفارش مسئولیت برنامه است. پارامتر ارسالیِ `currency`، امکان انعام یا گزینه‌های ارسال‌نشده در مستندات بله به این امضاها اضافه نشده‌اند.
- `await bot.answer_pre_checkout_query(query_id, *, ok, error_message=None)` فقط تصمیم صریح و از پیش گرفته‌شدهٔ پذیرنده را می‌فرستد و پاسخ بولی بله را برمی‌گرداند. `ok` **هیچ پیش‌فرضی ندارد**. در صورت رد، یک دلیل غیرخالی و مناسب نمایش به کاربر لازم است؛ در صورت قبول دلیل رد نفرستید. پذیرش درخواست پیش‌پرداخت، رسید موفق یا رضایت از طرف پرداخت‌کننده نیست.
- بازو باید حداکثر ظرف ۱۰ ثانیه به آن رویداد پاسخ بدهد. پذیرش بدون بررسی سفارش، مبلغ، ارز، موجودی و مجوز ممنوع است؛ اگر زمان کافی یا مبنای معتبر ندارید، **به‌طور خودکار قبول نکنید**. مسیریاب صرفاً هندلر ثبت‌شده را اجرا می‌کند؛ اولویت‌بندی، پاسخ خودکار و تضمین رسیدن به مهلت ۱۰ ثانیه ندارد. هندلرهای کند، تأخیر شبکه یا صف می‌توانند فرصت را از بین ببرند. دریافت رویداد به‌تنهایی سامانهٔ آمادهٔ بهره‌برداری نمی‌سازد.
- کتابخانه این سه عملیات را دوباره امتحان نمی‌کند؛ بعد از قطع شبکه ممکن است عمل در بله انجام شده باشد. پیش از هر تصمیم بعدی وضعیت سفارش را بررسی کنید. برای تحویل سفارش به رسید معتبر سمت‌سرور و پردازش غیرتکراری تکیه کنید، نه صرف پاسخ `True` یا وضعیت رابط مینی‌اپ.

مرجع رسمی: [sendInvoice](https://docs.bale.ai/#sendinvoice)، [createInvoiceLink](https://docs.bale.ai/#createinvoicelink)، [LabeledPrice](https://docs.bale.ai/#labeledprice)، [answerPreCheckoutQuery](https://docs.bale.ai/#answerprecheckoutquery).

<a id="raw-api-call"></a>

## متدهای دیگر بله

برای ارسال عکس، ویدیو و سند از `send_photo`، `send_video` و `send_document` استفاده کنید. هر سه متد `Message` برمی‌گردانند. [مثال آپلود و ارسال مجدد](media.md)

```python
chat = await bot.call("getChat", chat_id=123456)
```

نام متد و نام پارامترها را مطابق [مرجع بله](https://docs.bale.ai/) بدهید. `call()` یک درخواست JSON می‌فرستد و مقدار خام داخل `result` را برمی‌گرداند؛ نوع آن به متد بستگی دارد. نام متد باید رشته‌ای غیرخالی از حروف و ارقام ASCII باشد؛ نام تازه یا حروف بزرگ و کوچک مجاز است. اگر `result` صریحاً `null` باشد، متد خام `None` برمی‌گرداند؛ در مقابل، `get_me()` برای پاسخ غیردیکشنری `ResponseError` می‌دهد. تنها پاسخ نهایی HTTP از خانوادهٔ ۲xx می‌تواند موفق باشد. مثلاً ۳۰۲ حتی با `ok: true` تأیید انجام عملیات نیست: `ResponseError` بدون متن بدنه یا نشانی تغییرمسیر می‌گیرید. Batoon این درخواست را خودکار تکرار نمی‌کند و سیاست تغییرمسیر کلاینت HTTP تزریقی شما را تغییر نمی‌دهد. برای آپلود فایل محلی، از متد رسانهٔ مربوط با `Path` استفاده کنید؛ `call()` آپلود multipart نمی‌سازد.

</details>

</div>

<div class="reading-panel" data-tab-title="خطاها و کلاینت" markdown="1">

<a id="client-errors"></a>

## خطاها: اول مشخص کنید درخواست به کجا رسیده است

| خطا | معنی و تصمیم بعدی |
| --- | --- |
| `TypeError` / `ValueError` | در اعتبارسنجی اولیه، نوع یا مقدار ورودی قابل‌قبول نیست. مثلاً `send_text` شناسهٔ تاپیک رشته‌ای یا متن فقط شامل فاصله را **پیش از درخواست** رد می‌کند. ورودی را اصلاح کنید. این قاعده دربارهٔ بررسی اولیهٔ متد است، نه هر خطا با همین نام در کد برنامه، هندلر یا کلاینت سفارشی. |
| `NetworkError` | ارتباط کامل نشده یا پاسخ قابل‌استفاده نرسیده است؛ مثلاً شبکه موقع انتظار پاسخ قطع شده. دربارهٔ نتیجهٔ یک تغییر در بله تصمیم نمی‌دهد. |
| `ResponseError` | قالب، وضعیت یا نتیجهٔ مورد انتظار معتبر نیست. مثلاً پاسخ موفق، فیلدهای لازم برای ساخت مدل پیام را ندارد. ممکن است اقدام قبلاً انجام شده باشد. |
| `APIError` | خطای HTTP یا اعلام خطا با `ok: false`. وضعیت HTTP و کد API جدا هستند؛ مثلاً HTTP ۲۰۰ با `ok: false` همچنان خطاست. خطای ۵xx از واسط هم می‌تواند وضعیت اقدام را نامشخص بگذارد. |
| `FileUnavailableError` | زیرکلاس `APIError` برای اعلام مشخصِ در دسترس نبودن فایل یا HTTP `404` / `410` از نشانی دانلود. قبل از گرفتن `APIError` آن را بگیرید؛ از کاربر بخواهید فایل را دوباره بفرستد، نه اینکه همان شناسه را پی‌درپی امتحان کنید. |
| دانلود با `ResponseError` | پاسخ ناقص یا ناسازگار، مثلاً جریانِ بدون فشرده‌سازی با اندازهٔ بیشتر از `Content-Length`. دانلود خودکار تکرار نمی‌شود و فایل نیمه‌کاره با نام مقصد تحویل داده نمی‌شود. علت را بررسی کنید؛ سقف حجم یا بررسی پاسخ را خاموش نکنید. |
| `FileTooLargeError` | حجم دریافت‌شده از سقف دانلود گذشت. `max_size` و `received_size` برحسب بایت‌اند؛ همان دانلود با همان سقف را بی‌دلیل تکرار نکنید. [مدیریت خطاهای فایل](media.md) |
| `BatoonError` | کلاس پایهٔ خطاهای بالا، به‌جز خطاهای استاندارد پایتون. خطاهای محلی فایل و پوشه، مثل `FileNotFoundError` یا `PermissionError`، هم می‌توانند جداگانه رخ بدهند. |

### یک بار بفرستید و وضعیت را صادقانه گزارش کنید

در کد زیر `chat_id` باید از تنظیمات معتبر پروژه آمده باشد. لاگ و وضعیت را از هم جدا نگه دارید: برای لاگ فیلدهای عددی اختیاری کافی‌اند و وضعیت ارسال نامشخص نباید به‌عنوان «ارسال نشد» ثبت شود.

```python
import logging

import batoon as bt

logger = logging.getLogger("my_bot")


async def send_report(bot, chat_id):
    try:
        sent = await bot.send_text(chat_id, "گزارش آماده است.")
    except (bt.NetworkError, bt.ResponseError) as error:
        logger.warning("sendMessage outcome=unconfirmed error=%s", type(error).__name__)
        return "unconfirmed"
    except bt.APIError as error:
        logger.warning(
            "sendMessage http_status=%s api_code=%s retry_after=%s",
            error.status_code, error.error_code, error.retry_after,
        )
        return "needs_review"
    else:
        # Keep the sent object to edit that message later, if needed.
        return sent
```

برای مثال اگر ارسال «گزارش آماده است» timeout شد، پیام ممکن است در همان گفتگو رسیده باشد. مقصد مجاز یا نتیجهٔ ثبت‌شدهٔ کار را بررسی کنید؛ ارسال فوری دوباره، ارسال به مقصد دیگر و شروع دوبارهٔ فرایند، وضعیت قبلی را روشن نمی‌کنند. اگر متن هنگام اعتبارسنجی اولیه فقط فاصله بود، چیزی برای همان درخواست فرستاده نشده و کافی است متن را اصلاح کنید. Batoon ارسال پیام را خودکار تکرار نمی‌کند. اگر خطای هندلر دریافت را متوقف کرد، قبل از شروع دوباره اثر عملیات را بررسی کنید؛ [دریافت پایدار و بازیابی](running-reliably.md) و [توقف برنامه](monitoring.md).

برای `APIError`، مقدار `status_code` وضعیت HTTP است، `error_code` کد عددی اختیاریِ پاسخ API و `retry_after` تعداد ثانیهٔ مثبتِ اختیاری. `description` متن آزاد است: بعضی متدها توضیح عمومیِ پاک‌سازی‌شده می‌دهند، اما در همهٔ متدها امن فرضش نکنید. برای تصمیم‌گیری به متن توضیح وابسته نشوید و استثنا، متن پاسخ، URL و payload خام را در گزارش اشتراکی ننویسید. [لاگ امن](#safe-logging)

### چقدر تا درخواست بعدی صبر کنم؟

گاهی بله همراه خطا اعلام می‌کند که چند ثانیه باید صبر کنید. این عدد را از `error.retry_after` بخوانید. اگر پاسخ حاوی زمان معتبر نباشد، مقدار آن `None` است، نه صفر: یعنی زمان مناسب را نمی‌دانیم، نه اینکه همین حالا دوباره درخواست بزنیم.

```python
try:
    await bot.send_message(chat_id, "گزارش آماده است.")
except bt.APIError as error:
    if (error.status_code == 429 or error.error_code == 429) and error.retry_after is not None:
        print(f"محدودیت ارسال؛ حداقل {error.retry_after} ثانیه صبر کنید.")
    else:
        raise
```

در **ارسال پیام**، این مقدار فقط اطلاعات خطاست؛ Batoon خودش صبر نمی‌کند و ارسال را دوباره نمی‌فرستد. اگر کار را در صف می‌گذارید، از آن برای زمان‌بندی استفاده کنید، نه به‌عنوان مجوز تکرار بی‌قیدوشرط. در **دریافت polling**، پیش‌فرض همچنان بازگرداندن ۴۲۹ است، مگر اینکه `max_rate_limit_wait` را برای صبر محدود با پیشنهاد معتبر فعال کرده باشید. مقدار از فیلد اختیاری `parameters.retry_after` در [پاسخ خطای رسمی بله](https://docs.bale.ai/#responseparameters) خوانده می‌شود، نه از متن توضیح یا هدر HTTP. [مثال دریافت و توقف](running-reliably.md)

<a id="safe-logging"></a>

## ثبت لاگ بدون افشای توکن

لاگ، گزارش اجرای برنامه است. نشانی درخواستِ API بله توکن بازو را در مسیر خود دارد. اگر گزارش درخواست‌های `httpx` در سطح `INFO` یا `DEBUG` فعال باشد، ممکن است نشانی کامل و در نتیجه توکن در لاگ ثبت شود. برای برنامهٔ معمولی، لاگ برنامهٔ خودتان را روی `INFO` و لاگ‌های شبکه را روی `WARNING` بگذارید. این تنظیم را در ورودی برنامه، پیش از ساخت `App` یا اولین درخواست، انجام دهید:

```python
import logging

logging.basicConfig(level=logging.WARNING)
logging.getLogger("httpx").setLevel(logging.WARNING)
logging.getLogger("httpcore").setLevel(logging.WARNING)

logger = logging.getLogger("my_bot")
logger.setLevel(logging.INFO)
logger.info("برنامهٔ بازو شروع شد.")
```

با این الگو پیام‌های `INFO` برنامهٔ خودتان و هشدارهای شبکه همچنان ثبت می‌شوند، اما گزارش عادی درخواست HTTP در `INFO` و جزئیات شبکه در `DEBUG` ثبت نمی‌شوند. اگر میزبان یا فریم‌ورک تنظیمات لاگ خودش را دارد، همین سطح‌ها را در تنظیمات آن اعمال کنید و برای لاگرهای زیرمجموعهٔ `httpx` و `httpcore` سطح پایین‌تری نگذارید. [راهنمای لاگ HTTPX](https://www.python-httpx.org/logging/).

این تنظیم جای پاک‌سازی گزارش‌ها را نمی‌گیرد. توکن، نشانی کامل درخواست‌ها و جزئیات حساس را در لاگ برنامه، گزارش خطای اشتراکی یا ثبت‌کنندهٔ پراکسی ننویسید. اگر توکن واقعی در گزارشی ثبت شده است، آن را افشاشده در نظر بگیرید؛ از بازوی پدر توکن را عوض کنید و دسترسی به گزارش را محدود کنید.

<a id="protected-http-requests"></a>

## درخواست‌های محافظت‌شده و تغییر مسیر

درخواست‌های polling داخلی Batoon و بعضی درخواست‌های اختصاصی، مانند ارسال رسانه، آلبوم، مخاطب یا مکان، خواندن اطلاعات گفتگو و اعضا، و گرفتن مشخصات فایل یا دانلود آن، تغییر مسیر HTTP را دنبال نمی‌کنند؛ حتی اگر روی `httpx.AsyncClient` تزریق‌شده دنبال‌کردن تغییر مسیر فعال باشد. پاسخ ۳xx در این مسیرها پایان عملیات با خطاست، نه مجوز انتقال فایل یا درخواست به نشانی تازه. پیاده‌سازی‌های سفارشیِ بازنویسی‌شدهٔ polling و فراخوانی خام، سیاست خودشان را حفظ می‌کنند. `send_text()` و پاسخ متنی مدل `Message` از مسیر `send_message()` سازگار استفاده می‌کنند و مانند فراخوانی خام `bot.call()` الزاماً تغییر مسیر را مسدود نمی‌کنند؛ برای کلاینت تزریقی از پیش `follow_redirects=False` بگذارید، مگر اینکه دلیل و بررسی مشخصی برای تغییرش داشته باشید.

در این مسیرهای محافظت‌شده، توضیح آزاد خطای بله که ممکن است متن، شناسهٔ فایل یا دادهٔ خصوصی را بازتاب دهد به گزارش عمومی تبدیل می‌شود. در خطای درخواست یا JSON نامعتبر نیز کتابخانه خطای سطح پایینِ حامل URL یا بدنه را به زنجیرهٔ خطای گزارش‌شده وصل نمی‌کند. معمولاً نام متد، کلاس خطا، کد HTTP و در صورت وجود `error_code` یا `retry_after` کافی است. این کار، همهٔ لاگ‌های HTTP، پراکسی یا کلاینت سفارشی شما را خودکار پاک نمی‌کند؛ هیچ‌وقت توکن، URL کامل، محل فایل، بدنهٔ خام یا متن خصوصی را برای رفع اشکال منتشر نکنید.

## کلاینت HTTP سفارشی یا آزمایشی

```python
import httpx

async def read_profile(token):
    async with httpx.AsyncClient(timeout=15) as http:
        bot = bt.Bot(token, http_client=http)
        return await bot.get_me()
```

وقتی کلاینت HTTP را تزریق می‌کنید، برنامهٔ شما مسئول بستن آن است. در تست می‌توانید `httpx.MockTransport` را از همین مسیر تزریق کنید. هنگام آپلود فایل محلی، اگر کلاینت HTTPX از قبل هدر `Content-Type` سراسری دارد، Batoon فقط برای همان درخواست هدر multipart و مرز معتبرِ بخش‌ها را مشخص می‌کند. هدر پیش‌فرض کلاینت و سایر درخواست‌ها تغییر نمی‌کنند؛ بهتر است `Content-Type` سراسری تعیین نکنید تا HTTPX برای هر درخواست نوع مناسب را بسازد.

</div>

</div>
