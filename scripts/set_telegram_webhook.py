
import httpx

from app.core.config import settings


response = httpx.post(
    f"https://api.telegram.org/bot{settings.telegram_bot_token}/setWebhook",
    data={
        "url": "https://candid-semiexposed-dung.ngrok-free.dev/api/v1/telegram/webhook",
        "secret_token": settings.telegram_webhook_secret,
    },
)

print(response.json())
