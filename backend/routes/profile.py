from fastapi import APIRouter, Request, HTTPException

router = APIRouter()

@router.get("/{username}")
async def get_profile(username: str, request: Request):
    raise HTTPException(
        status_code=503,
        detail="Profile fetching coming soon — switching to RapidAPI"
    )