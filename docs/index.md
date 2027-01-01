---
hide:
  - navigation
  - toc
---

<div class="landing-hero" markdown="1">

<div class="landing-intro" markdown="1">

<span class="landing-kicker">راهنمای توسعه‌دهندگان · Python</span>

# اولین بازوی بله‌ات را بساز. { #batoon }

با Batoon از یک فرمان ساده شروع کن و قدم‌به‌قدم به بازوی حرفه‌ای برس. آموزش‌های فارسی، نمونه‌های کاربردی و مرجع فنی در یک جا.

[شروع یادگیری](quickstart.md){ .landing-button .landing-primary } [مرجع API](api-at-a-glance.md){ .landing-button }

<span class="landing-meta">راهنمای فارسی Batoon 1.0.3 · Python 3.11+</span>

</div>

<div class="landing-demo" markdown="1">

<span class="demo-label" dir="ltr">Batoon / Python</span>

```python
import batoon as bt

app = bt.App.from_env()

@app.command("start")
async def start(message):
    await message.reply("سلام!")

app.run()
```

[راهنمای App و مفهوم env](concepts.md)

</div>

</div>

## از کجا شروع کنم؟

<div class="landing-paths" markdown="1">

<div class="landing-path" markdown="1">

<img class="path-icon" src="assets/icons-d2/sticker-rocket.svg" width="72" height="72" alt="" loading="lazy">

<span class="path-no">۰۱</span>

### اولین قدم

نصب کتابخانه، فهم توکن و اجرای اولین فرمان بدون نیاز به اتصال به بله.

[نصب و اولین بازو](quickstart.md) · [مفاهیم پایه](concepts.md)

</div>

<div class="landing-path" markdown="1">

<img class="path-icon" src="assets/icons-d2/sticker-bot.svg" width="72" height="72" alt="" loading="lazy">

<span class="path-no">۰۲</span>

### ساخت بازوی خودت

فرمان‌ها، دکمه‌ها، مسیریابی و تعامل با کاربران را با نمونه‌های کاربردی یاد بگیر.

[نمونه‌های پروژه](examples/index.md) · [پیام‌ها و مسیریابی](routing.md)

</div>

<div class="landing-path" markdown="1">

<img class="path-icon" src="assets/icons-d2/sticker-book-open.svg" width="72" height="72" alt="" loading="lazy">

<span class="path-no">۰۳</span>

### مرجع توسعه‌دهنده

نام متدها، گزینه‌ها و مدل‌ها را پیدا کن؛ یا برای اجرای پایدار آماده شو.

[خلاصهٔ دستورها](api-at-a-glance.md) · [اجرا و استقرار](running-reliably.md)

</div>

</div>

<details class="landing-details" markdown="1">
<summary>همهٔ مسیرهای آموزشی، توضیح نسخه و مجوز</summary>

> **وضعیت نسخه و بسته:** شمارهٔ نصب‌شده را با `python -m batoon --version` ببینید. اطلاعات انتشار و نتیجهٔ بررسی هر نسخه در [صفحهٔ نسخه‌ها](releases.md) آمده است.

Batoon کتابخانهٔ پایتون برای ساخت بازو در بله است. برای یک ربات ساده، `App` درخواست‌های بله و ثبت فرمان را کنار هم می‌گذارد؛ برای پروژهٔ بزرگ‌تر می‌توانید از خود `Bot`، چند `Router` و ذخیره‌سازی اختیاری SQLite استفاده کنید.

