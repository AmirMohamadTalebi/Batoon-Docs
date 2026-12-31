# پشتیبانی آفلاین در بله و تلگرام

این تمرین برای Batoon **1.0.0b2** است. یک ربات کوچک با سه مسیر می‌سازیم: `/start`، متن دقیق `پیگیری` و پاسخ عمومی به متن معمولی. سپس همان هندلرها را در دو برنامهٔ جدا می‌سنجیم تا تفاوت شکل درخواست پاسخ بله و تلگرام را ببینیم. `MockTransport` مقصد همهٔ درخواست‌هاست؛ توکن نمونه ساختگی است و هیچ درخواست واقعی ارسال نمی‌شود.

پس از [نصب](../quickstart.md#choose-install)، کد را با نام `dual_support.py` ذخیره و با پایتون همان محیط اجرا کنید (برای مثال `./.venv/bin/python dual_support.py`).

```python
import asyncio
import json

import batoon as bt
import httpx

CHAT = {"id": 42, "type": "private"}


def register(app):
    @app.command("start")
    async def start(message):
        await message.reply("به پشتیبانی خوش آمدید.")

    @app.on_message(bt.filters.text("پیگیری"))
    async def track(message):
        await message.reply("درخواست شما در صف است.")

    @app.on_message(bt.filters.ordinary_text)
    async def ordinary(message):
        await message.reply("برای وضعیت درخواست، «پیگیری» بنویسید.")


async def check(platform):
    requests = []

    def fake_api(request):
        assert request.url.path.endswith("/sendMessage")
        payload = json.loads(request.content)
        requests.append((request.url.host, payload))
        return httpx.Response(200, json={"ok": True, "result": {
            "message_id": 50, "chat": CHAT, "date": 1,
            "text": payload["text"],
        }})

    transport = httpx.MockTransport(fake_api)
    async with httpx.AsyncClient(transport=transport, trust_env=False) as http:
        bot = bt.Bot("SYNTHETIC_ONLY", platform=platform, http_client=http)
        app = bt.App(bot)
        register(app)
        changes = [
            {"text": "/start"},
            {"text": "پیگیری"},
            {"text": "سلام"},
            {"text": "/unknown"},
            {"photo": [{"file_id": "fake-photo"}], "caption": "سلام"},
        ]
        for index, change in enumerate(changes, 1):
            await app.dispatch({"update_id": index, "message": {
                "message_id": index, "chat": CHAT, "date": 1, **change,
            }})

    expected_host = "tapi.bale.ai" if platform == "bale" else "api.telegram.org"
    expected_text = [
        "به پشتیبانی خوش آمدید.",
        "درخواست شما در صف است.",
        "برای وضعیت درخواست، «پیگیری» بنویسید.",
    ]
    expected = []
    for index, text in enumerate(expected_text, 1):
        reply = ({"reply_to_message_id": index} if platform == "bale"
                 else {"reply_parameters": {"message_id": index}})
        expected.append((expected_host, {"chat_id": 42, "text": text, **reply}))
    assert requests == expected
    print(platform, len(requests))


async def main():
    await check("bale")
    await check("telegram")


if __name__ == "__main__":
    asyncio.run(main())
```

خروجی `bale 3` و سپس `telegram 3` است. `/unknown` و عکسِ دارای کپشن هیچ پاسخ متن عادی نمی‌گیرند. پیام «پیگیری» از مسیر اختصاصی پاسخ می‌گیرد، نه از مسیر عمومیِ ثبت‌شده بعد از آن. بدنهٔ پاسخ به پیام در بله `reply_to_message_id` و در تلگرام `reply_parameters` دارد؛ انتخاب بستر صریح است، نه انتقال شناسه یا مجوز از یک سرویس به دیگری. [جدول تفاوت‌ها](../telegram-comparison.md) · [تست آفلاین](../testing.md)
