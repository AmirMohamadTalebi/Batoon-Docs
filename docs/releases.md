---
hide:
  - toc
---

# انتشار و نسخه‌ها

## وضعیت فعلی

**نسخهٔ پایدار 1.0.3 در ۱ ژانویهٔ ۲۰۲۷، ساعت 16:16:21 UTC در [GitHub Releases](https://github.com/AmirMohamadTalebi/Batoon/releases/tag/v1.0.3) منتشر شد.** هر چهار فایل با بسته‌های اجرای رسمی تطبیق داده شده‌اند. همان wheel و sdist در [PyPI](https://pypi.org/project/batoon/1.0.3/) نیز منتشر و هش‌های آن‌ها تأیید شدند.

[فهرست کامل ۱۰۰ تغییر](release-103.md) · [۲۷ نمونه](release-103-examples.md) · [نصب ZIP پایدار](offline-install.md)

### بسته‌های تأییدشدهٔ نسخهٔ 1.0.3

| فایل | اندازه (بایت) | SHA-256 |
|---|---:|---|
| [batoon-1.0.3.tar.gz](https://github.com/AmirMohamadTalebi/Batoon/releases/download/v1.0.3/batoon-1.0.3.tar.gz) | 1117898 | `6b1b5834a903e16a4d7113a5fd0e9b669165eaf18dd8d378ee6e7d4fa0960575` |
| [batoon-1.0.3-py3-none-any.whl](https://github.com/AmirMohamadTalebi/Batoon/releases/download/v1.0.3/batoon-1.0.3-py3-none-any.whl) | 373591 | `870b0501dbcbd5ec2c79e29246a9d40d3772912c4e76ad4e7396f939af090b9a` |
| [batoon-1.0.3-offline.zip](https://github.com/AmirMohamadTalebi/Batoon/releases/download/v1.0.3/batoon-1.0.3-offline.zip) | 922487 | `5abf45224b21905af98a8f3d7ece3d6761c6a2353242a169fd33a1fc9c3d0b49` |
| [SHA256SUMS](https://github.com/AmirMohamadTalebi/Batoon/releases/download/v1.0.3/SHA256SUMS) | 273 | `39070d56569d07085576d03e3a329c22382bb74a61804eeae2ba5b65b8fca55e` |

سورس همین نسخه: [c7294e62](https://github.com/AmirMohamadTalebi/Batoon/commit/c7294e62f809fcdad35d1f2777692c679117444f). هش ZIP و wheel را با SHA256SUMS بالا تطبیق دهید. wheel داخل ZIP دقیقاً همان wheel انتشار GitHub و PyPI است.

### نتیجهٔ آزمون رسمی نسخهٔ 1.0.3

اجرای رسمی [53160099176](https://github.com/AmirMohamadTalebi/Batoon/actions/runs/53160099176) در هر پنج مرحله موفق بود؛ [اجرای انتشار محافظت‌شدهٔ PyPI](https://github.com/AmirMohamadTalebi/Batoon/actions/runs/53168675335) نیز موفق بود و هش دو فایل عمومی تطبیق داده شد. همهٔ محیط‌ها از فایل‌های نگهداری‌شدهٔ همان اجرای رسمی استفاده کردند. شمار آزمون‌ها برای هر محیط جداگانه گزارش می‌شود:

| محیط | سورس | همان wheel نصب‌شده |
|---|---|---|
| Linux – CPython 3.11 | ۲۷۹۹ موفق، ۲ skip | ۲۷۹۹ موفق، ۲ skip |
| Linux – CPython 3.12 | ۲۷۹۹ موفق، ۲ skip | ۲۷۹۹ موفق، ۲ skip |
| Linux – CPython 3.13 | ۲۷۹۹ موفق، ۲ skip | ۲۷۹۹ موفق، ۲ skip |
| Windows بومی – CPython 3.12 | ۲۷۸۹ موفق، ۱۲ skip | ۲۷۸۹ موفق، ۱۲ skip |

بررسی نوع‌دهی سخت‌گیرانهٔ نمونهٔ مصرف‌کننده، بررسی نوع‌دهی ۶۶ فایل بسته، نصب هش‌دار ZIP و تمرین آغازین نیز موفق بودند. آزمون‌های API از داده‌های ساختگی استفاده کردند؛ عملکرد زندهٔ بله یا تلگرام، پوشش کامل API و موفقیت آزمون‌های skip شده ادعا نمی‌شود.

## تاریخچهٔ نسخهٔ پایدار 1.0.2

**نخستین نسخهٔ پایدار 1.0.2 در ۳۱ دسامبر ۲۰۲۶، ساعت 17:09:12 UTC در [GitHub Releases](https://github.com/AmirMohamadTalebi/Batoon/releases/tag/v1.0.2) منتشر شد.** همین نسخه در [PyPI](https://pypi.org/project/batoon/1.0.2/) نیز منتشر و فایل‌های آن تأیید شدند؛ wheel در 17:15:13 و sdist در 17:15:15 UTC همان روز بارگذاری شدند. بایت‌ها و هش این دو فایل در هر دو سرویس یکسان‌اند. تگ‌های 1.0.0 و 1.0.1 سورس بودند، نه انتشار عمومی بسته.

[خلاصهٔ ۸۰ تغییر و دو اصلاح Windows](stable-release.md) · [راهنمای نصب ZIP تاریخی 1.0.2](offline-install-102.md) · [مرجع API نسخهٔ 1.0.2](bot-api.md)

### بسته‌های تأییدشدهٔ نسخهٔ 1.0.2

| فایل | اندازه (بایت) | SHA-256 |
|---|---:|---|
| [batoon-1.0.2.tar.gz](https://github.com/AmirMohamadTalebi/Batoon/releases/download/v1.0.2/batoon-1.0.2.tar.gz) | 914940 | `862a4437d55d98246fd2596048d8e1dba26b97f0ec42fff4bb223f37376a9ed0` |
| [batoon-1.0.2-py3-none-any.whl](https://github.com/AmirMohamadTalebi/Batoon/releases/download/v1.0.2/batoon-1.0.2-py3-none-any.whl) | 300902 | `788bd97081d41cf0eadc45361b0a3eb5c2282d0237e3a8365329d128ec3742f0` |
| [batoon-1.0.2-offline.zip](https://github.com/AmirMohamadTalebi/Batoon/releases/download/v1.0.2/batoon-1.0.2-offline.zip) | 850340 | `21a496d2d76c4d6fff19a655164d4afc0aef57a524cf359523d31f26075e7750` |
| [SHA256SUMS](https://github.com/AmirMohamadTalebi/Batoon/releases/download/v1.0.2/SHA256SUMS) | 273 | `8ab0341336d0c868dccf3fa50acaa3e0177be167c66409cc4901633aa157afdd` |

سورس همین نسخه: [a173ac88](https://github.com/AmirMohamadTalebi/Batoon/commit/a173ac880da184c80bf6334aff7d034b2759186f). هش ZIP و wheel را با SHA256SUMS تأییدشدهٔ بالا تطبیق دهید. فایل wheel داخل ZIP دقیقاً همان wheel انتشار GitHub و PyPI است.

### نتیجهٔ آزمون رسمی همین نسخه

اجرای رسمی [53004887557](https://github.com/AmirMohamadTalebi/Batoon/actions/runs/53004887557) در هر پنج مرحله موفق بود؛ [انتشار محافظت‌شدهٔ PyPI](https://github.com/AmirMohamadTalebi/Batoon/actions/runs/53006335252) نیز موفق و فایل‌های عمومی تطبیق داده شدند. شمار آزمون‌ها برای هر محیط به‌صورت جداگانه گزارش می‌شود:

| محیط | سورس | همان wheel نصب‌شده |
|---|---|---|
| Linux – CPython 3.11 | ۲۳۵۱ موفق، ۲ skip | ۲۳۵۱ موفق، ۲ skip |
| Linux – CPython 3.12 | ۲۳۵۱ موفق، ۲ skip | ۲۳۵۱ موفق، ۲ skip |
| Linux – CPython 3.13 | ۲۳۵۱ موفق، ۲ skip | ۲۳۵۱ موفق، ۲ skip |
| Windows بومی – CPython 3.12 | ۲۳۴۲ موفق، ۱۱ skip | ۲۳۴۲ موفق، ۱۱ skip |

بررسی نوع‌دهی سخت‌گیرانهٔ نمونهٔ مصرف‌کننده، بررسی معمول نوع‌دهی ۵۵ فایل پکیج، نصب هش‌دار ZIP، doctor، پروژهٔ آغازین و ۹۷ آزمون ابزار سازنده نیز موفق بودند. آزمون‌های شبکه از دادهٔ ساختگی استفاده کردند؛ عملکرد زندهٔ بله یا تلگرام، پوشش تمام API یا اجرای آزمون‌های skip شده ادعا نمی‌شود.

## تاریخچهٔ بتای دوم 1.0.0b2

**بتای `1.0.0b2` در ۲۸ دسامبر ۲۰۲۶ در [PyPI](https://pypi.org/project/batoon/1.0.0b2/) و [پیش‌انتشار GitHub](https://github.com/AmirMohamadTalebi/Batoon/releases/tag/v1.0.0b2) منتشر شد.** هش‌های منتشرشده در هر دو سرویس با بسته‌های دقیق بررسی‌شده تطبیق داده شدند.

### تغییرهای بتای دوم

- [فرمان با متن دقیق](routing.md#exact-command): با `@app.command("start", exact=True)` فقط `/start` را بگیرید؛ آرگومان، فاصله، اشارهٔ @ و املای متفاوت منطبق نیستند. رفتار پیش‌فرض فرمان‌ها تغییر نکرده است.
- [فیلتر متن عادی](filters.md#ordinary-text): برای پاسخ عمومی از `@app.on_message(bt.filters.ordinary_text)` استفاده کنید؛ پیام فرمان، رسانه، رخداد سیستمی یا متن نامعتبر پاسخ پیش‌فرض نمی‌گیرد.
- بهبود قواعد فیلتر کپشن و متن فارسی، تشخیص تداخل نصب، مدیریت اتمی وضعیت گفتگوها، بررسی مسیرها و قابلیت‌های آزمایشی تلگرام.

### قابلیت‌های این بتا

- **مسیریابی و عیب‌یابی:** دلیل انتخاب مسیر فرمان یا دکمه و در صورت درخواست، نام تابع ثبت‌شده را ببینید؛ مثلاً مشخص کنید کلیک روی «لغو سفارش» نامزد کدام هندلر است، بدون اجرای آن. [راهنمای مسیریابی](routing.md) و [دکمه‌ها](callbacks.md)
- **تلگرام (آزمایشی):** منطق مشترک ربات را با انتخاب صریح بستر، توکن جدا و میزبان رسمی تلگرام دوباره استفاده کنید؛ مثلاً فرمان راهنمای یک ربات بله را برای ربات مستقلی در تلگرام بازنویسی کنید. [راهنمای تلگرام](telegram.md)
- **پاسخ نوع‌دار چندرسانه‌ای:** پارامتر پاسخ متن و رسانه‌های پشتیبانی‌شده در حالت تلگرام به شکل مناسب همان بستر تبدیل می‌شود؛ مثلاً عکس رسید را در پاسخ به پیام سفارش بفرستید. [تفاوت‌های بله و تلگرام](telegram-comparison.md)
- **مدیریت رسانه:** از میان فایل‌های یک آلبوم، فقط آیتم‌های موردنیاز را با مسیر و سقف اندازهٔ مشخص برای دانلود آماده کنید؛ مثلاً دو عکس منتخب کاربر را ذخیره کنید، نه کل آلبوم را. [راهنمای رسانه](media.md)
- **بررسی محلی پروژه:** ابزارهای تشخیص وضعیت نصب و پیش‌بررسی آپدیت JSON، بدون نیاز به شبکه یا نمایش توکن؛ مثلاً دلیل اجرا نشدن ربات را با بررسی محیط پایتون پیدا کنید. [ابزارهای پروژه](starter-tools.md)
- **نصب بدون اینترنت:** استفاده از بستهٔ آفلاین همراه وابستگی‌ها برای رایانه‌ یا سروری که به PyPI دسترسی ندارد. [راهنمای نصب آفلاین](offline-install-beta2.md)

این قابلیت‌ها در نسخهٔ بررسی‌شدهٔ بتا قرار دارند. پشتیبانی آزمایشی تلگرام به معنی پوشش کامل API یا تأیید عملکرد روی سرویس واقعی نیست؛ موفقیت درخواست‌ها در بله و تلگرام به مجوزها و رفتار سرویس نیز وابسته است.

### انتخاب روش نصب بتای دوم

- **PyPI:** [نسخهٔ تأییدشده](https://pypi.org/project/batoon/1.0.0b2/)، نصب با `pip install batoon==1.0.0b2`.
- **Wheel:** [دانلود بستهٔ نصب‌پذیر](https://github.com/AmirMohamadTalebi/Batoon/releases/download/v1.0.0b2/batoon-1.0.0b2-py3-none-any.whl). برای نصب بدون اینترنت، وابستگی‌ها هم باید در دسترس باشند.
- **ZIP آفلاین:** [دانلود بستهٔ همراه وابستگی‌ها](https://github.com/AmirMohamadTalebi/Batoon/releases/download/v1.0.0b2/batoon-1.0.0b2-offline.zip) و [راهنمای تاریخی نصب](offline-install-beta2.md).

| فایل | اندازه (بایت) | SHA-256 |
|---|---:|---|
| [sdist](https://github.com/AmirMohamadTalebi/Batoon/releases/download/v1.0.0b2/batoon-1.0.0b2.tar.gz) | 761863 | `835965637d1cd801db2fc2cedcfa3724b7e4e82fe03de58bf7cb60ddd29d6765` |
| [Wheel](https://github.com/AmirMohamadTalebi/Batoon/releases/download/v1.0.0b2/batoon-1.0.0b2-py3-none-any.whl) | 263850 | `84d682ae935b61d1681a22139240d6b039aa91a5e5744035f90c9bfee57f745b` |
| [ZIP آفلاین](https://github.com/AmirMohamadTalebi/Batoon/releases/download/v1.0.0b2/batoon-1.0.0b2-offline.zip) | 813488 | `7e2592a0d6d5957dffaca5d45c5dec1ac1ffaf6bfc69be1085fe98baccec7494` |
| [SHA256SUMS](https://github.com/AmirMohamadTalebi/Batoon/releases/download/v1.0.0b2/SHA256SUMS) | 279 | `73eade03b993841bacf7be80cc374ddb5b8a2ab1c5568cfd5a4ec495de8a0bae` |

هش‌های هر چهار فایل در GitHub و فایل‌های sdist و wheel در PyPI با هش بسته‌های دقیق بررسی‌شده یکسان‌اند. [سورس منتشرشدهٔ همین نسخه](https://github.com/AmirMohamadTalebi/Batoon/commit/83fa67cc034bce77ddf71d432b2da1ac817ff850).

**بررسی بتای دوم:** روی Linux و Python 3.12.16، از میان ۲۰۶۶ آزمون wheel نصب‌شده ۲۰۶۴ آزمون موفق و دو آزمون اجرا نشدند (skip). نصب از ZIP آفلاین، بررسی نوع‌دهی، تمرین ساختگی /start و بازسازی wheel با همان بایت‌ها تأیید شدند. این نتایج تأیید Windows بومی یا سرویس زندهٔ بله و تلگرام نیست.

**بتای قبلی 1.0.0b1:** در ۲۵ دسامبر ۲۰۲۶ منتشر شد و همچنان در [PyPI](https://pypi.org/project/batoon/1.0.0b1/) و [GitHub](https://github.com/AmirMohamadTalebi/Batoon/releases/tag/v1.0.0b1) در دسترس است. [هش فایل‌های آن نسخه](https://github.com/AmirMohamadTalebi/Batoon/releases/download/v1.0.0b1/SHA256SUMS) و [نتایج آزمون تاریخی بتای اول](beta-readiness.md).

## تفاوت نامزد و انتشار

`1.0.0b2` قالب نسخهٔ پیش‌انتشار بتاست. وضعیت «نامزد» یعنی برای بررسی آماده شده؛ وضعیت «منتشرشده» فقط وقتی اعلام می‌شود که انتشار عمومی و فایل‌های قابل‌دریافت تأیید شده باشند. نسخه‌های داخلی توسعه نیز به‌خودی‌خود نسخهٔ عمومی نیستند.

برای تغییرات ثبت‌شدهٔ نسخه‌های پیشین، به [تاریخچهٔ نسخه‌ها](release-history.md) بروید. برنامهٔ کار آینده در [نقشهٔ راه](roadmap.md) آمده است.
