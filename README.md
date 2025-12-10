# 🎧 MoodLens — AI Emotion-Based Music Recommender

**AI + Computer Vision + Spotify Personalization**

MoodLens is an AI-powered web app that detects your facial emotion using your webcam and recommends Spotify tracks that match your mood. It combines computer vision, emotion AI, and a hybrid music recommendation engine inside a clean, Spotify-inspired UI.

---

## 🚀 Features

### 🧠 Emotion Detection (DeepFace + OpenCV)
- Captures an image using your webcam
- Detects **Happy, Sad, Angry, Neutral, Fear, Surprise**
- Uses DeepFace with TensorFlow and OpenCV
- No continuous scanning — user-controlled **Check Emotion** button

### 🎵 Music Recommendation (Spotify API)
- Emotion → Spotify mood playlists
- **Hybrid system:**
  - Curated playlists
  - Spotify search for mood keywords
- 30–80 high-quality tracks per emotion
- **"Suggest New Song"** button for fresh recommendations

### 🎨 Modern UI (React + Material UI)
- Spotify-style interface
- Emotion-based accent colors
- Dark & Light mode toggle
- Floating neon orb background animation
- Smooth animations & clean layout

---

## 🧱 Project Structure

```
moodlens/
│
├── moodlens-frontend/      # React + Material UI
│   ├── src/
│   ├── public/
│   └── package.json
│
├── moodlens-backend/       # FastAPI backend (DeepFace + Spotify)
│   ├── app.py
│   ├── recommender.py
│   ├── spotify.py
│   ├── utils/
│   └── requirements.txt
│
└── README.md
```

---

## 🧠 Tech Stack

### ⭐ Frontend
- React
- Material UI
- react-webcam
- Framer Motion
- Custom theme (Dark/Light)
- Floating neon background animation

### ⭐ Backend
- FastAPI
- DeepFace
- TensorFlow
- OpenCV, NumPy
- Spotify Web API

---

## ⚙️ Installation & Setup

### Clone the repository

```bash
git clone https://github.com/rhythmchheda/moodlens.git
cd moodlens
```

### 🔌 Backend Setup

```bash
cd moodlens-backend
python -m venv venv
venv\Scripts\activate     # Windows
# source venv/bin/activate  # macOS/Linux
pip install -r requirements.txt
```

Create a `.env` file in `moodlens-backend/`:

```env
SPOTIFY_CLIENT_ID=your_client_id
SPOTIFY_CLIENT_SECRET=your_client_secret
```

Run backend:

```bash
uvicorn app:app --reload
```

**Backend runs at:** 👉 http://127.0.0.1:8000/

### 💻 Frontend Setup

```bash
cd moodlens-frontend
npm install
npm start
```

**Frontend runs at:** 👉 http://localhost:3000/

---

## ▶️ How to Use

1. Start backend
2. Start frontend
3. Click **Check Emotion**
4. Webcam captures your face & sends it to backend
5. Backend detects emotion and returns:
   - Emotion name
   - Spotify track list
   - Matching quote
6. UI displays:
   - Emotion card (color-adaptive)
   - First recommended song
7. Click **Suggest New Song** for more music
8. Click **Check Emotion Again** to re-scan your mood

---

## 📦 Environment Variables

These belong in your backend `.env`:

```env
SPOTIFY_CLIENT_ID=xxxx
SPOTIFY_CLIENT_SECRET=xxxx
```

⚠️ **Keep this file private** — it is ignored via `.gitignore`.

---

## 🗂 .gitignore Recommendations

Your root `.gitignore` should include:

```gitignore
node_modules/
dist/
build/
venv/
__pycache__/
*.pyc
.env
*.env
.DS_Store
.vscode/
Thumbs.db
```

---

## 🧩 Future Enhancements

- Full playlist generation based on mood
- Emotion timeline visualization
- User login & personalized Spotify recommendations
- Emotion smoothing (averaging across multiple frames)
- Mobile-optimized UI

---

## 🤝 Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss ideas.

---

## 📝 License

MIT License © 2025 Rhythm Chheda
