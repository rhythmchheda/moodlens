import cv2
import numpy as np
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from deepface import DeepFace

from recommender import get_hybrid_tracks_for_emotion
from spotify import *
import uvicorn

QUOTES = {
    "Happy": "Happiness looks great on you.",
    "Sad": "It’s okay to feel this way — you're stronger than you think.",
    "Angry": "Take a deep breath, let the fire settle.",
    "Neutral": "Being okay is enough.",
    "Fear": "You are safe. You are grounded.",
    "Surprise": "Life is full of surprises!",
}

app = FastAPI()

# ---------------- CORS -------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_headers=["*"],
    allow_methods=["*"],
)


# ---------------- ANALYZE ENDPOINT -------------------
@app.post("/analyze")
async def analyze_emotion(file: UploadFile = File(...)):
    print("File received:", file.filename)

    # Read the incoming image bytes
    image_bytes = await file.read()

    # Convert bytes → numpy image
    bytes_np = np.frombuffer(image_bytes, np.uint8)
    img = cv2.imdecode(bytes_np, cv2.IMREAD_COLOR)

    if img is None:
        print("ERROR: failed to decode image")
        raise HTTPException(status_code=400, detail="Invalid image uploaded")

    try:
        result = DeepFace.analyze(img, actions=["emotion"], enforce_detection=False)
        emotion = result[0]["dominant_emotion"].capitalize()
    except Exception as e:
        print("DeepFace failed:", e)
        raise HTTPException(status_code=500, detail=str(e))

    # Get songs
    tracks = get_hybrid_tracks_for_emotion(emotion)

    return {
        "emotion": emotion,
        "quote": QUOTES.get(emotion, "You're doing great."),
        "tracks": tracks,
    }


# ---------------- RECOMMEND ENDPOINT -------------------
@app.get("/recommend")
async def recommend(emotion: str):
    emotion = emotion.capitalize()
    tracks = get_hybrid_tracks_for_emotion(emotion)

    return {
        "emotion": emotion,
        "tracks": tracks,
        "songs": [t["title"] for t in tracks],
    }


# ---------------- ROOT -------------------
@app.get("/")
async def root():
    return {"status": "MoodLens backend running"}


if __name__ == "__main__":
    uvicorn.run("app:app", reload=True)
