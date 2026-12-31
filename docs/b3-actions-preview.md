# پاسخ به پیام ذخیره‌شده و مدیریت پیام‌ها

> **برای Batoon 1.0.2.** این نسخه در GitHub Releases و PyPI منتشر و فایل‌ها تأیید شده‌اند؛ [نسخه و هش بسته‌ها](releases.md). مثال‌ها آفلاین و ساختگی‌اند؛ آن‌ها را به نسخه‌های قدیمی‌تر تعمیم ندهید.

## پاسخ صوتی یا انیمیشن به همان پیام

مثلاً درخواست پشتیبانی را به صورت MessageHandle نگه داشته‌اید و بعداً می‌خواهید راهنمای صوتی را به همان پیام در گفتگو و تاپیک اصلی ریپلای کنید.

| امضای متد MessageHandle | خروجی |
| --- | --- |
| <code>handle.reply_audio(audio: Path &#124; str, *, caption: str &#124; None = None, reply_markup: _SendMarkup &#124; None = None)</code> | <code>Message</code> |
| <code>handle.reply_voice(voice: Path &#124; str, *, caption: str &#124; None = None, reply_markup: _SendMarkup &#124; None = None)</code> | <code>Message</code> |
| <code>handle.reply_animation(animation: Path &#124; str, *, reply_markup: _SendMarkup &#124; None = None)</code> | <code>Message</code> |

همهٔ این متدها با await اجرا می‌شوند. Path مسیر محلی صریح برای آپلود است، رشته شناسهٔ فایل یا URL رسانه، نه مسیر محلی یا placeholder از نوع attach://. برای audio/voice سقف کپشن SDK در بله ۴۰۹۶ و تلگرام ۱۰۲۴ نویسه است؛ caption خالی هم مقدار صریح است. animation در این رابط caption ندارد. نوع داخلی _SendMarkup یعنی InlineKeyboard، ReplyKeyboardMarkup، ReplyKeyboardRemove یا دیکشنری؛ آن را import نکنید. رسانه باید محدودیت‌های واقعی بستر را هم داشته باشد؛ کتابخانه فرمت را تبدیل نمی‌کند و قابلیت پخش یا نمایش را تضمین نمی‌کند.

```python
import asyncio

import batoon as bt


async def main():
    for platform in ("bale", "telegram"):
        scenario = bt.OfflineBotScenario(platform=platform)
        quote = ({"reply_parameters": {"message_id": 8}} if platform == "telegram"
                 else {"reply_to_message_id": 8})
        keyboard = bt.ReplyKeyboardRemove()
        common = {"chat_id": -42, "message_thread_id": 3, **quote}
        for method, fields, mid in (
            ("sendAudio", {"audio": "DEMO_AUDIO_ID", "caption": "راهنما"}, 19),
            ("sendVoice", {"voice": "DEMO_VOICE_ID"}, 20),
            ("sendAnimation", {"animation": "DEMO_ANIMATION_ID",
                               "reply_markup": keyboard.to_dict()}, 21),
        ):
            scenario.expect(method, {**common, **fields}, result={
                "message_id": mid, "date": 1,
                "chat": {"id": -42, "type": "group"}, "message_thread_id": 3,
            })
        async with scenario.bot() as bot:
            handle = bt.MessageHandle(bot, chat_id=-42, message_id=8, thread_id=3)
            audio = await handle.reply_audio("DEMO_AUDIO_ID", caption="راهنما")
            voice = await handle.reply_voice("DEMO_VOICE_ID")
            animation = await handle.reply_animation("DEMO_ANIMATION_ID", reply_markup=keyboard)
            assert (audio.message_id, voice.message_id, animation.message_id) == (19, 20, 21)
            assert handle.message_id == 8
        assert scenario.matched_count == 3


asyncio.run(main())
```

در این آزمون فقط شناسهٔ ساختگی در JSON فرستاده می‌شود؛ هیچ فایل واقعی آپلود نمی‌شود. روی مسیر native، بله quote را با reply_to_message_id و تلگرام با reply_parameters می‌فرستد؛ تاپیک تعیین‌شده حفظ می‌شود و پاسخ ناسازگارِ گزارش‌شده معتبر تلقی نمی‌شود. هر عملیات یک ارسال صریح است؛ نه بازنویسی پیام قدیمی، نه ارسال مجدد خودکار. این بررسی‌ها اثبات مالکیت/مجوز یا وجود فعلی پیام نیستند. برای ذخیره، از to_dict و from_dict با Bot مناسب استفاده کنید، نه pickle؛ شناسهٔ پیام برگشتی با شناسهٔ پیام اصلی فرق دارد.

## حذف گروهیِ پیام‌های انتخاب‌شده (فقط تلگرام)

`await bot.delete_messages(chat_id: int | str, message_ids: Sequence[int]) -> bool` فقط برای تلگرام است. انتخاب شناسه‌های درست، تأیید عمل و مجوز حذف به عهدهٔ برنامه است؛ مانند deleteMessage محدودیت‌های خود سرویس برقرارند. یک درخواست برای ۱ تا ۱۰۰ شناسهٔ صحیح مثبت کمتر از `2**63` می‌فرستد (bool مجاز نیست). برخلاف انتقال دسته‌ای، ترتیب دادهٔ ورودی و تکرار شناسه‌ها حفظ می‌شود. بله پیش از درخواست این متد را رد می‌کند؛ حذف تک‌تک به‌عنوان fallback ندارد.

```python
import asyncio

import batoon as bt


async def main():
    # Synthetic test only: the actual transport is offline.
    selected = (8, 3, 8)
    telegram = bt.OfflineBotScenario(platform="telegram")
    telegram.expect("deleteMessages", {"chat_id": -43, "message_ids": [8, 3, 8]}, result=True)
    async with telegram.bot() as bot:
        assert await bot.delete_messages(-43, selected) is True
    assert telegram.matched_count == 1

    bale = bt.OfflineBotScenario(platform="bale")
    async with bale.bot() as bot:
        try:
            await bot.delete_messages(-43, selected)
        except ValueError:
            pass
        else:
            raise AssertionError("Bale must reject batch deletion")
    assert bale.matched_count == 0


asyncio.run(main())
```

True فقط نتیجهٔ بولی گزارش‌شده است، نه رسید تک‌تک شناسه‌ها یا شمار پیام‌های حذف‌شده؛ تلگرام ممکن است پیام‌های یافت‌نشده را رد کند و از آن‌ها بگذرد. False نیز همان نتیجهٔ گزارش‌شده است. پاسخ غیربولی به خطای ResponseError منجر می‌شود. اگر نتیجه نامعلوم شد، حذف را به صورت خودکار تکرار یا مقصد را عوض نکنید. این نمونه هیچ پیام واقعی را حذف نمی‌کند. [مرجع تلگرام](https://core.telegram.org/bots/api#deletemessages).

## آدرس پیام‌های تکمیل‌شده در ارسال متن چندبخشی

`batch.completed_handles: tuple[MessageHandle, ...]` یک snapshot محلی و تغییرناپذیر از رسیدهای معتبر ثبت‌شدهٔ همان لحظه است. ترتیب رسیدها حفظ می‌شود. هر آدرس تازه، Bot اصلی و مقصد درخواست و تاپیک تعیین‌شده را نگه می‌دارد، اما **شناسهٔ پیام فرستاده‌شده** را استفاده می‌کند، نه شناسهٔ پیام اصلی که batch به آن ریپلای می‌کرد. اگر تاپیک در درخواست مشخص نبود، None می‌ماند و از پاسخ تاپیک تازه‌ای حدس زده نمی‌شود.

مثلاً متن طولانی در چند بخش به پیام شمارهٔ ۸ ریپلای می‌شود. اگر بخش اول با شناسهٔ ۵۱ رسید معتبر داشت و بخش دوم خطا داد، آدرس بخش اول هنوز در دسترس است. این آدرس به طور خودکار هیچ کاری نمی‌کند.

```python
import asyncio
import json

import batoon as bt


async def main():
    for platform in ("bale", "telegram"):
        scenario = bt.OfflineBotScenario(platform=platform)

        def quoted(mid, text):
            quote = ({"reply_parameters": {"message_id": mid}} if platform == "telegram"
                     else {"reply_to_message_id": mid})
            return {"chat_id": -42, "message_thread_id": 3, "text": text, **quote}

        scenario.expect("sendMessage", quoted(8, "a"), result={
            "message_id": 51, "date": 1, "chat": {"id": -42, "type": "group"},
        })
        scenario.expect_response("sendMessage", quoted(8, "b"), status_code=400,
            response={"ok": False, "error_code": 400, "description": "Synthetic failure"})
        # The following separate follow-up is deliberately addressed to part 51.
        scenario.expect("sendMessage", quoted(51, "پیگیری جداگانه"), result={
            "message_id": 52, "date": 1, "chat": {"id": -42, "type": "group"},
        })
        async with scenario.bot() as bot:
            original = bt.MessageHandle(bot, chat_id=-42, message_id=8, thread_id=3)
            batch = original.prepare_reply_text_batch("ab", max_chars=1)
            before = batch.completed_handles
            assert before == ()
            try:
                await batch.send()
            except bt.APIError:
                pass
            else:
                raise AssertionError("Expected the synthetic second failure")
            assert batch.phase == "uncertain" and batch.attempted_count == 2
            first, = batch.completed_handles
            assert (first.chat_id, first.thread_id, first.message_id) == (-42, 3, 51)
            assert before == () and scenario.matched_count == 2
            # Real follow-up requires separate destination and permission checks.
            saved = json.loads(json.dumps(first.to_dict()))
            restored = bt.MessageHandle.from_dict(bot, saved)
            await restored.reply_text("پیگیری جداگانه")
        assert scenario.matched_count == 3


asyncio.run(main())
```

پیش از send، snapshot خالی است؛ هنگام ارسال یا بعد از پایان هم فقط رسیدهای کامل ثبت‌شده را دارد. اگر در حین ارسال عملیات لغو شود یا خطا رخ دهد، phase برابر uncertain می‌شود، آدرس‌های معتبر قبلی باقی می‌مانند و بخش در حال ارسالِ بدون رسید به آدرس تبدیل نمی‌شود. ممکن است آن بخش به مقصد رسیده باشد؛ نبودن آن در snapshot دلیل قطعی ارسال‌نشدن نیست. قبل از تصمیم برای پیگیری، وضعیت و مجوز را مستقل بررسی کنید. batch یک‌بارمصرف است؛ send دوبارهٔ همان batch مجاز نیست. خواندن completed_handles به معنی تحویل پیام، وجود فعلی آن، پاک‌سازی، حذف، ویرایش یا ارسال مجدد نیست. فقط با عملیات جداگانهٔ صریح می‌توان از آدرس استفاده کرد. این مثال سه درخواست ساختگی در هر بستر دارد و عملیات لغو در آزمون‌های مستقل SDK پوشش داده شده است.

## رسید نوع‌دار آپلود استیکر

`await bot.upload_sticker_file_info(user_id: int, sticker: Path) -> File` همان آپلود صریح قبلی را در بله و تلگرام یک بار انجام می‌دهد و رسید File را اعتبارسنجی می‌کند؛ getFile جداگانه نمی‌خواند. مسیر محلی Path و قواعد آپلود قبلی باقی‌اند؛ تلگرام فرمت را طبق پسوند پشتیبانی‌شدهٔ قبلی (.webp/.png، .tgs یا .webm) تعیین می‌کند. این روش اعتبار واقعی محتوای رسانه یا ایجاد بستهٔ استیکر را تضمین نمی‌کند. متد خام upload_sticker_file همچنان Any قبلی را می‌دهد.

رسید باید file_id و file_unique_id رشته‌های معتبر گزارش‌شده داشته باشد؛ file_id URL یا attach:// نیست. اندازهٔ اختیاری file_size عدد صحیح ۰ تا `2**52-1` یا None است و مسیر گزارش‌شدهٔ file_path در صورت نامعتبر یا غایب None می‌شود. این مسیر محلی نیست. file_unique_id برای دانلود/ارسال مجدد نیست؛ شناسهٔ فایل هم تضمین دسترسی یا امکان استفادهٔ دوباره در آینده نیست. اگر پس از ارسال رسید نامعتبر باشد، ResponseError رخ می‌دهد ولی ممکن است آپلود در واقعیت انجام شده باشد؛ خودکار تکرار نکنید.

```python
import asyncio
from email import policy
from email.parser import BytesParser
from pathlib import Path
from tempfile import TemporaryDirectory

import batoon as bt
import httpx


async def main():
    for platform in ("bale", "telegram"):
        calls = []

        async def fake_upload(request):
            parts = BytesParser(policy=policy.default).parsebytes(
                ("Content-Type: " + request.headers["content-type"] + "\r\n\r\n").encode()
                + await request.aread())
            fields = {p.get_param("name", header="content-disposition"): p.get_payload(decode=True)
                      for p in parts.iter_parts()}
            expected = {"user_id": b"42", "sticker": b"synthetic bytes"}
            if platform == "telegram":
                expected["sticker_format"] = b"static"
            assert fields == expected
            calls.append(request.url.path.rsplit("/", 1)[-1])
            return httpx.Response(200, json={"ok": True, "result": {
                "file_id": "demo-file", "file_unique_id": "demo-unique", "file_size": 17,
            }})

        with TemporaryDirectory() as folder:
            path = Path(folder) / "demo.webp"
            path.write_bytes(b"synthetic bytes")  # not a real sticker
            async with httpx.AsyncClient(transport=httpx.MockTransport(fake_upload), trust_env=False) as http:
                bot = bt.Bot("SYNTHETIC_ONLY", platform=platform, http_client=http)
                receipt = await bot.upload_sticker_file_info(42, path)
                assert isinstance(receipt, bt.File) and receipt.file_id == "demo-file"
                assert receipt.file_size == 17 and receipt.file_path is None
        assert calls == ["uploadStickerFile"]


asyncio.run(main())
```

این مثال فقط فایل موقت ساختگی و یک درخواست multipart ساختگی در هر بستر دارد، نه آپلود واقعی. دادهٔ خام receipt.raw ممکن است خصوصی باشد؛ در لاگ چاپ نکنید. [مرجع بله](https://docs.bale.ai/#uploadstickerfile) · [مرجع تلگرام](https://core.telegram.org/bots/api#uploadstickerfile).

## اتصال کلیک منو به رسید پیام فرستاده‌شده

`InlineMenuBinding.from_message(message, *, user_id, codec, allowed_values=None)` آدرس گزارش‌شدهٔ Message معمولی native را می‌گیرد؛ بازیگر user_id را برنامه صریح انتخاب می‌کند، نه نویسندهٔ پیام. شناسه‌های خام و نوع‌دار باید هم‌خوان باشند. تلگرام پیام عادیِ قابل‌استفاده با تاریخ مثبت می‌خواهد؛ نوع گزارش‌شدهٔ گفت‌وگو در بلهٔ قدیمی ممکن است غایب (نامعلوم) باشد. اگر نوع هر دو طرف معلوم است، تعارضشان رد می‌شود.

تفاوت با سازندهٔ قبلی: thread_id=None در سازنده محدودیت تاپیک ندارد، ولی در factory، نبودن تاپیک گزارش‌شده یعنی کلیک هم نباید تاپیک دیگری گزارش کند. این شرط به معنی اثبات نبودن تاپیک در سرویس نیست.

```python
import asyncio

import batoon as bt


async def main():
    codec = bt.CallbackRevision("menu", revision=4, minimum=1, maximum=12)
    menu = bt.InlineKeyboard().row(bt.InlineButton.callback("انتخاب", codec.encode(5)))
    receipt = {"message_id": 8, "date": 1, "chat": {"id": -42, "type": "group"}}
    for platform in ("bale", "telegram"):
        scenario = bt.OfflineBotScenario(platform=platform)
        scenario.expect("sendMessage", {"chat_id": -42, "text": "انتخاب", "reply_markup": menu.to_dict()},
                        result=receipt)
        async with scenario.bot() as bot:
            sent = await bot.send_text(-42, "انتخاب", reply_markup=menu)
            binding = bt.InlineMenuBinding.from_message(sent, user_id=7, codec=codec, allowed_values=(5,))

            def click(target, actor=7, data="menu:4:5"):
                return bt.CallbackQuery.from_dict(bot, {"id": "demo", "data": data, "message": target,
                    "from": {"id": actor, "first_name": "Fixture", "is_bot": False}})

            assert binding.decode(click(receipt)).value == 5
            assert binding.decode(click({**receipt, "message_thread_id": 3})).reason == "wrong_target"
            assert binding.decode(click(receipt, actor=8)).reason == "wrong_actor"
            assert binding.decode(click(receipt, data="menu:3:5")).reason == "stale"
            assert binding.decode(click(receipt, data="menu:4:9")).reason == "unknown_item"
        assert scenario.matched_count == 1


asyncio.run(main())
```

فقط ارسال ساختگیِ اولیه یک درخواست دارد؛ factory یا decode هیچ درخواست، تأیید callback یا تغییر وضعیت انجام نمی‌دهد. این تطبیق مالکیت، احراز هویت، مجوز، وجود زندهٔ منو، تازگی یا جلوگیری از replay نیست و markup پیام را هم نمی‌سنجد. قبل از اثر واقعی، کاربر و مقصد و وضعیت جاری خود را جداگانه بررسی کنید.

[قابلیت‌های محلی دیگر نسخهٔ 1.0.2](b3-preview.md) · [راهنمای OfflineBotScenario](offline-scenario-preview.md) · [مرجع امضاهای Bot نسخهٔ 1.0.2](bot-api.md)
