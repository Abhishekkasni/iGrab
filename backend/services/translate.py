import httpx

LIBRE_TRANSLATE_URL = "https://libretranslate.com/translate"

async def translate_text(text: str, target_lang: str) -> str:
    async with httpx.AsyncClient(timeout=30) as client:
        response = await client.post(
            LIBRE_TRANSLATE_URL,
            json={
                "q": text,
                "source": "auto",
                "target": target_lang,
                "format": "text",
            },
            headers={"Content-Type": "application/json"},
        )
        response.raise_for_status()
        data = response.json()
        return data.get("translatedText", text)