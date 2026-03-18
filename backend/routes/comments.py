from fastapi import APIRouter, Request, HTTPException

router = APIRouter()

@router.get("/{shortcode}/comments")
async def get_comments(shortcode: str, request: Request):
    raise HTTPException(
        status_code=503,
        detail="Comments coming soon — switching to RapidAPI"
    )