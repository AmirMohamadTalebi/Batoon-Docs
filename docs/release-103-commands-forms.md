# نمونه‌های فرمان، فرم و برنامهٔ هفتگی | Batoon 1.0.3

این مثال‌های مستقل از داده‌های ساختگی استفاده می‌کنند و هیچ توکن واقعی، اتصال به پیام‌رسان، پرداخت یا عملیات زنده لازم ندارند. [همهٔ مثال‌ها](release-103-examples.md) · [فهرست تغییرها](release-103.md).

## ۱. فیلتر جست‌وجوی کتاب با گزینه، پیش‌فرض، پرچم و snapshot (۹، ۲۱ و ۶۰)

یک فرمان فرضی `/search` بسازید که دستهٔ کتاب را می‌گیرد، تعداد نتیجهٔ پیش‌فرض ۳ است و پرچم `--brief` شکل کوتاه نمایش را مشخص می‌کند. پرچم بدون مقدار است: توکن بعد از آن به‌عنوان ورودی خود پرچم مصرف نمی‌شود. پیکربندی قواعد را به JSON در حافظه تبدیل و برگردانید تا در تعریف بعدی همین رفتار را داشته باشید.

```python
import json
import batoon as bt

options = bt.CommandOptions(
    {
        "category": bt.FormField.choice(("کتاب", "دفتر")),
        "limit": bt.FormField.integer(minimum=1, maximum=10),
    },
    required=("category",),
    defaults={"limit": 3},
    flags=("brief",),
)
# Synthetic tokens after /search, not a shell command.
args = bt.CommandTokens(("--category=کتاب", "--brief", "history"), None)
result = options.parse(args)

assert result.ok
assert result.values == {"category": "کتاب", "limit": 3}
assert result.flags == ("brief",)
assert result.positionals == ("history",)

invalid = options.parse(
    bt.CommandTokens(("--category=کتاب", "--limit=0"), None)
)
assert not invalid.ok and invalid.reason == "invalid_value"
assert invalid.values is None

snapshot = json.loads(json.dumps(options.to_dict(), ensure_ascii=False))
assert snapshot["schema_version"] == 1
restored = bt.CommandOptions.from_dict(snapshot)
assert restored.parse(args) == result
```

**نکات مهم:** در کاربرد واقعی می‌توانید توکن‌های بعد از فرمان را با `Message.command_tokens()` به دست آورید؛ این نمونه آن مرحله را با توکن ساختگی جایگزین کرده، نه اجرای فرمان واقعی. سقف ۳۲ توکن و ۴۰۹۶ نویسه/۱۶ کیبی‌بایت UTF-8 است. نام گزینه از حرف ASCII شروع می‌شود و تا ۳۲ نویسه می‌تواند شامل حروف ASCII، ارقام، زیرخط و خط تیره باشد. گزینه‌های `required` را نمی‌شود با پیش‌فرض تنظیم کرد؛ پیش‌فرضِ گزینه معمولی باید از قبل کانونی و مطابق همان نوع خروجی field باشد (عدد ۳، نه رشتهٔ "3"). مقدار صریح غلط با پیش‌فرض جایگزین نمی‌شود. پرچم غایب در نتیجه درج نمی‌گردد و پرچم‌های حاضر به ترتیب تعریف برمی‌گردند. در قبال رد عادی نتیجه مقادیر ناقص نمی‌دهد. snapshot فقط تنظیمات را حفظ می‌کند، نه آرگومان یا نتیجهٔ کاربر. شکل بدون نام جایگزین همچنان نسخهٔ ۱ است؛ تغییر ۷۶ برای تنظیمات دارای نام جایگزین شکل نسخهٔ ۲ دارد. پیکربندی ذخیره‌شده را با نسخهٔ SDK سازگار نگه دارید، نه اجرای کد یا shell.

## ۲. بررسی مقدارهای فرم و ذخیرهٔ تعریف فرم، نه پاسخ‌ها (۱۳، ۲۶ و ۳۲)

