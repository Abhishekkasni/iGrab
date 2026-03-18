import os
import httpx
from dotenv import load_dotenv

load_dotenv()

from groq import Groq

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

async def transcribe_from_url(video_url: str) -> str:
    async with httpx.AsyncClient(timeout=60) as http:
        response = await http.get(video_url)
        response.raise_for_status()
        audio_bytes = response.content

    transcription = client.audio.transcriptions.create(
        file=("audio.mp4", audio_bytes, "audio/mp4"),
        model="whisper-large-v3-turbo",
        response_format="text",
    )
    return transcription