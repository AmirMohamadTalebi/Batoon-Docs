# تکمیل ابزارهای Batoon 1.0.2

> **برای Batoon 1.0.2.** این نسخه در GitHub Releases و PyPI منتشر و فایل‌ها تأیید شده‌اند؛ [نسخه و هش بسته‌ها](releases.md). مثال‌ها آفلاین و ساختگی‌اند؛ آن‌ها را به نسخه‌های قدیمی‌تر تعمیم ندهید.

## فرمان جستجو با آرگومان‌های اختیاری

`CommandArguments(fields, *, defaults=None)` موقع ساخت ظرفیت فیلدها، قواعد موجود FormField را بررسی می‌کند. حالا می‌توانید برای فیلدهای **پایانی و پیوسته** از قبل مقدار پیش‌فرض استاندارد بدهید؛ مثلاً `/search "کتاب پایتون"` صفحهٔ ۱ با نمایش خلاصه را انتخاب کند و `/search "کتاب پایتون" ۳ full` هر دو را عوض کند.

پیش‌فرض تعداد باید عدد صحیح (مثل ۱) باشد، نه رشتهٔ «۱». فیلد میانی را نمی‌توان جا انداخت و فیلد بعدی را به آن نسبت داد؛ اگر مقدار صریح نامعتبر باشد، پیش‌فرض جای آن نمی‌آید و نتیجهٔ ناموفق بدون دادهٔ ناقص است. بدون defaults همان الزام تعداد دقیق قبل حفظ شده؛ در صورت استفاده از CommandOptions، تنها موقعیت‌های باقی‌مانده به این parser می‌آیند.

```python
import asyncio

import batoon as bt
import httpx

fields = {"query": bt.FormField.text(trim=True),
          "page": bt.FormField.integer(minimum=1, maximum=9),
          "format": bt.FormField.choice(("full", "brief"))}
parser = bt.CommandArguments(fields, defaults={"page": 1, "format": "brief"})
options = bt.CommandOptions({"mode": bt.FormField.choice(("easy", "fast"))})


def no_network(request):
    raise AssertionError("Local parser must not perform I/O")


async def main():
    async with httpx.AsyncClient(transport=httpx.MockTransport(no_network), trust_env=False) as http:
        for platform in ("bale", "telegram"):
            bot = bt.Bot("SYNTHETIC_ONLY", platform=platform, http_client=http)
            for command, page, style in (
                ('/search "کتاب پایتون"', 1, "brief"),
                ('/search "کتاب پایتون" ۳ full', 3, "full"),
                ('/search --mode easy "کتاب پایتون" ۲', 2, "brief"),
            ):
                message = bt.Message.from_dict(bot, {
                    "message_id": 1, "chat": {"id": 42, "type": "private"}, "text": command,
                })
                tokens = message.command_tokens()
                parsed = parser.parse(options.parse(tokens) if "--mode" in command else tokens)
                assert parsed.ok and parsed.values == {
                    "query": "کتاب پایتون", "page": page, "format": style,
                }
            invalid = parser.parse(bt.CommandTokens(("book", "۰"), None))
            assert not invalid.ok and invalid.values is None


asyncio.run(main())
```

این آزمون برای هر دو بستر صرفاً محلی است؛ فرمان صادر نمی‌کند و هیچ داده‌ای به شبکه نمی‌فرستد.

## دریافت فرادادهٔ عکس‌های پروفایل کاربر (فقط تلگرام)

`await bot.get_user_profile_photos(user_id, offset=None, limit=None)` به صورت نوع‌دار `UserProfilePhotos` برمی‌گرداند. پارامترهای بعد از user_id کلیدی‌اند. شناسهٔ کاربر باید عدد صحیح مثبت کمتر از `2**52` باشد، offset اختیاری عدد صحیح نامنفی کمتر از `2**63`، و limit از ۱ تا ۱۰۰ (در نبودش سقف ۱۰۰). مقدار بولی جای شناسه یا سقف پذیرفته نیست. یک درخواست می‌فرستد؛ صفحهٔ بعد را خودکار نمی‌گیرد. بله این متد را پیش از درخواست رد می‌کند.

