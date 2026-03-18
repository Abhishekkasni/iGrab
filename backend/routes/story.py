from fastapi import APIRouter, Request, HTTPException

router = APIRouter()

@router.get("/{username}")
async def get_stories(username: str, request: Request):
    raise HTTPException(
        status_code=503,
        detail="Stories coming soon — switching to RapidAPI"
    )