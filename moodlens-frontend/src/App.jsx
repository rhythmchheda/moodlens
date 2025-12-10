import React, { useState, useMemo, useEffect } from "react";
import { ThemeProvider } from "@mui/material/styles";
import { Container, Typography, IconButton, Button } from "@mui/material";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";

import EmotionWebcam from "./components/EmotionWebcam";
import SongCard from "./components/SongCard";
import FloatingOrbs from "./components/FloatingOrbs";
import { getTheme } from "./theme";

import "./styles.css";

const emotionColors = {
  Happy: "#f1c40f",
  Sad: "#3498db",
  Angry: "#e74c3c",
  Neutral: "#95a5a6",
  Fear: "#9b59b6",
  Surprise: "#e84393",
};

function App() {
  const [emotion, setEmotion] = useState(null);
  const [quote, setQuote] = useState("");
  const [song, setSong] = useState(null);
  const [accent, setAccent] = useState("#1db954");

  // THEME
  const [mode, setMode] = useState(
    () => localStorage.getItem("theme") || "dark"
  );

  const theme = useMemo(() => getTheme(mode), [mode]);

  useEffect(() => {
    localStorage.setItem("theme", mode);
  }, [mode]);

  const toggleTheme = () =>
    setMode((prev) => (prev === "light" ? "dark" : "light"));

  // ---- CAPTURE EMOTION ----
  const handleEmotion = async (imageBlob) => {
    const fd = new FormData();
    fd.append("file", imageBlob);

    const res = await fetch("http://127.0.0.1:8000/analyze", {
      method: "POST",
      body: fd,
    });

    const data = await res.json();
    console.log("ANALYZE RESPONSE:", data);

    if (!data || !data.emotion) {
      alert("Emotion detection failed");
      return;
    }

    setEmotion(data.emotion);
    setQuote(data.quote || "");
    setAccent(emotionColors[data.emotion] || "#1db954");

    // Save the FIRST song
    setSong(data.tracks?.[0] || null);
  };

  // ---- SUGGEST NEW ----
  const suggestNew = async () => {
    if (!emotion) return;

    const res = await fetch(
      `http://127.0.0.1:8000/recommend?emotion=${emotion}`
    );
    const data = await res.json();

    console.log("RECOMMEND RESPONSE:", data);

    if (!data.tracks || data.tracks.length === 0) {
      alert("No songs received.");
      return;
    }

    const randomSong =
      data.tracks[Math.floor(Math.random() * data.tracks.length)];

    setSong(randomSong);
  };

  return (
    <ThemeProvider theme={theme}>
      <FloatingOrbs color={accent} />

      <Container maxWidth="md" style={{ textAlign: "center", paddingTop: 30 }}>
        {/* THEME TOGGLE */}
        <IconButton
          onClick={toggleTheme}
          style={{ position: "absolute", top: 20, right: 20 }}
        >
          {mode === "dark" ? (
            <LightModeIcon style={{ color: "#fff" }} />
          ) : (
            <DarkModeIcon />
          )}
        </IconButton>

        {/* TITLE */}
        <Typography
          variant="h3"
          style={{
            color: accent,
            fontWeight: "700",
            marginBottom: "25px",
            display: "flex",
            gap: "10px",
            justifyContent: "center",
          }}
        >
          <span role="img">🎧</span> MoodLens
        </Typography>

        {/* CAMERA */}
        <EmotionWebcam onEmotionDetected={handleEmotion} accent={accent} />

        {/* RECOMMENDATIONS SECTION */}
        {emotion && (
          <>
            {/* EMOTION DISPLAY */}
            <div className="emotion-box" style={{ borderColor: accent }}>
              <Typography variant="h5" style={{ color: accent }}>
                Current Emotion
              </Typography>
              <Typography variant="h4" style={{ fontWeight: 700 }}>
                {emotion}
              </Typography>
            </div>

            {/* SONG CARD */}
            <SongCard song={song} accent={accent} />

            {/* BUTTON */}
            <Button
              variant="contained"
              style={{
                backgroundColor: accent,
                marginTop: "25px",
                padding: "10px 20px",
                fontWeight: 600,
              }}
              onClick={suggestNew}
            >
              Suggest New Song
            </Button>

            {/* QUOTE */}
            <Typography
              style={{
                marginTop: "15px",
                opacity: 0.9,
                fontSize: "1.2rem",
                color: accent,
              }}
            >
              💬 {quote}
            </Typography>
          </>
        )}
      </Container>
    </ThemeProvider>
  );
}

export default App;
