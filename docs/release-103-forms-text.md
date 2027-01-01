# گزینه‌های نام‌دار، چند ردیف فرم و متن قالب‌دار | Batoon 1.0.3

این مثال‌های مستقل از داده‌های ساختگی استفاده می‌کنند و هیچ توکن واقعی، اتصال به پیام‌رسان، پرداخت یا عملیات زنده لازم ندارند. [همهٔ مثال‌ها](release-103-examples.md) · [فهرست تغییرها](release-103.md).

## ۷۶. نام کوتاه دلخواه برای گزینه‌های فرمان

اگر فرمان فرضی سفارش از گزینهٔ `--quantity` برای تعداد و `--brief` برای توضیح کوتاه استفاده می‌کند، می‌توانید نام‌های جایگزین `--q` و `--b` را اضافه کنید. خروجی همچنان با نام‌های اصلی کار می‌کند و نیازی به تغییر کلیدهای کد پردازش نتیجه نیست. در این مثال فقط توکن‌های آماده بررسی می‌شوند؛ فرمان واقعی یا پوستهٔ سیستم اجرا نمی‌شود.

```python
import batoon as bt

fields = {
    "quantity": bt.FormField.integer(minimum=1, maximum=10),
}
options = bt.CommandOptions(
    fields, required=("quantity",), flags=("brief",),
    aliases={"q": "quantity", "b": "brief"},
)

# Args after the synthetic command name.
result = options.parse(bt.CommandTokens(("--q=۲", "--b"), None))
assert result.ok
assert result.values == {"quantity": 2}
assert result.flags == ("brief",)

# Both names target the same option; supplying them twice is an error.
duplicate = options.parse(
    bt.CommandTokens(("--q=2", "--quantity=3"), None)
)
assert duplicate.reason == "duplicate_option"
assert duplicate.option == "quantity"
assert duplicate.values is None

snapshot = options.to_dict()
assert snapshot["schema_version"] == 2
restored = bt.CommandOptions.from_dict(snapshot)
assert restored.parse(bt.CommandTokens(("--quantity=2", "--brief"), None)) == result
assert bt.CommandOptions(fields).to_dict()["schema_version"] == 1
```

پارامتر اختیاری `aliases: dict[str, str] | None = None` حداکثر ۳۲ نام جایگزین مستقل از نام‌های فیلد/پرچم می‌پذیرد. نام‌ها همین قواعد قبلی را دارند: نخست حرف ASCII، سپس حروف ASCII، رقم، زیرخط یا خط تیره، حداکثر ۳۲ نویسه؛ کلید نام جایگزین را بدون دو خط تیره می‌نویسید. هر مقصد باید نام اصلیِ فیلد یا پرچم تعریف‌شده باشد؛ زنجیره نام جایگزین، تداخل با نام اصلی، نام نامعتبر یا مقصد ناشناخته رد می‌شوند. نحو `-q` اضافه نشده؛ `--q` حتی اگر یک حرف باشد همچنان گزینهٔ دوخط‌تیره‌ای است. گزینه‌های اجباری/پیش‌فرض و ترتیب پرچم‌های خروجی با نام اصلی باقی می‌مانند. تکرار یک گزینه از راه دو نام رد می‌شود و مقدار صریح نامعتبر با پیش‌فرض جایگزین نمی‌شود. تنها تنظیمات دارای نام جایگزین به شکل snapshot نسخهٔ ۲ (با `aliases`) ذخیره می‌شوند؛ حالت بدون نام جایگزین همان شکل سابق نسخهٔ ۱ را حفظ می‌کند. نسخهٔ ۲ را به نسخه‌های قدیمی SDK که فقط snapshot نسخهٔ ۱ می‌فهمند نسبت ندهید.

## ۷۷. عنوان و پایان ثابت روی هر بخش از پاسخ چندبخشی

فرض کنید دو رکورد فروشگاه ساختگی را طوری بسته‌بندی می‌کنید که هر پیام مستقل عنوان داشته باشد. به جای افزودن دستی عنوان به متن آماده‌شده (که ممکن است بودجهٔ متن را بشکند)، عنوان و پایان را در خود عملیات بسته‌بندی منظور کنید. این مثال آماده‌سازی بومی را نیز با کیبورد آخر بررسی می‌کند، بدون ارسال حتی یک پیام.