**اگر کد هم‌نسخه با این راهنما را دارید و تازه شروع کرده‌اید:** [روش نصب را انتخاب کنید](quickstart.md#choose-install)، سپس [با دادهٔ ساختگی به /start پاسخ دهید](quickstart.md#cli-init-with-test). این تمرین نیازی به توکن واقعی یا اتصال به بله ندارد. **نسخهٔ پایدار 1.0.3** در [GitHub Releases](https://github.com/AmirMohamadTalebi/Batoon/releases/tag/v1.0.3) منتشر شده است؛ [همین نسخه در PyPI](https://pypi.org/project/batoon/1.0.3/) نیز منتشر شده و هش بسته‌های آن تأیید شده است. [صد تغییر تازه و مثال‌ها](release-103.md). [بتای 1.0.0b2](https://pypi.org/project/batoon/1.0.0b2/) برای آموزش‌های قدیمی همچنان در دسترس است. اگر فایل بسته در اختیار دارید، [نصب wheel](quickstart.md#install-wheel) و [ZIP آفلاین](offline-install.md) راهنمای جداگانه دارند؛ در حال توسعه می‌توانید [از سورس نصب کنید](quickstart.md#install-from-source).

## تمرین‌هایی که می‌توانید انتخاب کنید

| هدف | مثال و راهنما |
| --- | --- |
| env و App را بفهمید و اولین برنامه را بسازید | [مفاهیم پایه](concepts.md) · [راهنمای App](app.md) · [اولین پروژهٔ آفلاین](first-project.md) |
| فرمان، دکمه و صفحه‌بندی داشته باشید | [مسیریابی](routing.md) · [تقسیم فرمان‌ها بین دو Router](examples/modular-support.md) · [ساخت کیبورد](keyboard.md) · [راه callback](callbacks.md) · [کاتالوگ آفلاین ۱۸ کالا](examples/paginated-catalog.md) |
| متن، فایل و رسانه را بخوانید | [فیلترها](filters.md) · [خواندن پیام و فرستنده](reading-message.md) · [ارسال و دانلود رسانه](media.md) |
| درخواست خصوصی مخاطب یا مکان بسازید | [تمرین آفلاینِ رضایت و انصراف](examples/contact-location.md)؛ بازو داده را تکرار یا نگه‌داری نمی‌کند. |
| پیش از سنجاق یا تغییر تاپیک، وضعیت و مجوزها را بررسی کنید | [مدیریت امن گفتگو](group-administration.md) |
| وضعیت گفتگو را پس از شروع دوباره بازیابی کنید | [تمرین دو مرحله‌ای SQLite](examples/state-survey.md) · [ادغام داده در همان مرحله](state-data.md) |
| بازو را روشن بگذارید یا به وب‌هوک منتقل کنید | [اجرای پایدار و بازیابی polling](running-reliably.md) · [دریافت آپدیت](updates.md) · [پایش و توقف](monitoring.md) · [چک‌لیست اجرای واقعی](operator-checklist.md) |
| مثال یا راه رفع اشکال دیگری پیدا کنید | [همهٔ نمونه‌ها](examples/index.md) · [آزمایش بدون شبکه](testing.md) · [رفع خطاهای رایج](troubleshooting.md) |

## مرجع و وضعیت انتشار

- **کار را می‌دانم، نام متد را نه:** از [خلاصهٔ دستورها](api-at-a-glance.md) شروع کنید؛ مثلاً برای فرستادن سند، `send_document` را در بخش فایل‌ها پیدا کنید و مثال آپلود را ببینید.
- **نام متد بله یا پایتون را دارم:** در [جدول امضاهای Bot](bot-api.md) با جست‌وجوی مرورگر (`Ctrl+F` یا `Cmd+F`) هر دو شکل، مثل `sendDocument` و `send_document`، را پیدا کنید. جدول پارامترها و نوع خروجی را کنار هم می‌آورد و برای کد عمومی هم پیوندِ هم‌نسخه دارد.
- **دنبال مدل، Router یا ابزار محلی هستم:** [مرجع مدل‌ها و API پایتون](reference.md) را ببینید؛ مثلاً `Message.best_photo` ویژگی محلی است، نه درخواست جداگانهٔ بله. [راهنمای پوشش API](api-coverage.md) این فرق و مسیر خام را توضیح می‌دهد. برای خطا یا دسترسی هم [راهنمای کلاینت](client.md#client-errors) را ببینید.

[نسخهٔ فعلی](releases.md) · [تاریخچهٔ تغییرات](release-history.md) · [چک‌لیست آمادگی Beta](beta-readiness.md) · [خلاصهٔ پیش‌نمایش مجوز](license.md) · [راهنمای ارتقای پروژه](migration.md)

مجوز Batoon منبع‌در‌دسترس است: برنامهٔ مستقل تجاری مجاز است، فروش خود کتابخانه به‌عنوان بستهٔ مستقل مجاز نیست. جزئیات بازتوزیع و تغییر نسخه را در [خلاصهٔ مجوز](license.md) بخوانید؛ این صفحه جایگزین متن کامل نیست.


</details>
