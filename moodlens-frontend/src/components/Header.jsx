    import React from "react";
import { AppBar, Toolbar, Typography, IconButton } from "@mui/material";
import { LightMode, DarkMode } from "@mui/icons-material";

const Header = ({ mode, setMode }) => {
  return (
    <AppBar position="static" color="transparent" elevation={0}>
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography variant="h5" sx={{ fontWeight: 600 }}>
          🎭 MoodLens
        </Typography>

        <IconButton
          color="inherit"
          onClick={() => setMode(mode === "light" ? "dark" : "light")}
        >
          {mode === "light" ? <DarkMode /> : <LightMode />}
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
