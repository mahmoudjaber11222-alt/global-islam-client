import { createContext, useContext, useState, useEffect } from "react";
import { Colors } from "../constants/theme";

const ThemeContext = createContext(null);

export function ThemeProvider({ children, defaultMode = "dark" }) {
  const [mode, setMode] = useState(defaultMode);

  // Persist to localStorage and sync with document
  useEffect(() => {
    const saved = localStorage.getItem("theme-mode");
    if (saved === "dark" || saved === "light") setMode(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("theme-mode", mode);
    document.documentElement.setAttribute("data-theme", mode);
    document.documentElement.classList.toggle("dark", mode === "dark");
  }, [mode]);

  const toggle = () => setMode((prev) => (prev === "dark" ? "light" : "dark"));

  const colors = Colors[mode];
  return (
    <ThemeContext.Provider
      value={{ mode, colors, toggle, isDark: mode === "dark" }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