فرم آزمایشی درخواست مطالعه شامل تاریخ میلادی، ساعت، مدت برحسب واحد فرضی اعشاری و نشانی ایمیل ساختگی است. می‌توان قواعد فرم را یک بار تعریف و دوباره ساخت، بدون اینکه مقادیر پاسخ وارد snapshot شوند.

```python
import json
import batoon as bt

schema = bt.FormSchema({
    "day": bt.FormField.iso_date(minimum="2027-01-01", maximum="2027-12-31"),
    "clock": bt.FormField.clock_time(minimum="09:00", maximum="17:00"),
    "duration": bt.FormField.fixed_decimal(scale=2, minimum="0", maximum="9.99"),
    "email": bt.FormField.email_address(trim=True),
})
config = json.loads(json.dumps(schema.to_dict(), ensure_ascii=False))
restored = bt.FormSchema.from_dict(config)
assert config["schema_version"] == 1

response = restored.validate({
    "day": "۲۰۲۷-۰۲-۰۱",
    "clock": "۱۲:۳۰",
    "duration": "۲.۵",
    "email": " Sample@EXAMPLE.INVALID ",
})
assert response.ok and response.values == {
    "day": "2027-02-01", "clock": "12:30",
    "duration": "2.50", "email": "Sample@example.invalid",
}
assert not restored.validate_partial({"clock": "18:00"}).ok
assert not restored.validate_partial({"duration": "2.505"}).ok
assert restored.validate_partial({"clock": "13:00"}).values == {"clock": "13:00"}
```

**نکات مهم:** تاریخ واقعاً میلادی است (نه تبدیل شمسی)، سال ۰۰۰۱ تا ۹۹۹۹ و قالب دقیق YYYY-MM-DD؛ تاریخ نامعتبر یا خارج از حدود رد می‌شود. ساعت HH:MM بین 00:00 و 23:59 و حدود شامل ابتدا و انتها در یک روز است. دادهٔ اعشاری با مقیاس ۱–۶، جداکنندهٔ نقطهٔ ASCII، نشانهٔ اختیاری ASCII و حداکثر ۶۴ رقم برای بخش صحیح به‌همراه مقیاس بررسی می‌شود؛ صفرهای اضافی اعشار پر می‌شوند ولی رقم بیش از مقیاس **گرد نمی‌شود** و رد می‌گردد. رشتهٔ کانونی برمی‌گردد، نه float و نه قاعدهٔ تبدیل واحد یا قیمت. ایمیل شکل متنی متداول را بررسی می‌کند و دامنه را کوچک می‌نویسد؛ مالکیت، امکان تحویل یا واقعی بودن نشانی را تأیید نمی‌کند. `validate_partial` فقط فیلدهای داده‌شده را می‌سنجد و کامل بودن را اثبات نمی‌کند. snapshot نسخهٔ ۱ ترتیب و قواعد پشتیبانی‌شده را نگه می‌دارد، نه پاسخ‌ها، state یا اجرا.

## ۳. واردکردن چند پاسخ پیاپی در یک مرحله بدون نیمه‌کاره تغییر دادن فرم (۱)

کاربر فرضی پس از انتخاب نوع مطالعه می‌خواهد تعداد و تاریخ را یک‌جا بدهد. اگر تاریخ یا تعداد اشتباه باشد، پیش‌نویس قبلی تغییر نمی‌کند. پس از پذیرش همه، یک پیش‌نویس جدید برگردانده می‌شود.

