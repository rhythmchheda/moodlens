import React from "react";
import { Card, CardContent, Typography, Button } from "@mui/material";

function SongCard({ song, accent }) {
  if (!song) return null;

  return (
    <Card className="song-card" style={{ borderColor: accent }}>
      <CardContent>
        <Typography variant="h5" style={{ fontWeight: 600, color: accent }}>
          🎵 Suggested Song
        </Typography>

        <Typography variant="h4" style={{ fontWeight: 700, marginTop: "10px" }}>
          {song.title}
        </Typography>

        <Typography variant="subtitle1" style={{ opacity: 0.8 }}>
          {song.artist}
        </Typography>

        {song.url && (
          <Button
            variant="text"
            href={song.url}
            target="_blank"
            style={{ color: accent, marginTop: "8px" }}
          >
            Open on Spotify
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

export default SongCard;
