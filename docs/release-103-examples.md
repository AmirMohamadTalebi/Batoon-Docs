# مثال‌های Batoon 1.0.3

نمونه‌های مستقل این مجموعه به Python 3.11+ و Batoon 1.0.3 نیاز دارند. هر قطعه از داده‌های ساختگی استفاده می‌کند؛ توکن واقعی، اتصال به سرویس، تحویل پیام یا تغییر دادهٔ واقعی لازم نیست.

| مجموعه | تعداد قطعهٔ اجرایی |
|---|---:|
| [فرمان‌ها و فرم‌ها](release-103-commands-forms.md) | ۴ |
| [مسیریابی، داده‌های گزارش‌شده و آفلاین](release-103-local.md) | ۱۰ |
| [متن و بازه‌های تاریخ](release-103-ranges-text.md) | ۲ |
| [گزینه‌ها، فرم‌ها و متن قالب‌دار](release-103-forms-text.md) | ۴ |
| [اشتراک بازه‌های تاریخ](release-103-intersect.md) | ۱ |
| مثال‌های زیر | ۶ |

## A. تنظیمات دستور و راهنمای استفاده (۸۱، ۸۴، ۸۵، ۹۶)

```python
import json
import batoon as bt

duration = bt.FormField.duration_minutes(minimum=0, maximum=2000)
assert duration.parse("۲۵:۳۰").value == 1530
assert not bt.FormField.clock_time().parse("25:30").ok

options = bt.CommandOptions(
    {"quantity": bt.FormField.integer(minimum=1, maximum=5)},
    required=("quantity",), flags=("brief",), aliases={"q": "quantity"},
)
assert options.usage().splitlines() == [
    "--quantity <INTEGER> (required; aliases: --q)",
    "[--brief]",
]
args = bt.CommandArguments(
    {"topic": bt.FormField.text(), "duration": duration,
     "count": bt.FormField.integer(minimum=1, maximum=5)},
    defaults={"duration": 90, "count": 1},
)
restored = bt.CommandArguments.from_dict(json.loads(json.dumps(args.to_dict())))
assert restored.parse(bt.CommandTokens(("درس", "۲۵:۳۰"), None)).values == {
    "topic": "درس", "duration": 1530, "count": 1,
}
assert restored.usage().splitlines() == [
    "<topic:TEXT> (required)", "[<duration:MINUTES|H:MM>] (default configured)",
    "[<count:INTEGER>] (default configured)",
]
```

راهنمای usage فقط متن انسانی است؛ مقدار واقعی پیش‌فرض، همهٔ محدودیت‌های قواعد یا نحو اجرایی را نمی‌گوید. برای پیش‌فرض/پرچم/آرگومان‌های متداول جزئیات نمونه‌های گروه فرمان در [راهنمای فرمان‌ها و فرم](release-103-commands-forms.md) موجود است.

## B. ردیف‌های اختیاری و روزهای اسمی (۸۷، ۸۸، ۹۲، ۹۷)

```python
import batoon as bt

schema = bt.FormSchema({
    "quantity": bt.FormField.integer(minimum=1, maximum=10),
    "date": bt.FormField.iso_date(),
    "note": bt.FormField.text(max_length=12),
})
row = {"quantity": "۲", "date": "2027-02-01"}
assert schema.validate_with_optional(row, optional=("note",)).values == {
    "quantity": 2, "date": "2027-02-01",
}
good = schema.validate_rows([row, row | {"note": "تمرین"}], optional=("note",))
assert good.ok
bad = schema.validate_rows([row, row | {"note": "x"*13}], optional=("note",))
assert not bad.ok and bad.invalid_rows == (2,)

hours = bt.WeeklyHours({4: (("22:00", "02:00"),)}, allow_overnight=True)
assert hours.open_windows(weekday=4) == ((1320, 1440),)
assert hours.open_windows(weekday=5) == ((0, 120),)

base = [bt.validate_date_range("2027-01-01", "2027-01-10")]
excluded = [bt.validate_date_range("2027-01-03", "2027-01-05")]
rest = bt.subtract_date_ranges(base, excluded)
assert [(r.start, r.end, r.days) for r in rest] == [
    ("2027-01-01", "2027-01-03", 2), ("2027-01-05", "2027-01-10", 5),
]
```

غیبت فیلد اختیاری فقط در حالت صریح مجاز است؛ فیلد حاضر نامعتبر پذیرفته نمی‌شود. بازه‌ها نیمه‌باز و روزهای هفته اسمی‌اند.

## C. نگهداری ترجمه‌ها، چیدمان و زیرمجموعهٔ محلی (۸۳، ۹۵، ۱۰۰)

