from fastapi import APIRouter, Request, HTTPException
from slowapi import Limiter
from slowapi.util import get_remote_address
from services.instagram import fetch_post_ytdlp
from services.whisper import transcribe_from_url

limiter = Limiter(key_func=get_remote_address)
router = APIRouter()

@router.get("/{shortcode}/transcript")
@limiter.limit("5/minute")
async def get_transcript(shortcode: str, request: Request):
    try:
        post = fetch_post_ytdlp(shortcode)
        video_url = post.get("videoUrl")
        if not video_url:
            raise HTTPException(
                status_code=400,
                detail="No video found — transcript only works on video posts"
            )
        transcript = await transcribe_from_url(video_url)
        return {"transcript": transcript}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))