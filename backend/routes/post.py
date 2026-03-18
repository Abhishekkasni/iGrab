from fastapi import APIRouter, Request, HTTPException
from slowapi import Limiter
from slowapi.util import get_remote_address
from services.instagram import fetch_post_ytdlp

limiter = Limiter(key_func=get_remote_address)
router = APIRouter()

@router.get("/{shortcode}")
@limiter.limit("20/minute")
async def get_post(shortcode: str, request: Request):
    try:
        return fetch_post_ytdlp(shortcode)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/{shortcode}/download")
@limiter.limit("20/minute")
async def get_download_options(shortcode: str, request: Request):
    try:
        data = fetch_post_ytdlp(shortcode)
        return data.get("downloadOptions", [])
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))