# نمونه‌های مسیریابی، منو، داده و آزمون آفلاین | Batoon 1.0.3

این مثال‌های مستقل از داده‌های ساختگی استفاده می‌کنند و هیچ توکن واقعی، اتصال به پیام‌رسان، پرداخت یا عملیات زنده لازم ندارند. [همهٔ مثال‌ها](release-103-examples.md) · [فهرست تغییرها](release-103.md).

## ۶۱. بررسی تداخل چند ماژول قبل از ترکیب

وقتی سه فایل راهنما، پشتیبانی و مدیر دارید، لازم نیست یکی‌یکی آن‌ها را ادغام کنید تا اولین خطا را ببینید. همهٔ تعارض‌های ساختاری جفت‌ها را یک‌جا بررسی کنید.

```python
import batoon as bt

shop, support, admin = bt.Router(), bt.Router(), bt.Router()

async def help_handler(message):
    pass

shop.command("help")(help_handler)
support.command("help")(help_handler)
admin.command("admin")(help_handler)

report = bt.Router.check_composition(shop, support, admin)
assert [(r.left_section, r.right_section, r.conflict.kind) for r in report] == [
    (1, 2, "command"),
]

named = bt.Router.check_composition(shop, support, admin, include_command_names=True)
assert named[0].conflict.command_names == ("help",)
```

امضا: `Router.check_composition(*sections: Router, include_command_names: bool = False) -> tuple[RouterCompositionConflict, ...]`. حداکثر ۳۲ بخش (۴۹۶ جفت)، اندیس بخش‌ها از ۱؛ `conflict` همان گزارش بومی `RouterIncludeConflict` است. لیست خالی یعنی در پیکربندی فعلی تعارض ساختاری گزارش‌شده‌ای پیدا نشده است، نه تضمین رفتار یا دسترسی. هیچ ادغام، فراخوانی فیلتر، هندلر یا شبکه‌ای رخ نمی‌دهد؛ داده و نام گروه callback نمایش داده نمی‌شود.

## ۶۲. به‌روزرسانی کاتالوگ صفحه‌بندی‌شده

فهرست محصولات تغییر کرده است؛ کالای «قدیمی» دیگر وجود ندارد و عنوان کالای باقی‌مانده عوض شده. صفحه‌بندی جدید همان ساختار و شناسه‌های آیتم‌های باقی‌مانده را دارد.

```python
import batoon as bt

old = bt.InlineChoicePager(
    {"book": "کتاب", "old": "قدیمی", "pen": "مداد"},
    item_namespace="item", navigation_namespace="page",
    revision=3, page_size=2,
)
new = old.replace_choices(
    {"book": "کتاب جدید", "pen": "مداد"},
    next_revision=4,
)

assert old.decode_item("item:old") == "old"
assert new.decode_item("item:old") is None
assert new.decode_item("item:book") == "book"
assert new.decode_navigation("page:3:2").reason == "stale"
assert new.page(1).item_keys == ("book", "pen")
```

امضا: `InlineChoicePager.replace_choices(choices, *, next_revision: int) -> InlineChoicePager`. ۱ تا ۲۵۶ گزینهٔ بومی معتبر؛ گروه آیتم/ناوبری، اندازهٔ صفحه، تعداد ستون، عنوان‌های قبلی/بعدی حفظ می‌شود. نسخهٔ ناوبری باید با انتخاب صریح برنامه افزایش یابد. دادهٔ آیتم با نسخه تغییر نمی‌کند: وجود کلید باقی‌مانده **تازگی، مجوز یا کلیک واقعی را اثبات نمی‌کند**. نمونهٔ قبلی دست‌نخورده است و هیچ کیبورد یا پیامی خودکار ارسال/ویرایش نمی‌شود.

## ۶۳. جست‌وجوی محلی مقاله‌های اینلاین تلگرام

برای یک فهرست متن ثابت راهنما، نام‌های دیگری تعیین کنید تا کاربر بتواند مطالب را راحت‌تر پیدا کند.

```python
import batoon as bt

catalog = bt.InlineArticleCatalog(
    [
        bt.InlineArticle("help", "راهنما", "متن راهنما"),
        bt.InlineArticle("contact", "تماس", "روش تماس"),
    ],
    keywords={"help": ("guide",)},
)
matches = catalog.search("GUIDE")
assert tuple(article.id for article in matches) == ("help",)
assert catalog.search("متن راهنما") == ()
```

