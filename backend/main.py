from contextlib import asynccontextmanager
import asyncio
import time
from fastapi import FastAPI
from data.script import fetchdata, fetchledcontent, fetchnews
from helper.converter import conv
from helper.split import split
from fastapi.responses import RedirectResponse
from fastapi.middleware.cors import CORSMiddleware

cache = {
    "main": [],
    "led": [],
    "news": [],
    "last_updated": 0
}

def sync_refresh_all():
    main_raw = fetchdata()
    led_raw = fetchledcontent()
    news_raw = fetchnews()

    if main_raw:
        cache["main"] = conv(main_raw)
    if led_raw:
        cache["led"] = conv(led_raw)
    if news_raw:
        cache["news"] = conv(news_raw)

    cache["last_updated"] = time.time()
    return cache

async def async_refresh_all():
    return await asyncio.to_thread(sync_refresh_all)

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Prime cache on startup without blocking server launch
    asyncio.create_task(async_refresh_all())
    yield

app = FastAPI(root_path="/kietdata", lifespan=lifespan)

origins = ["*"]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,   
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def home():
    return RedirectResponse(url="docs")

@app.get("/all")
async def allData():
    if not cache["main"]:
        await async_refresh_all()
    return cache["main"]

@app.get("/filter")
async def filter_data(year: str | None = None, section: str | None = None):
    if not cache["main"]:
        await async_refresh_all()
    data = [split(r.copy()) for r in cache["main"]]
    if year:
        data = [r for r in data if r.get("year") == year]
    if section:
        data = [r for r in data if r.get("section","").lower() == section.lower()]
    return data

@app.get("/search")
async def search(q: str):
    if not cache["main"]:
        await async_refresh_all()
    query = q.lower()
    return [row for row in cache["main"] if any(query in str(v).lower() for v in row.values())]

@app.get("/led")
async def ledContent():
    if not cache["led"]:
        await async_refresh_all()
    return cache["led"]

@app.get("/news")
async def news():
    if not cache["news"]:
        await async_refresh_all()
    return cache["news"]

@app.get("/stats")
async def get_stats():
    if not cache["main"]:
        await async_refresh_all()
    return {
        "total_main_records": len(cache["main"]),
        "total_led_posts": len(cache["led"]),
        "total_news_items": len(cache["news"]),
    }

@app.get("/latest-news")
async def latest_news(limit: int = 5):
    if not cache["news"]:
        await async_refresh_all()
    return cache["news"][-limit:]

@app.get("/refresh")
async def refreshData():
    asyncio.create_task(async_refresh_all())
    return {"status": "refresh_triggered"}