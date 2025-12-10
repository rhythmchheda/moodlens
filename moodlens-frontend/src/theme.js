import { createTheme } from "@mui/material/styles";

export const getTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      background: {
        default: mode === "dark" ? "#0e0e0e" : "#f4f4f4",
        paper: mode === "dark" ? "#1a1a1a" : "#ffffff",
      },
      text: {
        primary: mode === "dark" ? "#fff" : "#111",
      },
    },
    typography: {
      fontFamily: "Inter, sans-serif",
    },
  });