```python
import batoon as bt

schema = bt.FormSchema({
    "kind": bt.FormField.choice(("کتاب", "تمرین")),
    "quantity": bt.FormField.integer(minimum=1, maximum=5),
    "day": bt.FormField.iso_date(),
})
draft = bt.FormDraft(schema).submit("کتاب").draft
assert draft is not None and draft.next_key == "quantity"

rejected = draft.submit_many({"quantity": "۲", "day": "2027-02-30"})
assert not rejected.ok and rejected.draft is None and rejected.key == "day"
assert draft.values == {"kind": "کتاب"}

accepted = draft.submit_many({"quantity": "۲", "day": "۲۰۲۷-۰۲-۰۱"})
assert accepted.ok and accepted.draft is not None
assert accepted.draft.complete
assert accepted.draft.values == {
    "kind": "کتاب", "quantity": 2, "day": "2027-02-01",
}
assert draft.values == {"kind": "کتاب"}
```

**نکات مهم:** submit_many پاسخ‌های فیلدهای *بعدی و پیاپی* پیش‌نویس مرتب را می‌پذیرد؛ پرش از یک فیلد یا بازنویسی فیلد قبلی جزو این عملیات نیست. فرم تا ۳۲ فیلد و بودجهٔ کل پیش‌نویس ۱۲۸ کیبی‌بایت دارد. این متد در صورت خطای عادی نخستین فیلد نامعتبر به ترتیب فرم را گزارش می‌کند؛ ورودی بدشکل نیز رد می‌شود و هیچ نیمه‌تغییری روی draft قبلی نمی‌ماند. ذخیره، ارسال، تغییر state و مجوز کاربر خودکار نیستند و به این قابلیت نسبت داده نمی‌شوند.

## ۴. بازهٔ ساعت و برنامهٔ تکراری هفتگی، با زمان صریح خود توسعه‌دهنده (۳۹، ۴۳، ۵۷)

یک بازهٔ آموزشی فرضی از ساعت ۲۲ تا ۲ بامداد تعریف کنید و بررسی کنید با بازهٔ اسمی ۱ تا ۳ بامداد اشتراک دارد. سپس برنامهٔ هفتگی ثابت تعریف کنید و وضعیت دو ساعت مشخص را از آن بپرسید.

```python
import batoon as bt

late = bt.validate_time_range("۲۲:۰۰", "۰۲:۰۰", allow_overnight=True)
assert late.ok and late.minutes == 240 and late.overnight
assert not bt.validate_time_range("22:00", "02:00").ok

morning = bt.validate_time_range("01:00", "03:00")
touching = bt.validate_time_range("02:00", "03:00")
assert bt.clock_ranges_overlap(late, morning)
assert not bt.clock_ranges_overlap(late, touching)

hours = bt.WeeklyHours({
    0: (("09:00", "17:00"),),
    4: (("22:00", "02:00"),),
}, allow_overnight=True)

first = hours.status(weekday=0, clock="08:59")
second = hours.status(weekday=5, clock="01:59")
assert (first.is_open, first.minutes_until_change) == (False, 1)
assert (second.is_open, second.minutes_until_change) == (True, 1)
```

**نکات مهم:** بازه‌ها نیمه‌بازند: دقیقهٔ آغاز داخل و دقیقهٔ پایان خارج است. زمان برابر بازهٔ تهی است نه یک روز کامل. پایان زودتر از آغاز فقط با `allow_overnight=True` مجاز است. `clock_ranges_overlap` دو بازهٔ موفق اسمی را روی چرخهٔ ۲۴ ساعته مقایسه می‌کند، نه دو رویداد دارای تاریخ. `WeeklyHours` روز ۰ را **دوشنبه** و روز ۶ را **یکشنبه** می‌گیرد و حداکثر ۷ روز/۶۴ بازه می‌پذیرد؛ بازهٔ شبانه به روز بعد می‌رود، هم‌پوشان‌ها و بازه‌های متصل ادغام می‌شوند. `status` روز و ساعت صریح خودتان را می‌گیرد و تغییر بعدی را به دقیقهٔ اسمی (یا `None` برای وضعیت ثابت) برمی‌گرداند. این کد ساعت فعلی، تقویم، منطقهٔ زمانی، تغییر ساعت فصلی، رزرو، ظرفیت و باز بودن واقعی فروشگاه را نمی‌خواند یا اثبات نمی‌کند.