امضاها: `InlineArticleCatalog(articles, *, keywords=None)` و `search(query: str, *, limit: int = 50) -> tuple[InlineArticle, ...]`. ۰–۲۵۶ مقاله با شناسهٔ یکتا؛ ۰–۱۶ نام جایگزین برای هر مقاله، هرکدام حداکثر ۱۲۸ نویسه؛ مجموع متن تنظیمات حداکثر ۵۱۲ KiB UTF-8. پرس‌وجو حداکثر ۲۵۶ نویسه، limit بین ۱ و ۵۰. همهٔ واژه‌های جداشده با فاصله باید در عنوان یا نام جایگزین به‌صورت زیررشتهٔ casefold شده پیدا شوند؛ ترتیب ثبت حفظ می‌شود. جست‌وجوی متن مقاله، تطبیق فازی، رتبه‌بندی هوشمند یا پاسخ خودکار به تلگرام ندارد. مدل مقاله برای قابلیت اینلاین تلگرام است؛ جست‌وجوی نشان‌داده‌شده کاملاً محلی است.

## ۶۴. خلاصهٔ شمار گزارش‌شدهٔ گزینه‌های نظرسنجی

اگر چند گزینه بیشترین شمار **گزارش‌شده** برابر دارند، بدون حذف گزینهٔ مساوی از این نتیجه استفاده کنید.

```python
import batoon as bt

poll = bt.Poll(
    "synthetic", "درس بعدی؟",
    (
        bt.PollOption("A", 3),
        bt.PollOption("B", 3),
        bt.PollOption("C", 1),
    ),
    4, True, True, "regular",
)
tally = poll.reported_tally()

assert tally.reported_option_counts == (3, 3, 1)
assert tally.reported_total_voter_count == 4
assert tally.reported_selection_count == 7
assert tally.leading_option_indices == (0, 1)
```

امضا: `Poll.reported_tally() -> PollTally`. شمار انتخاب‌ها جمع دقیق شمار هر گزینه است، نه تعداد رأی‌دهندهٔ یکتا. ۱–۱۲۸ گزینه با شمار صحیح نامنفی و در بازهٔ ۶۴ بیتی علامت‌دار. بزرگ‌ترین شمار مثبت با همهٔ اندیس‌های مساوی در ترتیب اصلی (اندیس ۰-مبنا) گزارش می‌شود. اگر همه صفر باشند، اندیس پیشرو خالی است؛ صفر ممکن است «نامعلوم» باشد. برنده، صحت پاسخ، درصد رأی، هویت یا کامل بودن شمارها استنتاج نمی‌شود.

## ۶۵. انتخاب کوچک‌ترین نسخهٔ عکس مناسب نمایش

برای نمایش در یک کادر ۴۰۰×۳۰۰، از میان نسخه‌هایی که هر دو حداقل ابعاد را دارند و حجم گزارش‌شده‌شان در سقف است، نسخهٔ کم‌مساحت‌تر را انتخاب کنید.

```python
import batoon as bt

variants = [
    bt.PhotoSize("a", "ua", 320, 240, 60_000),
    bt.PhotoSize("b", "ub", 640, 480, 180_000),
    bt.PhotoSize("c", "uc", 1920, 1080, 420_000),
]
chosen = bt.PhotoSize.choose_for_display(
    variants, min_width=400, min_height=300, max_size=200_000,
)
assert chosen is variants[1]
assert bt.PhotoSize.choose_for_display(
    variants, min_width=400, min_height=300, max_size=60_000,
) is None
```

امضا: `PhotoSize.choose_for_display(variants, *, min_width: int, min_height: int, max_size: int | None = None) -> PhotoSize | None`. حداکثر ۲۵۶ نسخهٔ بومی؛ کمترین مساحت واجد شرایط، سپس حجم گزارش‌شدهٔ کمتر (معلوم قبل از نامعلوم) و ترتیب ورودی ملاک‌اند. سقف حجمِ تعیین‌شده نسخهٔ با حجم نامعلوم را حذف می‌کند. همهٔ ابعاد/اندازه‌ها بررسی می‌شوند. هیچ تغییر ابعاد، خواندن یا دانلود فایل رخ نمی‌دهد؛ سقف گزارش‌شده تضمین حجم واقعی انتقال نیست.

## ۶۶. مرتب‌سازی نقاط ثابت فرضی بر اساس فاصلهٔ تقریبی

سه نقطهٔ فرضی تحویل از نظر فاصلهٔ کروی از مبدأ فرضی مقایسه می‌شوند؛ برای دو نقطهٔ هم‌فاصله، ترتیب ورودی حفظ می‌شود.

