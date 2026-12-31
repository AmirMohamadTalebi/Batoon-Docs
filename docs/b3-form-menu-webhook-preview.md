# فرم، منوی چندزبانه و مشاهدهٔ وضعیت وب‌هوک

> **برای Batoon 1.0.2.** این نسخه در GitHub Releases و PyPI منتشر و فایل‌ها تأیید شده‌اند؛ [نسخه و هش بسته‌ها](releases.md). مثال‌ها آفلاین و ساختگی‌اند؛ آن‌ها را به نسخه‌های قدیمی‌تر تعمیم ندهید.

## اصلاح چند جواب فرم در یک مرحله

با `draft.revise_many(changes) -> FormDraftStep` می‌توان مثلاً تعداد و تاریخ سفارش ثبت‌شده را هم‌زمان اصلاح کرد. changes یک dict معمولی و غیرخالی با کلیدهای دقیقِ فیلدهای قبلاً پرشده و مقادیر خام مطابق قواعد همان فرم است. اعتبارسنجی طبق ترتیب شمای فرم انجام می‌شود، نه ترتیب کلیدهای changes.

```python
import batoon as bt

schema = bt.FormSchema({
    "quantity": bt.FormField.integer(minimum=1, maximum=9),
    "date": bt.FormField.iso_date(),
    "note": bt.FormField.text(trim=True),
})
original = bt.FormDraft(schema, values={"quantity": 2, "date": "2027-01-01"})

changed = original.revise_many({"date": "۲۰۲۷-۰۱-۰۲", "quantity": "۳"})
assert changed.ok and changed.key is None and changed.draft is not None
assert changed.draft.values == {"quantity": 3, "date": "2027-01-02"}
assert changed.draft.next_key == "note"

bad = original.revise_many({"date": "not-a-date", "quantity": "99"})
assert not bad.ok and bad.draft is None and bad.key == "quantity"
assert bad.reason == "invalid_input" and bad.field_reason == "out_of_range"
assert original.values == {"quantity": 2, "date": "2027-01-01"}
```

اگر یک مقدار نامعتبر باشد، هیچ پیش‌نویس جزئی برنمی‌گردد؛ key نخستین فیلد نامعتبر و field_reason دلیل قاعدهٔ همان فیلد است. حد حجم ۱۲۸ KiB بر مجموع UTF-8 مقادیر استانداردشدهٔ نهایی اعمال می‌شود، نه تک‌تک تغییرهای میانی؛ اگر سقف نهایی نقض شود، draft_too_large و key=None برمی‌گردد. کلید ناشناخته، هنوز پرنشده یا دیکشنری نامعتبر با خطا رد می‌شود. نتیجهٔ معتبر تازه است و اصل فرم دست‌نخورده می‌ماند. این عملیات ذخیره، مجوز یا ارتباط بین فیلدهای وابسته را خودکار بررسی نمی‌کند؛ برای حذف جواب‌های وابسته از rewind و برای ذخیره/کنترل هم‌زمانی از سیاست صریح برنامه استفاده کنید.

## منوی اینلاین چندزبانه، بدون تغییر شناسهٔ دکمه

`InlineKeyboard.from_catalog_choices(catalog, choices, *, namespace, language_code=None, columns=2)` برچسب را از LocaleCatalog معمولی با fallback دقیق، زبان اصلی و زبان پیش‌فرض می‌گیرد؛ کلید choices مقدار ثابت callback و مقدار آن نام کلید کاتالوگ است. ترتیب درج دیکشنری، گروه callback و تعداد ستون‌ها حفظ می‌شوند.

