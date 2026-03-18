from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded
from dotenv import load_dotenv
import os

load_dotenv()

from routes import post, profile, story, comments, transcript, translate

limiter = Limiter(key_func=get_remote_address)

app = FastAPI(
    title="IGrab API",
    description="Backend for IGrab — Instagram content fetcher",
    version="0.1.0"
)

app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[os.getenv("FRONTEND_URL", "http://localhost:3000")],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(post.router, prefix="/post", tags=["post"])
app.include_router(profile.router, prefix="/profile", tags=["profile"])
app.include_router(story.router, prefix="/stories", tags=["story"])
app.include_router(comments.router, prefix="/post", tags=["comments"])
app.include_router(transcript.router, prefix="/post", tags=["transcript"])
app.include_router(translate.router, tags=["translate"])

@app.get("/")
def root():
    return {"status": "IGrab API is running 🚀"}

@app.get("/health")
def health():
    return {"status": "ok"}