```python
import batoon as bt

origin = bt.Location(0, 0)
points = [(0, 0.02), (0, 0.01), (0, -0.01)]
ranked = origin.rank_points(points)

assert [entry.index for entry in ranked] == [1, 2, 0]
assert ranked[0].distance_meters == ranked[1].distance_meters
assert 1100 < ranked[0].distance_meters < 1120
assert origin.rank_points(points, limit=1) == ranked[:1]
```

امضا: `Location.rank_points(points, *, limit: int | None = None) -> tuple[LocationPointDistance, ...]`. ۱–۱۲۸ جفت مختصات صریح، limit اختیاری ۱–۱۲۸. همهٔ نقاط حتی نقاط حذف‌شده با limit بررسی می‌شوند. ترتیب از کمترین فاصلهٔ کروی تقریبی سپس اندیس اصلی برای تساوی محاسباتی دقیق است. نتیجه فقط اندیس/فاصله را نگه می‌دارد؛ مسیر جاده‌ای، اطلاعات فعلی مکان/GPS، دقت واقعی، دسترس‌پذیری، رهگیری یا تأیید حضور فرد نیست.

## ۶۷. ساخت درخواست کلیک مصنوعی برای آزمون آفلاین

برای آزمون هندلر دکمه، دیگر لازم نیست شکل تودرتوی دیکشنری رویداد کلیک را هر بار دستی بنویسید. این نمونه هر دو بستر را با توکن ساختگی و MockTransport خود Scenario بررسی می‌کند.

```python
import asyncio
import batoon as bt

async def main():
    for platform in ("bale", "telegram"):
        scene = bt.OfflineBotScenario(platform=platform)
        scene.expect(
            "answerCallbackQuery",
            {"callback_query_id": "click-1", "text": "راهنما"},
            result=True,
        )
        async with scene.bot() as bot:
            app = bt.App(bot)

            @app.callback("help")
            async def help_menu(callback):
                await callback.answer("راهنما")

            click = scene.callback_update(
                "help", update_id=1, callback_id="click-1", message_id=2,
                chat_id=42, user_id=7, bot_id=900,
            )
            assert scene.matched_count == 0
            await app.dispatch(click)
        assert scene.matched_count == 1

asyncio.run(main())
```

امضا: `OfflineBotScenario.callback_update(data, *, update_id, callback_id, message_id, chat_id, user_id, bot_id) -> dict`. دادهٔ callback برابر ۱–۶۴ بایت معتبر UTF-8؛ شناسهٔ کلیک غیرخالی حداکثر ۲۵۶ بایت. IDهای صریح عدد صحیح با حدود مستند (update غیرمنفی و message مثبت کمتر از 2**63، chat/user/bot مثبت کمتر از 2**52، user و bot متفاوت). پیام متصل تاریخ ثابت و نام‌های Synthetic دارد، نه متن یا markup پیام واقعی. ساخت دیکشنری به خودی خود چیزی ثبت/مصرف یا dispatch نمی‌کند؛ هیچ کلیک واقعی، هویت یا مجوزی اثبات نمی‌کند. در کد آزمایشی خود Scenario تماس‌های مورد انتظار را جدا تعیین کنید؛ این ابزار sandbox اجرای کد دلخواه برنامه نیست.

## ۶۸. آماده‌سازی برآورد ریالی محلی از تعداد و قیمت واحد

دو دفتر فرضی با قیمت واحد ۱۵٬۰۰۰ ریال و یک خط فرضی ارسال ۵٬۰۰۰ ریال؛ محاسبه و تولید خطوط صرفاً محلی است.

```python
import batoon as bt

plan = bt.InvoicePricePlan([
    ("دفتر", 2, 15_000),
    ("ارسال", 1, 5_000),
])
assert plan.total_rials == 35_000
assert [line.amount for line in plan.prices()] == [30_000, 5_000]
assert plan.line_count == 2
```

امضا: `InvoicePricePlan(items)`؛ `items` دسترسی صریح به تنظیمات جداشده، `total_rials` جمع صحیح و `prices() -> tuple[LabeledPrice, ...]` خطوط تازهٔ بومی. ۱–۶۴ سه‌تایی صریح (برچسب معتبر حداکثر ۱۲۸ نویسه، تعداد صحیح مثبت حداکثر یک میلیون، مبلغ واحد صحیح نامنفی ریال)؛ مبلغ هر واحد/خط/کل در بازهٔ ۶۴ بیتی علامت‌دار. صفر برآورد محلی مجاز است ولی اعتبار پرداخت را اثبات نمی‌کند. مالیات، تخفیف، تبدیل ارز، قیمت واقعی، کیف پول یا پرداختی استنتاج/اجرا نمی‌شود؛ این طرح ارسال صورتحساب یا تضمین پذیرش سرویس نیست.

