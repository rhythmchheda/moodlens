import random
from typing import Dict, Any

from spotify import get_hybrid_tracks_for_emotion, USE_SPOTIFY

fallback_quotes = {
    "Sad": [
        "It’s okay to feel this way. This moment will pass.",
        "You’ve survived every hard day — you’ll survive this one too.",
    ],
    "Happy": ["Happiness looks great on you."],
    "Angry": ["Peace is your power."],
    "Neutral": ["Being okay is enough."],
    "Fear": ["You are safe. Right here, right now."],
    "Surprise": ["Life still has magic."],
}

fallback_songs = {
    "Sad": ["Fix You – Coldplay", "Someone Like You – Adele"],
    "Happy": ["Good Life — OneRepublic"],
    "Angry": ["Numb — Linkin Park"],
    "Fear": ["Let It Be — The Beatles"],
    "Neutral": ["Bloom — ODESZA"],
    "Surprise": ["Adventure of a Lifetime — Coldplay"],
}


def get_recommendations(emotion: str) -> Dict[str, Any]:
    emotion = (emotion or "Neutral").capitalize()

    # Use playlists + search
    tracks = get_hybrid_tracks_for_emotion(emotion)

    if not tracks:
        tracks = []  # but still return songs list
        songs = fallback_songs.get(emotion, ["Imagine — John Lennon"])
    else:
        songs = [f"{t['title']} — {t['artist']}" for t in tracks]

    quote = random.choice(fallback_quotes.get(emotion, ["You are enough."]))

    return {
        "emotion": emotion,
        "quote": quote,
        "tracks": tracks,
        "songs": songs,
    }