```python
import asyncio

import batoon as bt


async def main():
    catalog = bt.LocaleCatalog({
        "en": {"hours": "Hours", "contact": "Contact", "help": "Help"},
        "fa": {"hours": "ساعت کاری"},
        "fa-IR": {"contact": "تماس"},
    }, default="en")
    choices = {"hours": "hours", "contact": "contact", "help": "help"}
    local = bt.InlineKeyboard.from_catalog_choices(
        catalog, choices, namespace="support", language_code="fa-IR",
    )
    english = bt.InlineKeyboard.from_catalog_choices(
        catalog, choices, namespace="support", language_code="en",
    )
    expected = {"inline_keyboard": [
        [{"text": "ساعت کاری", "callback_data": "support:hours"},
         {"text": "تماس", "callback_data": "support:contact"}],
        [{"text": "Help", "callback_data": "support:help"}],
    ]}
    assert local.to_dict() == expected
    assert [b["callback_data"] for row in local.to_dict()["inline_keyboard"] for b in row] == [
        b["callback_data"] for row in english.to_dict()["inline_keyboard"] for b in row
    ]
    for platform in ("bale", "telegram"):
        scenario = bt.OfflineBotScenario(platform=platform)
        scenario.expect("sendMessage", {"chat_id": 42, "text": "راهنما", "reply_markup": expected},
            result={"message_id": 9, "date": 1, "chat": {"id": 42, "type": "private"}})
        async with scenario.bot() as bot:
            await bot.send_text(42, "راهنما", reply_markup=local)
        assert scenario.matched_count == 1


asyncio.run(main())
```

کلید یا برچسب ناموجود/خالی رد می‌شود؛ دو برچسب نمایشی یکسان می‌توانند callback متفاوت داشته باشند. محدودیت‌های قبلی ۱ تا ۲۵۶ انتخاب، ۱ تا ۴ ستون و حداکثر ۶۴ بایت callback_data همراه namespace باقی‌اند. این ابزار متن قالب‌دار را خودکار render نمی‌کند، زبان را از هویت کاربر حدس نمی‌زند و handler نمی‌سازد. ساخت منو محلی است؛ ارسال نمونه صریح و ساختگی است. مجوز کلیک و تطبیق پیام/کاربر وظیفهٔ برنامه است.

## شمار رویدادهای باقی‌مانده و زمان خطای وب‌هوک (تلگرام)

همان `await bot.get_webhook_info() -> WebhookInfo` در یک درخواستِ خواندنی، سه ویژگی اختیاری `pending_update_count`، `last_error_date` و `last_synchronization_error_date` از نوع int | None را برای تلگرام می‌دهد. عدد صحیح نامنفی گزارش‌شده حفظ می‌شود؛ زمان‌ها Unix time خام هستند، نه وضعیت یا برآورد زمان فعلی سرویس. مقدار غایب یا نامعتبر (از جمله bool و عدد منفی) None است. با وجود اینکه شمار در مرجع تلگرام الزامی است، پاسخ قدیمیِ فقط URL همچنان پذیرفته می‌شود؛ در بله نیز این سه ویژگی None می‌مانند.

```python
import asyncio

import batoon as bt


async def main():
    result = {
        "url": "", "pending_update_count": 18, "last_error_date": 1893456000,
        "last_synchronization_error_date": False,
    }
    for platform in ("telegram", "bale"):
        scenario = bt.OfflineBotScenario(platform=platform)
        scenario.expect("getWebhookInfo", {}, result=result)
        async with scenario.bot() as bot:
            info = await bot.get_webhook_info()
            if platform == "telegram":
                assert info.pending_update_count == 18
                assert info.last_error_date == 1893456000
            else:
                assert info.pending_update_count is None and info.last_error_date is None
            assert info.last_synchronization_error_date is None
            assert not info.is_active
        assert scenario.matched_count == 1


asyncio.run(main())
```

None به معنی صفر، سلامت، عدم خطا یا دسترسی زنده نیست. URL خالی یعنی وب‌هوک فعال گزارش نشده، نه خالی بودن صف. برابری و hash مدل همچنان فقط URL و بستر را در نظر می‌گیرند؛ repr نه این داده‌ها و نه شمار/زمان‌ها را نمایش می‌دهد. تشخیص تغییر شمار/زمان‌ها مقایسهٔ صریح همان ویژگی‌ها را می‌خواهد. این مشاهده نه تنظیم/حذف وب‌هوک، نه تغییر polling و نه خواندن خودکار صف است؛ متن خطا و IP یا راز وب‌هوک به این مدل اضافه نشده‌اند. [مرجع تلگرام](https://core.telegram.org/bots/api#webhookinfo).

[نمونه‌های دیگر نسخهٔ 1.0.2](b3-accepted-refinements.md) · [راهنمای سناریوی آفلاین](offline-scenario-preview.md)
