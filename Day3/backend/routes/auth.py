from fastapi import APIRouter

router = APIRouter()

@router.post("/login")
async def login(credentials: dict):
    username = credentials.get("username", "user")
    return {
        "success": True,
        "username": username,
        "token": "demo-token-123"
    }