```python
import json
import batoon as bt

catalog = bt.LocaleCatalog({
    "fa": {"products": "محصولات", "help": "راهنما", "cancel": "لغو", "empty": "متن"},
    "en": {"products": "Products", "help": "Help", "empty": ""},
}, default="fa")
config = json.loads(json.dumps(catalog.to_dict(), sort_keys=True, ensure_ascii=False))
restored = bt.LocaleCatalog.from_dict(config)
assert restored.to_dict() == catalog.to_dict()
assert restored.text("empty", language_code="en") == ""
assert restored.text("cancel", language_code="en") == "لغو"
assert restored.audit() == catalog.audit()

old = bt.ReplyChoiceMenu.from_catalog(restored, ["products", "help", "cancel"])
old = old.with_rows(("products",), ("help", "cancel"))
new = old.relabel_from_catalog(restored, language_code="en")
assert new.keyboard().to_dict()["keyboard"] == [["Products"], ["Help", "لغو"]]
short = new.keep_keys(("cancel", "products"))
assert short.keyboard().to_dict()["keyboard"] == [["Products"], ["لغو"]]
assert old.parse("راهنما").value == "help"
assert not short.parse("Help").ok
```

اینها snapshotهای محلی از انتخاب‌های تعریف‌شده‌اند. نگهداری snapshot قدیمی برای متن واقعاً نمایش‌داده‌شده اهمیت دارد. هیچ متن واردشده‌ای به‌تنهایی اثبات کلیک، مجوز یا تازگی نیست.

## D. صفحات انتخاب و کاتالوگ مقالات بزرگ (۸۶، ۹۰ و تداوم ۱۵/۶۲/۶۳)

```python
import batoon as bt

pager = bt.InlineChoicePager(
    {"first": "کتاب", "second": "مداد", "third": "دفتر"},
    item_namespace="item", navigation_namespace="page", revision=1, page_size=2,
)
assert pager.page_for_key("third").number == 2
assert pager.page_for_key("missing") is None
new = pager.replace_choices({"third": "دفتر", "second": "مداد"}, next_revision=2)
assert new.page_for_key("third").number == 1
assert pager.page_for_key("third").number == 2

cards = [bt.InlineArticle(str(i), "Lesson "+str(i), "Synthetic") for i in range(80)]
catalog = bt.InlineArticleCatalog(cards)
first = catalog.search_page("lesson")
second = catalog.search_page("lesson", offset=first.next_offset)
assert (first.total_matches, len(first.articles), first.next_offset) == (80, 50, 50)
assert (second.total_matches, len(second.articles), second.next_offset) == (80, 30, None)
assert second.articles[0] is cards[50]
```

offset کاتالوگ به ترتیب تطبیق مربوط است، نه cursor یا توکن Telegram؛ کارت‌ها تنها در حافظهٔ محلی جست‌وجو می‌شوند.

## E. پیش‌نمایش قالب‌دار و برنامهٔ گروه‌بندی محتوا (۹۴، ۹۸ و تداوم ۴۴/۵۸)

```python
import batoon as bt

title = bt.FormattedText(bt.TextPart.bold("A😀BC"), "D")
preview = title.truncate(max_utf16_units=4)
assert preview.text == "A😀…"
assert preview.entities == [{"type": "bold", "offset": 0, "length": 3}]
assert title.text == "A😀BCD"

items = tuple(bt.AlbumPhoto(f"synthetic-card-{i}") for i in range(11))
groups = bt.pack_photo_video_albums(items)
assert tuple(map(len, groups)) == (9, 2)
assert all(a is b for a,b in zip((x for group in groups for x in group),items))
```

پیش‌نمایش استایل را فقط برای متن باقی‌مانده حفظ می‌کند و خود ارسال نمی‌کند. گروه‌بندی آلبوم هیچ فیلد media یا caption را نمی‌خواند و اعتبار فایل/ارسال را تأیید نمی‌کند؛ داده‌های بالا فقط رشته‌های مصنوعی هستند.

## F. تست عکس و دنبالهٔ ویرایش بدون اینترنت (۸۹، ۹۱، ۹۹)

```python
import asyncio
import batoon as bt

async def main():
    scene = bt.OfflineBotScenario(platform="bale")
    seen = []
    async with scene.bot() as bot:
        app = bt.App(bot)

        @app.on_message(bt.filters.text.one_of("Help", "راهنما", ignore_case=True))
        async def original(message):
            seen.append(("normal", message.text))

        @app.on_edited_message(bt.filters.text)
        async def edited(message):
            seen.append(("edited", message.text))

        @app.on_message(bt.filters.photo & bt.filters.caption.one_of("درس"))
        async def photo(message):
            seen.append(("photo", message.choose_photo().width))

        sequence = scene.text_revision_updates(
            "HELP", update_id=1, message_id=8, chat_id=42, user_id=7,
            edits=[(2, 2, "دفتر"), (3, 2, "کتاب")],
        )
        for update in sequence:
            await app.dispatch(update)

        variants = [bt.PhotoSize("synthetic-small", "synthetic-u1", 320, 240),
                    bt.PhotoSize("synthetic-large", "synthetic-u2", 640, 480)]
        image = scene.photo_update(
            variants, update_id=4, message_id=9, chat_id=42, user_id=7, caption="درس",
        )
        await app.dispatch(image)

    assert seen == [("normal","HELP"),("edited","دفتر"),("edited","کتاب"),("photo",640)]
    assert scene.matched_count == 0

asyncio.run(main())
```

در اینجا فقط handlerهای محلی اجرا می‌شوند، هیچ فراخوانی خروجی یا عملیات ویرایش/بارگیری واقعی وجود ندارد. نسخه‌های نمونهٔ fixture قبل‌تر در [مثال‌های محلی](release-103-local.md) آمده‌اند.