```python
import asyncio
import batoon as bt

async def main():
    records = ("Tea", "Cake")
    options = {
        "max_chars": 11, "max_utf8_bytes": 11, "max_utf16_units": 11,
        "prefix": "List: ", "suffix": "!",
    }
    parts = bt.pack_text_blocks(records, **options)
    assert parts == ("List: Tea!", "List: Cake!")
    assert bt.pack_text_blocks((), **options) == ()

    scene = bt.OfflineBotScenario(platform="bale")
    async with scene.bot() as bot:
        message = bt.Message.from_dict(bot, {
            "message_id": 8, "date": 1,
            "chat": {"id": 42, "type": "private"},
            "text": "/products",
        })
        handle = bt.MessageHandle.from_message(message)
        keyboard = bt.InlineKeyboard().row(
            bt.InlineButton.callback("ادامه", "next")
        )
        first = message.prepare_reply_text_blocks(
            records, final_inline_keyboard=keyboard, **options
        )
        second = handle.prepare_reply_text_blocks(
            records, final_inline_keyboard=keyboard, **options
        )
        assert first.preview().parts == second.preview().parts == parts
        assert first.preview().final_inline_keyboard_part_index == 1
        assert first.phase == second.phase == "idle"
        assert first.receipts == second.receipts == ()
    assert scene.matched_count == 0

asyncio.run(main())
```

دو پارامتر اختیاری `prefix: str = ""` و `suffix: str = ""` روی `pack_text_blocks()` و هر دو متد `Message.prepare_reply_text_blocks()` و `MessageHandle.prepare_reply_text_blocks()` اعمال می‌شوند. عبارات عیناً و بدون فاصله یا جداکنندهٔ اضافه ابتدا و انتهای هر بخش قرار می‌گیرند. جداساز اصلی فقط بین رکوردهای همان بخش است. هر سه بودجهٔ نویسه، بایت UTF-8 و واحد UTF-16، عنوان و پایان تکرارشده را هم می‌شمارند؛ مجموع متن تولیدشده نیز نباید از ۶۵٬۵۳۶ نویسه و ۲۵۶ کیبی‌بایت UTF-8 تجاوز کند. محدودیت قبلی مجموع ورودی مفهومی (رکوردها با جداساز) همچنان پابرجاست. ۰ تا ۴۰۹۶ رکورد در تابع بسته‌بندی مجاز است، ولی آماده‌سازی پاسخ بومی ۱ تا ۶۴ بخش معتبر غیرسفید می‌خواهد. ورودی خالی پس از بررسی رشته‌ها هیچ بخش (حتی عنوان تنها) نمی‌سازد. اگر عنوان/پایان باعث شود رکورد جا نشود یا ظرفیت کل/۶۴ بخش رد شود، طرح کامل رد می‌شود؛ چیزی کوتاه یا حذف نمی‌شود. با حذف عنوان/پایان یا رشتهٔ خالی برای هر دو، رفتار دقیق قبلی حفظ می‌شود. کیبورد، مقصد و پیام مرجع مثل قبل‌اند؛ پیش‌نمایش فقط طرح محلی است و وجود واقعی مقصد، تحویل یا پذیرش سرویس را اثبات نمی‌کند.

## ۷۸. بررسی کامل چند ردیف فرم و گزارش همهٔ خطاهای عادی

سه ردیف ساختگی موجودی را پیش از انتقال به بخش بعدی بررسی کنید. یک ردیف تاریخ ندارد و ردیف دیگر تعداد خارج از بازه دارد؛ گزارش هر دو را هم‌زمان برمی‌گرداند. پس از اصلاح همهٔ خطاها، تمام مقادیر معتبر به ترتیب ردیف در دسترس خواهند بود.

```python
import batoon as bt

schema = bt.FormSchema({
    "quantity": bt.FormField.integer(minimum=1, maximum=10),
    "date": bt.FormField.iso_date(),
})
rows = [
    {"quantity": "۲", "date": "2027-02-01"},
    {"quantity": "1"},
    {"quantity": "0", "date": "2027-02-02"},
]
report = schema.validate_rows(rows)
assert not report.ok
assert report.row_count == 3
assert report.invalid_rows == (2, 3)
assert [(i.row_index, i.issue.key, i.issue.kind) for i in report.issues] == [
    (2, "date", "missing"), (3, "quantity", "invalid"),
]
# Partial successful values are not returned.
try:
    report.values
except ValueError:
    pass
else:
    raise AssertionError("All rows must pass before reading values.")

rows[1]["date"] = "2027-02-03"
rows[2]["quantity"] = "3"
complete = schema.validate_rows(rows)
assert complete.ok and complete.issues == ()
assert complete.values == (
    {"quantity": 2, "date": "2027-02-01"},
    {"quantity": 1, "date": "2027-02-03"},
    {"quantity": 3, "date": "2027-02-02"},
)
```

