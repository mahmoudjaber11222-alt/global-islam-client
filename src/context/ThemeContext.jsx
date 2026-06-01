import { createContext, useContext, useEffect, useMemo, useState } from "react";

const THEME_TOKENS = {
  dark: {
    background: "bg-slate-900",
    surface: "bg-slate-900/70",
    card: "bg-slate-900/80",
    border: "border-slate-800/70",
    primary: "text-cyan-300",
    secondary: "text-emerald-300",
    accent: "text-cyan-400",
    textPrimary: "text-slate-50",
    textMuted: "text-slate-400",
    success: "text-emerald-400",
    warning: "text-amber-400",
    danger: "text-rose-400",
    hover: "hover:bg-slate-800/60",
    shadow: "shadow-2xl shadow-slate-950/70",
    accentBg: "bg-slate-800/50",
    formCard: "bg-slate-900/70 border-slate-800/60",
    formBackground: "bg-slate-950",
    inputBackground: "bg-slate-950/60",
    inputBorder: "border-slate-700/80",
    inputText: "text-white placeholder:text-slate-500",
    buttonBackground: "bg-emerald-500",
    buttonHover: "hover:bg-emerald-400",
    buttonText: "text-white",
    buttonShadow: "shadow-lg shadow-emerald-500/40",
    focusRing:
      "focus:border-emerald-400 focus-visible:ring-2 focus-visible:ring-emerald-400/50",
    formTextPrimary: "text-slate-50",
    formTextMuted: "text-slate-400"
  },
  light: {
    background: "bg-slate-50",
    surface: "bg-white",
    card: "bg-white/90",
    border: "border-slate-200",
    primary: "text-sky-500",
    secondary: "text-emerald-500",
    accent: "text-sky-500",
    textPrimary: "text-slate-900",
    textMuted: "text-slate-500",
    success: "text-emerald-600",
    warning: "text-amber-500",
    danger: "text-rose-500",
    hover: "hover:bg-slate-100",
    shadow: "shadow-xl shadow-slate-300/70",
    accentBg: "bg-slate-100",
    formCard: "bg-white/90 border-slate-200",
    formBackground: "bg-slate-50",
    inputBackground: "bg-white",
    inputBorder: "border-slate-300",
    inputText: "text-slate-900 placeholder:text-slate-500",
    buttonBackground: "bg-sky-600",
    buttonHover: "hover:bg-sky-500",
    buttonText: "text-white",
    buttonShadow: "shadow-lg shadow-sky-500/40",
    focusRing:
      "focus:border-sky-500 focus-visible:ring-2 focus-visible:ring-sky-500/40",
    formTextPrimary: "text-slate-900",
    formTextMuted: "text-slate-500"
  }
};

const ThemeContext = createContext({
  theme: "dark",
  toggleTheme: () => {},
  tokens: THEME_TOKENS.dark
});

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "dark";
    const stored = window.localStorage.getItem("site-theme");
    return stored === "light" ? "light" : "dark";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window?.localStorage?.setItem("site-theme", theme);
  }, [theme]);

  const value = useMemo(
    () => ({
      theme,
      toggleTheme: () =>
        setTheme((prev) => (prev === "dark" ? "light" : "dark")),
      tokens: THEME_TOKENS[theme] ?? THEME_TOKENS.dark
    }),
    [theme]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}
