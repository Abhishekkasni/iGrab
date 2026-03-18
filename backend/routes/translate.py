from fastapi import APIRouter, Request, HTTPException
from slowapi import Limiter
from slowapi.util import get_remote_address
from services.translate import translate_text
from pydantic import BaseModel

limiter = Limiter(key_func=get_remote_address)
router = APIRouter()

class TranslateRequest(BaseModel):
    text: str
    target_lang: str

@router.post("/translate")
@limiter.limit("20/minute")
async def translate(body: TranslateRequest, request: Request):
    try:
        result = await translate_text(body.text, body.target_lang)
        return {"translated": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))