امضا: `FormSchema.validate_rows(rows: list[dict[str, T]] | tuple[dict[str, T], ...]) -> FormRowsResult`. ۱ تا ۳۲ دیکشنری بومی؛ هر ردیف با قواعد کامل همان schema و ترتیب خطاهای آن بررسی می‌شود. حداکثر ۶۴ ورودی در هر ردیف و بودجهٔ پردازش UTF-8 آن ۱۲۸ کیبی‌بایت است. شمارهٔ ردیف از **۱** شروع می‌شود. گزارش موفق `values` شامل دیکشنری‌های تازه و کانونی به ترتیب ردیف است؛ گزارش خطای عادی تنها تعداد، شمارهٔ ردیف و اشیای عادی `FormIssue` را نگه می‌دارد، و خواندن `values` خطا می‌دهد، نه داده‌های ناقص. ورودی بدشکل، نوع نامعتبر یا تجاوز از حدود ساختاری همانند بررسی یک‌ردیفی خطا می‌دهد؛ گردآوری خطا فقط برای مسائل عادی مثل فیلد گمشده/نامعتبر/ناشناخته است. بررسی وجود رکورد تکراری بین دو ردیف، مجوز، تراکنش، واردکردن یا ذخیره‌سازی، و حالت جزئی/پیش‌فرض در این متد وجود ندارد. متدهای پیشین `validate`، `validate_partial` و `validate_with_defaults` همچنان مستقل‌اند.

## ۷۹. تقسیم متن قالب‌دار و حفظ جایگاه استایل‌ها

فرض کنید متن ضخیم ساختگی `A😀BC` و حرف عادی `D` را باید در بخش‌های کوچک‌تر قرار دهید. ایموجی در UTF-16 دو واحد است. اگر استایل از مرز قطع عبور کند، سهم هر بخش قالب‌دار باقی می‌ماند و جایگاه آن برای همان بخش دوباره محاسبه می‌شود؛ نیازی به محاسبهٔ دستی اندیس ایموجی ندارید.

```python
import batoon as bt

text = bt.FormattedText(bt.TextPart.bold("A😀BC"), "D")
parts = text.split(max_utf16_units=3)
assert [part.text for part in parts] == ["A😀", "BCD"]
assert "".join(part.text for part in parts) == text.text
assert parts[0].entities == [{"type": "bold", "offset": 0, "length": 3}]
assert parts[1].entities == [{"type": "bold", "offset": 0, "length": 2}]
assert parts[0].utf16_units == parts[1].utf16_units == 3

# Prefer a lossless partition with nonblank native fragments.
styled = bt.FormattedText(bt.TextPart.underline("abc\n"))
safe = styled.split(max_utf16_units=3)
assert [part.text for part in safe] == ["ab", "c\n"]
assert "".join(part.text for part in safe) == styled.text
```

امضا: `FormattedText.split(*, max_utf16_units=1024, max_chars=None, max_utf8_bytes=None) -> tuple[FormattedText, ...]`. مقدار پیش‌فرض ۱۰۲۴ واحد UTF-16 یک انتخاب محلی برای آماده‌سازی است، نه حد تضمین‌شدهٔ پیام‌رسان. سقف UTF-16 بین ۱ و ۴۰۹۶ است؛ برای محدودیت نویسه و بایت می‌توان عدد صحیح مثبت یا `None` داد (حد نویسهٔ صریح تابع پایه ۶۵٬۵۳۶ است). منبع همان `FormattedText` بومی معتبر و غیرسفید با حد ۴۰۹۶ واحد UTF-16 و حداکثر ۱۰۰ استایل مستقل است؛ این قابلیت حد ساخت متن اصلی را افزایش نمی‌دهد. خروجی حداکثر ۶۴ بخش تازهٔ غیرسفید است؛ ابتدا تقسیم لفظی موجود با ترجیح مرز خط/فاصله، و فقط در صورت بخش سفید یا بیش از ۶۴، تقسیم متوازن معتبرِ موجود امتحان می‌شود. اگر تقسیم معتبر ممکن نباشد یا یک نویسه در بودجه جا نشود، خطا می‌دهد. هیچ نویسه‌ای حذف، نرمال یا تفسیر نمی‌شود. مرزها می‌توانند خوشهٔ بصری چندنویسه‌ای را جدا کنند؛ تضمین حفظ grapheme یا نمایش یکسان نداریم. استایل‌های سادهٔ بومی در هر بخش با اندیس UTF-16 از صفر بازنشانی می‌شوند و استایل‌های جدا با هم ترکیب نمی‌شوند. `entities` دیکشنری‌های تازه می‌دهد؛ تغییر آنها منبع را عوض نمی‌کند. الحاق لفظی `part.text`ها دقیقاً متن اولیه را می‌سازد، ولی `join()` ممکن است مرزهای استایل جدید را نگه دارد و از سقف ۱۰۰ استایل ترکیبی عبور کند؛ بازترکیب ساختاری تضمین نمی‌شود. نه markup کلی، نه لینک، mention، استایل تودرتو یا ارسال اضافه شده است. سازندهٔ قدیمی و `join` و رفتار قبلی آماده‌سازی متن بدون استایل تغییر نکرده‌اند.