مدل `total_count` را همان‌طور که سرویس گزارش کرده نگه می‌دارد. `photos` تاپل گروه‌های عکس است؛ هر گروه تا چهار مدل PhotoSize به ترتیب گزارش‌شده دارد. گروه خالی یعنی اندازه‌ای گزارش نشده: گروه حذف نمی‌شود و جای گروه‌های بعدی را تغییر نمی‌دهد. فیلد file_size اختیاری در صورت نبودن None است. پاسخ خراب به‌صورت ناقص برنمی‌گردد. نمونه:

```python
import asyncio
import json

import batoon as bt
import httpx


async def main():
    calls = []
    photo = {"file_id": "demo-file", "file_unique_id": "demo-unique",
             "width": 160, "height": 160}

    def fake_api(request):
        calls.append((request.url.host, request.url.path.rsplit("/", 1)[-1],
                      json.loads(request.content)))
        return httpx.Response(200, json={"ok": True, "result": {
            "total_count": 12, "photos": [[], [photo]],
        }})

    async with httpx.AsyncClient(transport=httpx.MockTransport(fake_api), trust_env=False) as http:
        telegram = bt.Bot("SYNTHETIC_ONLY", platform="telegram", http_client=http)
        page = await telegram.get_user_profile_photos(42, offset=3, limit=2)
        assert page.total_count == 12 and page.photos[0] == ()
        assert page.photos[1][0].width == 160 and page.photos[1][0].file_size is None
        bale = bt.Bot("SYNTHETIC_ONLY", platform="bale", http_client=http)
        try:
            await bale.get_user_profile_photos(42)
        except ValueError:
            pass
        else:
            raise AssertionError("Bale must not send this request")
        assert calls == [("api.telegram.org", "getUserProfilePhotos", {
            "user_id": 42, "offset": 3, "limit": 2,
        })]


asyncio.run(main())
```

