import React, { useEffect, useState } from "react";
import { Card, CardContent, Typography, Button, Link } from "@mui/material";
import api from "../api/api";
import { motion } from "framer-motion";

const Recommendations = ({ emotion }) => {
  const [fullList, setFullList] = useState([]);
  const [currentSong, setCurrentSong] = useState(null);
  const [quote, setQuote] = useState("");

  // Fetch full list on emotion change
  useEffect(() => {
    if (emotion) {
      api.get(`/recommend?emotion=${emotion}`).then((res) => {
        const data = res.data;

        const list = data.tracks && data.tracks.length > 0 
          ? data.tracks 
          : data.songs.map((s) => ({ title: s, artist: "", url: null, preview_url: null }));

        setFullList(list);
        setQuote(data.quote);

        // Pick a random first song
        if (list.length > 0) {
          setCurrentSong(list[Math.floor(Math.random() * list.length)]);
        }
      });
    }
  }, [emotion]);

  // Suggest new song from the list
  const suggestNew = () => {
    if (fullList.length > 1) {
      let newSong;
      do {
        newSong = fullList[Math.floor(Math.random() * fullList.length)];
      } while (newSong === currentSong);
      setCurrentSong(newSong);
    }
  };

  if (!emotion || !currentSong) return null;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <Card sx={{ mt: 3, borderRadius: 3 }}>
        <CardContent>
          <Typography variant="h6">🎵 Suggested Song</Typography>

          <Typography variant="h5" sx={{ mt: 1, fontWeight: 600 }}>
            {currentSong.title}
          </Typography>

          {currentSong.artist && (
            <Typography variant="subtitle1" sx={{ color: "gray" }}>
              {currentSong.artist}
            </Typography>
          )}

          {/* Spotify URL */}
          {currentSong.url && (
            <Link href={currentSong.url} target="_blank" underline="hover">
              Open on Spotify
            </Link>
          )}

          {/* Preview audio */}
          {currentSong.preview_url && (
            <audio controls src={currentSong.preview_url} style={{ marginTop: 10 }} />
          )}

          <Button
            variant="contained"
            sx={{ mt: 2, borderRadius: 2 }}
            onClick={suggestNew}
          >
            Suggest New
          </Button>

          <Typography variant="subtitle1" sx={{ mt: 3 }}>
            💬 Quote:
          </Typography>
          <Typography variant="body1">{quote}</Typography>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default Recommendations;
