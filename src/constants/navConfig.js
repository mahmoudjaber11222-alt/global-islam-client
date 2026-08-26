import {
  IoHome,
  IoTime,
  IoBook,
  IoSparkles,
  IoNewspaper,
  IoSchool,
  IoPersonCircle,
  IoGitCompare
} from "react-icons/io5";
import { FaRobot, FaPrayingHands, FaBookOpen } from "react-icons/fa";

export const generateColorMap = (colors, isDark) => ({
  emerald: {
    activeBg: isDark ? "bg-emerald-700" : "bg-emerald-600",
    activeText: "text-white",
    text: `text-[${colors.secondary}]`,
    hoverBg: isDark ? `hover:bg-[${colors.surface2}]` : "hover:bg-emerald-50",
    dot: isDark ? colors.success : "#10b981",
    border: isDark ? colors.border : "#d1fae5",
    glow: isDark ? "shadow-emerald-500/20" : "shadow-emerald-500/15"
  },
  sky: {
    activeBg: isDark ? "bg-sky-700" : "bg-sky-600",
    activeText: "text-white",
    text: `text-[${colors.secondary}]`,
    hoverBg: isDark ? `hover:bg-[${colors.surface2}]` : "hover:bg-sky-50",
    dot: isDark ? colors.accent : "#0ea5e9",
    border: isDark ? colors.border : "#e0f2fe",
    glow: isDark ? "shadow-sky-500/20" : "shadow-sky-500/15"
  },
  amber: {
    activeBg: isDark ? "bg-amber-700" : "bg-amber-600",
    activeText: "text-white",
    text: `text-[${colors.secondary}]`,
    hoverBg: isDark ? `hover:bg-[${colors.surface2}]` : "hover:bg-amber-50",
    dot: isDark ? colors.accent : "#f59e0b",
    border: isDark ? colors.border : "#fef3c7",
    glow: isDark ? "shadow-amber-500/20" : "shadow-amber-500/15"
  },
  rose: {
    activeBg: isDark ? "bg-rose-700" : "bg-rose-600",
    activeText: "text-white",
    text: `text-[${colors.secondary}]`,
    hoverBg: isDark ? `hover:bg-[${colors.surface2}]` : "hover:bg-rose-50",
    dot: isDark ? colors.error : "#f43f5e",
    border: isDark ? colors.border : "#ffe4e6",
    glow: isDark ? "shadow-rose-500/20" : "shadow-rose-500/15"
  },
  violet: {
    activeBg: isDark ? "bg-violet-700" : "bg-violet-600",
    activeText: "text-white",
    text: `text-[${colors.secondary}]`,
    hoverBg: isDark ? `hover:bg-[${colors.surface2}]` : "hover:bg-violet-50",
    dot: isDark ? colors.accent : "#8b5cf6",
    border: isDark ? colors.border : "#ede9fe",
    glow: isDark ? "shadow-violet-500/20" : "shadow-violet-500/15"
  },
  orange: {
    activeBg: isDark ? "bg-orange-700" : "bg-orange-600",
    activeText: "text-white",
    text: `text-[${colors.secondary}]`,
    hoverBg: isDark ? `hover:bg-[${colors.surface2}]` : "hover:bg-orange-50",
    dot: isDark ? colors.accent : "#f97316",
    border: isDark ? colors.border : "#ffedd5",
    glow: isDark ? "shadow-orange-500/20" : "shadow-orange-500/15"
  },
  slate: {
    activeBg: isDark ? `bg-[${colors.surface2}]` : "bg-slate-700",
    activeText: isDark ? `text-[${colors.primary}]` : "text-white",
    text: `text-[${colors.secondary}]`,
    hoverBg: isDark ? `hover:bg-[${colors.surface2}]` : "hover:bg-slate-100",
    dot: isDark ? colors.quaternary : "#64748b",
    border: isDark ? colors.border : "#e2e8f0",
    glow: "shadow-slate-500/15"
  },
  cyan: {
    activeBg: isDark ? "bg-cyan-700" : "bg-cyan-600",
    activeText: "text-white",
    text: `text-[${colors.secondary}]`,
    hoverBg: isDark ? `hover:bg-[${colors.surface2}]` : "hover:bg-cyan-50",
    dot: isDark ? colors.accent : "#06b6d4",
    border: isDark ? colors.border : "#cffafe",
    glow: isDark ? "shadow-cyan-500/20" : "shadow-cyan-500/15"
  },
  ai: {
    activeBg: "bg-gradient-to-r from-violet-600 to-indigo-600",
    activeText: "text-white",
    text: "text-white",
    hoverBg: "",
    dot: "#ffffff",
    border: "transparent",
    glow: "shadow-violet-500/30"
  }
});

export const dropdownVariants = {
  hidden: { opacity: 0, y: -6, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1 }
};

export const mobileMenuVariants = {
  hidden: { height: 0, opacity: 0 },
  visible: { height: "auto", opacity: 1 },
  exit: { height: 0, opacity: 0 }
};

export const NAV_ICONS = {
  Home: IoHome,
  Prayers: IoTime,
  Quran: FaBookOpen,
  Athkar: IoSparkles,
  Articles: IoNewspaper,
  Learn: IoSchool,
  Dashboard: IoPersonCircle,
  "Religion Comparison": IoGitCompare,
  "AI Assistant": FaRobot
};

export const getNavIcon = (eventName) => NAV_ICONS[eventName] || null;
