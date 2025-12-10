import os
import time
import random
from typing import List, Dict, Any

import requests
from dotenv import load_dotenv

# ----------------------------------------
# FORCE LOAD .env FROM THIS FOLDER
# ----------------------------------------
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
ENV_PATH = os.path.join(BASE_DIR, ".env")

print("ENV PATH:", ENV_PATH)
load_dotenv(dotenv_path=ENV_PATH)

SPOTIFY_CLIENT_ID = os.getenv("SPOTIFY_CLIENT_ID")
SPOTIFY_CLIENT_SECRET = os.getenv("SPOTIFY_CLIENT_SECRET")

USE_SPOTIFY = bool(SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET)

print("SPOTIFY CLIENT ID LOADED:", bool(SPOTIFY_CLIENT_ID))
print("SPOTIFY ENABLED:", USE_SPOTIFY)

# ----------------------------------------
# TOKEN CACHE
# ----------------------------------------
_token_cache = {"access_token": None, "expires_at": 0}


def _get_access_token() -> str:
    if not USE_SPOTIFY:
        print("[Spotify] Disabled. No client ID loaded.")
        return ""

    now = time.time()
    if _token_cache["access_token"] and now < _token_cache["expires_at"]:
        return _token_cache["access_token"]

    resp = requests.post(
        "https://accounts.spotify.com/api/token",
        data={"grant_type": "client_credentials"},
        auth=(SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET),
    )

    if resp.status_code != 200:
        print("[Spotify] Token error:", resp.text)
        return ""

    data = resp.json()
    _token_cache["access_token"] = data["access_token"]
    _token_cache["expires_at"] = now + data["expires_in"]
    return data["access_token"]


def _api_get(path: str, params: Dict[str, Any]):
    token = _get_access_token()
    if not token:
        return {}

    resp = requests.get(
        f"https://api.spotify.com/v1/{path}",
        headers={"Authorization": f"Bearer {token}"},
        params=params,
    )

    if resp.status_code != 200:
        print(f"[Spotify] API GET FAILED: {resp.text}")
        return {}

    return resp.json()


# ----------------------------------------
# REAL PLAYLIST IDS (OFFICIAL SPOTIFY)
# ----------------------------------------

EMOTION_PLAYLISTS: Dict[str, List[str]] = {
    "Happy": [
        "37i9dQZF1DX3rxVfibe1L0",  # Happy Hits
        "37i9dQZF1DXdPec7aLTmlC",  # Mood Booster
    ],
    "Sad": [
        "37i9dQZF1DWVrtsSlLKzro",  # Sad Songs
        "37i9dQZF1DWX83CujKHHOn",  # Life Sucks
    ],
    "Angry": [
        "37i9dQZF1DX76Wlfdnj7AP",  # Metal Essentials
        "37i9dQZF1DWXLeA8Omikj7",  # Rock Hard
    ],
    "Neutral": [
        "37i9dQZF1DX4sWSpwq3LiO",  # Chill Hits
        "37i9dQZF1DX889U0CL85jj",  # Deep Focus
    ],
    "Fear": [
        "37i9dQZF1DWZqd5JICziP0",  # Calm Vibes
        "37i9dQZF1DWWEJlAGA9gs0",  # Peaceful Piano
    ],
    "Surprise": [
        "37i9dQZF1DX1qNJ6703wIX",  # Pop Rising
        "37i9dQZF1DWYmmr74INQlb",  # EDM Hits
    ],
}

EMOTION_KEYWORDS = {
    "Happy": ["happy", "feel good", "upbeat"],
    "Sad": ["sad", "heartbreak", "melancholy"],
    "Angry": ["angry", "rage", "aggressive"],
    "Neutral": ["chill", "relaxing", "lofi"],
    "Fear": ["calm", "peaceful", "soothing"],
    "Surprise": ["exciting", "energetic"],
}


# ----------------------------------------
# NORMALIZE TRACK OBJECT
# ----------------------------------------
def _normalize(item):
    track = item.get("track", item)
    if not track or "id" not in track:
        return None

    return {
        "id": track["id"],
        "title": track.get("name", "Unknown"),
        "artist": ", ".join(a.get("name", "") for a in track.get("artists", [])),
        "url": track.get("external_urls", {}).get("spotify"),
        "preview_url": track.get("preview_url"),
    }


# ----------------------------------------
# HYBRID SONG FETCHING
# ----------------------------------------
def get_hybrid_tracks_for_emotion(emotion: str, max_total: int = 60):
    if not USE_SPOTIFY:
        print("[Spotify] Disabled. Returning empty tracks.")
        return []

    emotion = emotion.capitalize()
    results = []
    playlist_ids = EMOTION_PLAYLISTS.get(emotion, [])

    print(f"[Spotify] Fetching tracks for emotion: {emotion}")
    print("Playlists:", playlist_ids)

    # 1. Playlists
    for pid in playlist_ids:
        data = _api_get(f"playlists/{pid}/tracks", {"limit": 50})
        items = data.get("items", [])
        print(f"[Spotify] Playlist {pid}: {len(items)} tracks")
        for item in items:
            tr = _normalize(item)
            if tr:
                results.append(tr)

    # 2. Keyword search
    keyword = random.choice(EMOTION_KEYWORDS.get(emotion, ["mood"]))
    data = _api_get("search", {"q": keyword, "type": "track", "limit": 20})
    items = data.get("tracks", {}).get("items", [])
    print(f"[Spotify] Search '{keyword}': {len(items)} tracks")
    for item in items:
        tr = _normalize(item)
        if tr:
            results.append(tr)

    # Dedupe
    seen = set()
    unique = []
    for tr in results:
        if tr["id"] not in seen:
            seen.add(tr["id"])
            unique.append(tr)

    print(f"[Spotify] FINAL TRACK COUNT: {len(unique)}")

    random.shuffle(unique)
    return unique[:max_total]