## ۶۹. مقدار پیش‌فرض فقط برای فیلد غایب فرم

در فرم فرضی سفارش، اگر کاربر اندازه را مشخص کرد ولی تعداد را نفرستاد، برنامه می‌تواند یک تعداد پیش‌فرض صریح و معتبر تعیین کند.

```python
import batoon as bt

form = bt.FormSchema({
    "size": bt.FormField.choice(("small", "medium", "large")),
    "quantity": bt.FormField.integer(minimum=1, maximum=10),
})
result = form.validate_with_defaults(
    {"size": "medium"}, defaults={"quantity": "۱"},
)
assert result.ok and not result.is_partial
assert result.values == {"size": "medium", "quantity": 1}

bad = form.validate_with_defaults(
    {"size": "medium", "quantity": None}, defaults={"quantity": "۱"},
)
assert not bad.ok and bad.invalid_keys == ("quantity",)
```

امضا: `FormSchema.validate_with_defaults(values, *, defaults: dict[str, str]) -> FormSchemaResult`. پیش‌فرض فقط برای کلید واقعاً غایب، نه مقدار صریح None، خالی یا نامعتبر. همهٔ پیش‌فرض‌های خام باید طبق قانون اصلی معتبر باشند، حتی اگر مقدار ورودی جای آن‌ها را بگیرد؛ ناشناخته یا نامعتبر بودن پیش‌فرض خطاست. کلید ناشناختهٔ ورودی همچنان مشکل است. محدودیت کامل ۶۴ ورودی و ۱۲۸ KiB برای دادهٔ مؤثر برقرار است. فرم نتیجهٔ کامل می‌دهد، نه جزئی؛ هیچ ذخیره‌سازی، تغییر تنظیمات، پاسخ یا مجوز خودکار رخ نمی‌دهد.

## ۷۰. رفع رد اشتباه به‌دلیل سقف تعداد بخش‌های ارسال

پیش‌تر، تقسیم معمولی که مرز خط را ترجیح می‌داد گاهی ۶۵ بخش می‌ساخت درحالی‌که همان متن بدون حذف نویسه با سقف ۶۴ بخش قابل آماده‌سازی بود. اکنون مسیر بومی از یک تقسیم‌بندی جایگزین محدود و بدون از دست رفتن متن استفاده می‌کند، فقط اگر تقسیم قبلی بیش از ۶۴ بخش یا دارای بخش تماماً سفید باشد.

```python
import asyncio
import batoon as bt

async def main():
    text = ("item: " + "x" * 44 + "\n") * 65
    assert len(text) == 3315
    assert len(bt.split_text(text, max_chars=100)) == 65

    scene = bt.OfflineBotScenario()
    async with scene.bot() as bot:
        batch = bt.TextSendBatch.from_text(
            bot, chat_id=42, text=text, max_chars=100,
        )
        preview = batch.preview()
        assert preview.part_count == 34
        assert "".join(preview.parts) == text
        assert all(part.strip() and len(part) <= 100 for part in preview.parts)
        assert batch.phase == "idle"
        assert scene.matched_count == 0

asyncio.run(main())
```

نتیجه: همان ۳٬۳۱۵ نویسه از ۶۵ بخشِ تقسیم عادی به برنامهٔ دارای ۳۴ بخش می‌رسد؛ نه ارسال واقعی، نه افزایش سقف ۶۴ و نه تغییر `split_text`. برنامه‌های قبلاً پذیرفته‌شده همان تقسیم سابق را نگه می‌دارند؛ اگر واقعاً هیچ تقسیم معتبر وجود نداشته باشد رد همچنان درست است. حدهای UTF-8 و UTF-16، در صورت تعیین، حفظ می‌شوند؛ بخش تماماً سفید پذیرفته نمی‌شود و هیچ نویسه‌ای حذف نمی‌شود. تقسیم جایگزین الزاماً مرز خط، قالب Markdown یا خوشهٔ نویسهٔ قابل مشاهده را نگه نمی‌دارد. این تغییر فقط آماده‌سازی است، نه تکرار یا ارسال خودکار.
