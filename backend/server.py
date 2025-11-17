from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Simple in-memory counter
counter = {"count": 0}

@app.get("/api/count")
async def get_count():
    return counter

@app.post("/api/increment")
async def increment():
    counter["count"] += 1
    return counter
