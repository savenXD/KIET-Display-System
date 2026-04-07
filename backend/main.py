from fastapi import FastAPI
from data.script import fetchdata, fetchledcontent, fetchnews
from helper.converter import conv
from helper.split import split
from fastapi.responses import RedirectResponse
import time
app = FastAPI(root_path="/kietdata")
from fastapi.middleware.cors import CORSMiddleware
origins = [
    "https://kiet-cs-display.vercel.app",
    "http://localhost:5173/"
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,   
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
cache = {
    "main": None,
    "led": None,
    "news": None,
    "last_updated": 0
}

def refresh_all():
    cache["main"] = conv(fetchdata())
    cache["led"] = conv(fetchledcontent())
    cache["news"] = conv(fetchnews())
    cache["last_updated"] = time.time()
    return cache

@app.get("/")
def home():
    return RedirectResponse(url="docs")

@app.get("/all")
def allData():
    if cache["main"] is None:
        refresh_all()
    return cache["main"]

@app.get("/filter")
def filter_data(year: str | None = None, section: str | None = None):
    if cache["main"] is None:
        refresh_all()
    data = [split(r) for r in cache["main"]]
    if year:
        data = [r for r in data if r.get("year") == year]
    if section:
        data = [r for r in data if r.get("section","").lower() == section.lower()]
    return data

@app.get("/search")
def search(q: str):
    if cache["main"] is None:
        refresh_all()
    query = q.lower()
    return [row for row in cache["main"] if any(query in str(v).lower() for v in row.values())]

@app.get("/led")
def ledContent():
    if cache["led"] is None:
        refresh_all()
    return cache["led"]

@app.get("/news")
def news():
    if cache["news"] is None:
        refresh_all()
    return cache["news"]

@app.get("/stats")
def get_stats():
    if cache["main"] is None:
        refresh_all()
    return {
        "total_main_records": len(cache["main"]),
        "total_led_posts": len(cache["led"]),
        "total_news_items": len(cache["news"]),
    }

@app.get("/latest-news")
def latest_news(limit: int = 5):
    if cache["news"] is None:
        refresh_all()
    return cache["news"][-limit:]
@app.get("/refresh")
def refreshData():
    refresh_all()
    return {"status": "refreshed"}