برای دانلودِ جداگانه، برنامه باید پس از بررسی مجوز، file_id اندازهٔ انتخاب‌شده را به downloader داده و سقف بایت و مسیر را تعیین کند؛ file_unique_id برای دانلود نیست. این فراخوانی فقط فرادادهٔ گزارش‌شده را می‌خواند؛ نه عکس را دانلود می‌کند، نه هویت یا دسترسی فعلی کاربر، نه عکس فعال پروفایل را تضمین می‌کند. [مرجع تلگرام](https://core.telegram.org/bots/api#getuserprofilephotos).

## فیلد شماره تلفن برای فرم و فرمان

`FormField.phone_number(*, min_digits=1, max_digits=32)` یک `FormField[str]` محلی برای استانداردکردن **ظاهر نوشتاری** شماره است. ارقام ده‌دهی یونیکد به ASCII تبدیل می‌شوند؛ صفر ابتدای شماره و + لاتینِ صریحِ ابتدای آن حفظ می‌شود. فاصلهٔ عادی ASCII در دو سر متن و جداکنندهٔ تکیِ فاصله یا خط تیره بین ارقام مجازند. حد ۱–۳۲ رقم و حداکثر ۱۲۸ نویسهٔ ورودی است؛ در تنظیم دلخواه min_digits و max_digits فقط رقم شمرده می‌شود، نه + یا جداکننده. عدد خام، جداکنندهٔ تکراری، علامت + تمام‌عرض یا دادهٔ نامعتبر رد می‌شود.

```python
import batoon as bt

rule = bt.FormField.phone_number(min_digits=3, max_digits=10)
assert rule.parse(" ۰۰۰-۱۲۳ ").value == "000123"
assert rule.parse("+۰۱ २३").value == "+0123"
assert rule.parse("1--2").reason == "invalid_phone_number"
assert rule.parse("+01").reason == "out_of_range"
schema = bt.FormSchema({"phone": rule})
step = bt.FormDraft(schema).submit("۰۱۲-۳")
assert step.ok and step.draft is not None
assert step.draft.values == {"phone": "0123"}
```

از تبدیل نتیجه به int خودداری کنید تا صفرهای ابتدایی حذف نشوند. این بررسی صحت واقعی شماره، کشور، مالکیت، قابلیت شماره‌گیری، ارتباط شخص با مخاطب یا اجازهٔ تماس را تعیین نمی‌کند. ارسال پیامک، تماس یا احراز و ذخیرهٔ داده خودکار نیست.

## خواندن ماندهٔ گزارش‌شدهٔ کیف پول تجاری جدید بله

`await bot.get_wallet_balance(provider_token: str) -> WalletBalance` برای **کیف پول تجاری جدید بله** است؛ از توکن پرداخت جداگانه استفاده کنید، نه توکن Bot. یک درخواست خواندنی می‌فرستد. کیف پول دیگر یا حساب بدون دسترسی ممکن است 403/404 بگیرد؛ کتابخانه کیف پول یا مقصد دیگری را حدس نمی‌زند و درخواست را خودکار تکرار نمی‌کند. در تلگرام این مسیر پیش از درخواست رد می‌شود.

مدل `WalletBalance` شامل balance (عدد صحیح به ریال IRR)، currency (IRR)، daily_cashout_enabled (پرچم بولیِ گزارش‌شده) و iban اختیاری است. مانده می‌تواند منفی گزارش شود. iban در فیلد غایب یا null مقدار None دارد؛ رشتهٔ خالی اگر گزارش شود همان رشتهٔ خالی می‌ماند، نه اثبات ثبت‌نام یا نبود حساب. خواندن پرچم برداشت روزانه آن را روشن یا خاموش نمی‌کند. هیچ پرداخت، برداشت، تسویه یا تغییر مانده انجام نمی‌شود و تازگی مانده، مالکیت حساب یا امکان استفاده از آن را تأیید نمی‌کند.

```python
import asyncio

import batoon as bt


async def main():
    scenario = bt.OfflineBotScenario(platform="bale")
    scenario.expect("getWalletBalance", {"provider_token": "SYNTHETIC_PAYMENT"},
                    result={"balance": 12345, "currency": "IRR", "daily_cashout_enabled": False})
    async with scenario.bot() as bot:
        page = await bot.get_wallet_balance("SYNTHETIC_PAYMENT")
        assert page.balance == 12345 and page.currency == "IRR"
        assert page.daily_cashout_enabled is False and page.iban is None

    telegram = bt.OfflineBotScenario(platform="telegram")
    async with telegram.bot() as bot:
        try:
            await bot.get_wallet_balance("SYNTHETIC_PAYMENT")
        except ValueError:
            pass
        else:
            raise AssertionError("Telegram must reject this request")
    assert scenario.matched_count == 1 and telegram.matched_count == 0


asyncio.run(main())
```

همهٔ داده‌ها ساختگی‌اند؛ برای محیط واقعی دسترسی و سیاست گزارشگری را جدا بررسی کنید. توکن پرداخت، IBAN یا ماندهٔ واقعی را در نمونه، لاگ یا پیام عمومی چاپ نکنید. [مرجع بله](https://docs.bale.ai/#getwalletbalance).

## پیش‌انتخاب یا پاک‌کردن گزینه‌های منوی چندانتخابی

مثلاً کاربر می‌خواهد سفارش قبلی را با دو کالای از پیش انتخاب‌شده باز کند، یا با گزینهٔ «شروع دوباره» همهٔ انتخاب‌ها را یک‌جا خالی کند. `menu.replace_selection(selected: tuple[int, ...], *, next_revision: int)` یک منوی **محلی تازه** می‌سازد؛ گزینه‌ها، ترتیب نمایش، namespace، تعداد ستون‌ها و محدودیت تعداد انتخاب عوض نمی‌شوند. نتیجه به ترتیب تعریف گزینه‌هاست، نه ترتیب تاپل ورودی. منوی قبلی دست‌نخورده می‌ماند.

شناسهٔ تکراری یا ناشناخته، تعداد بیشتر از maximum و revision نامعتبر یا کوچک‌تر یا برابر revision قبلی رد می‌شوند؛ محدودیت اندازهٔ کیبورد و callback هم همچنان برقرار است. انتخاب خالی یا کمتر از minimum مجاز و قابل ویرایش است، ولی اگر minimum تأمین نشود، ready برابر False می‌شود. نسخهٔ جدید، کلیک‌های نسخهٔ قبلی را در همان منوی جدید stale می‌داند.

```python
import asyncio

import batoon as bt


async def main():
    original = bt.InlineMultiSelect(
        {2: "کتاب", 91: "دفتر", 5: "مداد"}, namespace="order",
        revision=1, selected=(91,), minimum=1, maximum=2,
    )
    preset = original.replace_selection((5, 2), next_revision=2)
    empty = preset.replace_selection((), next_revision=3)
    assert original.selected == (91,)
    assert preset.selected == (2, 5) and preset.ready
    assert empty.selected == () and not empty.ready

    for platform in ("bale", "telegram"):
        scenario = bt.OfflineBotScenario(platform=platform)
        scenario.expect("sendMessage", {
            "chat_id": -8, "text": "انتخاب کالا",
            "reply_markup": original.keyboard().to_dict(),
        }, result={"message_id": 72, "date": 1, "chat": {"id": -8, "type": "group"}})
        scenario.expect("editMessageReplyMarkup", {
            "chat_id": -8, "message_id": 72, "reply_markup": preset.keyboard().to_dict(),
        }, result=True)
        scenario.expect("editMessageReplyMarkup", {
            "chat_id": -8, "message_id": 72, "reply_markup": empty.keyboard().to_dict(),
        }, result=True)
        async with scenario.bot() as bot:
            sent = await bot.send_text(-8, "انتخاب کالا", reply_markup=original.keyboard())
            handle = bt.MessageHandle.from_message(sent)
            await handle.edit_reply_markup(preset.keyboard())
            await handle.edit_reply_markup(empty.keyboard())

            def click(data, user=14):
                return bt.CallbackQuery.from_dict(bot, {
                    "id": "demo", "data": data,
                    "from": {"id": user, "is_bot": False, "first_name": "Test"},
                    "message": sent.raw,
                })

            def toggle(callback):
                return empty.toggle_callback(callback, bot=bot, chat_id=-8,
                    message_id=72, user_id=14, next_revision=4)

            assert toggle(click("order:2:5")).reason == "stale"
            assert toggle(click("order:3:5", user=13)).reason == "wrong_actor"
            step = toggle(click("order:3:5"))
            assert step.menu.selected == (5,)
        assert scenario.matched_count == 3


asyncio.run(main())
```

این آزمون فقط سه درخواست ساختگیِ صریح در هر بستر دارد: خود replace_selection چیزی ارسال نمی‌کند، پیام را تغییر نمی‌دهد، کلیک را پاسخ نمی‌دهد و داده را ذخیره نمی‌کند. در برنامهٔ واقعی، منوی فعال، شناسهٔ گفتگو/پیام/کاربر (و در صورت نیاز تاپیک) و revision را جداگانه نگه دارید؛ قبل از ویرایش یا ذخیره، اجازهٔ کاربر و مقصد را بررسی کنید و تغییر هم‌زمان وضعیت و نتیجهٔ نامطمئن سرویس را مدیریت کنید. تطبیق کلیک و stale بودن احراز هویت یا مجوز نیست؛ وضعیت زندهٔ کیبورد را هم تأیید نمی‌کند.

## تشخیص جابه‌جایی گزارش‌شدهٔ گروه (فقط تلگرام native)

اگر گروه تلگرام به supergroup تبدیل شود، سرویس ممکن است در پاسخ خطای خود شناسهٔ جدید را گزارش کند. روی مسیر نوع‌دار native، `APIError.migrate_to_chat_id: int | None` این نشانهٔ تشخیصی اختیاریِ پاسخ صریح `ok: false` را نگه می‌دارد. شناسه باید عدد صحیح علامت‌دار، ناصفر با قدر مطلق کمتر از `2**52` باشد (نه bool، رشته یا float). نبودن یا نامعتبر بودن آن None می‌دهد و دلیل اصلی خطا و retry_after موجود حفظ می‌شود.

```python
import asyncio

import batoon as bt


async def main():
    old_chat = -12345
    reported_chat = -1000000000042
    failure = {"ok": False, "error_code": 400, "description": "Group migrated",
               "parameters": {"migrate_to_chat_id": reported_chat, "retry_after": 7}}

    for platform in ("telegram", "bale"):
        scenario = bt.OfflineBotScenario(platform=platform)
        scenario.expect_response("sendMessage", {
            "chat_id": old_chat, "text": "پیام آزمایشی",
        }, response=failure, status_code=400)
        async with scenario.bot() as bot:
            try:
                await bot.send_text(old_chat, "پیام آزمایشی")
            except bt.APIError as error:
                assert error.error_code == 400 and error.retry_after == 7
                expected = reported_chat if platform == "telegram" else None
                assert error.migrate_to_chat_id == expected
                # In a real application, verify a reported destination before
                # explicitly changing stored configuration; do not replay here.
            else:
                raise AssertionError("Expected a synthetic API error")
        assert scenario.matched_count == 1
    assert old_chat == -12345


asyncio.run(main())
```

این مثال یک ارسال ناموفق ساختگی به مقصد قدیمی در هر بستر دارد؛ نه ارسال موفق، نه تکرار و نه تغییر مقصد. در بله، فراخوانی خام، یا مسیر Bot سفارشی با override/descriptor/lookup/ذخیره‌سازی یا shadow نامطمئن، SDK این نشانه را از پاسخ استخراج نمی‌کند؛ ارث‌بری ساده با مسیر native قابل استفاده است. Batoon مقصد جدید را تأیید نمی‌کند، از متن خطا و هدر آن را حدس نمی‌زند، تنظیمات یا شناسهٔ ذخیره‌شده را تغییر نمی‌دهد و درخواست را به خاطر این شناسه خودکار تکرار نمی‌کند. مقصد و مجوز را مستقل بررسی کنید؛ سپس اگر لازم بود، تنظیمات و عملیات بعدی را صریحاً تعیین کنید. [مرجع Telegram ResponseParameters](https://core.telegram.org/bots/api#responseparameters).

## نکتهٔ مشترک گزارش‌گیری

پیام‌های خطای نوع‌دار را با ثبت‌وقایع HTTP یکی نگیرید. HTTPX و httpcore و hook، transport یا trace سفارشی ممکن است URL یا دادهٔ واقعی درخواست را ببینند. برنامهٔ شما باید سطح logger و handler یا فیلتر مناسب را تنظیم کند، URL حاوی توکن و بدنهٔ خصوصی را در گزارش نگذارد و تنظیمات افزونه‌های خودش را هم بررسی کند. Batoon تنظیمات سراسری logging را تغییر نمی‌دهد و پنهان‌سازی همگانی داده در لاگ‌های بیرون از SDK را تضمین نمی‌کند.

## تغییرات درونی با قرارداد قبلی

- بررسی شناسه‌های wire متنی از مسیر سریعِ نویسه‌ها استفاده می‌کند؛ پذیرش ورودی عوض نشده است: شناسه باید رشتهٔ غیرسفید و بدون surrogate باشد. صرفاً ASCII یا چاپ‌پذیر بودن اجباری نشده و این بررسی، واقعی بودن شناسه یا مجوز نیست.
- تشخیص چند نوع رویداد در یک Update بدون ساخت مجموعهٔ موقت انجام می‌شود. نوع شناخته‌شده وقتی حاضر شمرده می‌شود که مقدارش غیر None باشد، نه truthiness؛ فیلد خام و مدل نوع‌دارِ همان یک نوع فقط یک‌بار به حساب می‌آیند. فیلد ناشناخته حفظ می‌شود و این تغییر مجوز، احراز یا پردازش رویداد ناشناخته اضافه نمی‌کند.
- در آماده‌سازی TextSendBatch، اگر تقسیم اولیه قطعهٔ تماماً فاصله بسازد، تقسیم جایگزین همچنان داده را بدون حذف نویسه و در همان سقف‌ها نگه می‌دارد. برای رشتهٔ معمولی با سقف فقط تعداد نویسه، یا متن ASCII با سقف‌های بایت/UTF-16، محاسبهٔ عرض تک‌تک نویسه‌ها حذف شده؛ سایر موارد همان مسیر قبلی را دارند. محدودیت‌ها، حداقل تعداد قطعه‌های معتبر و ترتیب برش در حالت هم‌هزینه تغییر نکرده است. آماده‌سازی، ارسال خودکار نیست و اگر تقسیم معتبر ممکن نباشد، همان خطا برمی‌گردد.

این‌ها تغییر قرارداد جدیدی روی API عمومی ایجاد نمی‌کنند؛ بهینه‌سازی‌های مسیرهای موجودند، نه ادعای اندازه‌گیری سرعت کل ربات.

[ابزارهای قبلی نسخهٔ 1.0.2](b3-preview.md) · [تغییرات اختصاصی بسترها](b3-provider-preview.md)

[آدرس رسیدهای متن چندبخشی، پاسخ صوتی و حذف گروهیِ نسخهٔ 1.0.2](b3-actions-preview.md)

[اصلاح گروهی فرم، منوی چندزبانه و تشخیص وب‌هوک نسخهٔ 1.0.2](b3-form-menu-webhook-preview.md)

[بودجهٔ محلی، پیشرفت دستهٔ متن و نشانهٔ HTTP نسخهٔ 1.0.2](b3-rate-progress-http-preview.md)

[آلبوم سند و صوت و بررسی قالب چندزبانهٔ نسخهٔ 1.0.2](b3-album-locale-preview.md)
