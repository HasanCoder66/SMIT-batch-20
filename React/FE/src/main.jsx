import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider, CssBaseline, createTheme } from "@mui/material";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { NotifyProvider } from "./components/Notifier.jsx";

const theme = createTheme({
  palette: { primary: { main: "#5b5bd6" }, background: { default: "#f5f6fb" } },
  shape: { borderRadius: 12 },
  typography: { fontFamily: "Inter, Roboto, sans-serif", button: { textTransform: "none", fontWeight: 600 } },
});

createRoot(document.getElementById("root")).render(
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <BrowserRouter>
      <NotifyProvider>
        <AuthProvider>
          <App />
        </AuthProvider>
      </NotifyProvider>
    </BrowserRouter>
  </ThemeProvider>
);
