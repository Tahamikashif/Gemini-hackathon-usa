from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import os
import httpx
from pydantic import BaseModel
from typing import Optional

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*", "https://gemini-hackathon-usa.vercel.app"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

OLLAMA_URL = os.getenv("OLLAMA_URL")
if not OLLAMA_URL:
    raise RuntimeError("OLLAMA_URL environment variable not set")

class ChatRequest(BaseModel):
    model: str
    prompt: str
    stream: Optional[bool] = False

@app.get("/")
def health():
    return {"status": "ok"}

@app.post("/chat")
async def chat_with_ollama(req: ChatRequest):
    try:
        async with httpx.AsyncClient(timeout=60) as client:
            res = await client.post(
                f"{OLLAMA_URL}/api/chat",
                json={
                    "model": req.model,
                    "messages": [{"role": "user", "content": req.prompt}],
                    "stream": req.stream
                }
            )

        if res.status_code != 200:
            raise HTTPException(status_code=res.status_code, detail=res.text)

        return res.json()

    except httpx.RequestError as e:
        raise HTTPException(
            status_code=500,
            detail=f"Ollama connection failed: {str(e)}"
        )

@app.get("/models")
async def get_models():
    try:
        async with httpx.AsyncClient(timeout=30) as client:
            res = await client.get(f"{OLLAMA_URL}/api/tags")

        if res.status_code != 200:
            raise HTTPException(status_code=res.status_code, detail=res.text)

        return res.json()

    except httpx.RequestError as e:
        raise HTTPException(
            status_code=500,
            detail=f"Ollama connection failed: {str(e)}"
        )

# Railway compatibility
app_var = app
