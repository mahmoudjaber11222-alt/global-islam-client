import { motion } from "framer-motion";
// import RenderButton from "../components/Hero/RendererButton";
import useInput from "../hooks/useInput";
import useLanguage from "../hooks/useLanguage";
import Navbar from "../components/Navbar";
import SelectInput from "../components/common/Input/SelectInput";
import useStaticText from "../hooks/useStaticText";
import { useEffect } from "react";
import { Link } from "react-router";

const THEMES = {
  // 🌙 Core spiritual default (Islamic night / calm guidance)
  nightGuidance: {
    bg: "bg-gradient-to-br from-slate-950 via-slate-900 to-black",
    blobA: "bg-orange-500/20",
    blobB: "bg-amber-500/15",
    titleAccent: "text-orange-400",
    subtitle: "text-slate-300",
    text: "text-white",
    paragraph: "text-slate-300",
    primaryBtn:
      "bg-gradient-to-r from-orange-500 to-amber-500 text-black shadow-orange-500/30",
    secondaryBtn: "bg-orange-500/10 border-orange-400/30 text-orange-300",
    neutralBtn: "bg-white/5 border-slate-700 text-slate-200",
    fillPrimary: "bg-black/10",
    fillSecondary: "bg-orange-500/20",
    fillNeutral: "bg-white/10"
  },

  knowledgeDeepBlue: {
    bg: "bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950",
    blobA: "bg-blue-500/20",
    blobB: "bg-indigo-500/15",
    titleAccent: "text-blue-400",
    subtitle: "text-slate-300",
    text: "text-white",
    paragraph: "text-slate-300",
    primaryBtn:
      "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-blue-500/30",
    secondaryBtn: "bg-blue-500/10 border-blue-400/30 text-blue-300",
    neutralBtn: "bg-white/5 border-slate-700 text-slate-200",
    fillPrimary: "bg-white/10",
    fillSecondary: "bg-blue-500/20",
    fillNeutral: "bg-white/10"
  },

  cleanDaylight: {
    bg: "bg-gradient-to-br from-white via-slate-50 to-slate-100",
    blobA: "bg-slate-300/30",
    blobB: "bg-slate-400/20",
    titleAccent: "text-slate-900",
    subtitle: "text-slate-600",
    text: "text-slate-900",
    paragraph: "text-slate-600",
    primaryBtn: "bg-black text-white",
    secondaryBtn: "bg-orange-500/10 border-orange-300 text-orange-600",
    neutralBtn: "bg-white border-slate-200 text-slate-700",
    fillPrimary: "bg-white/10",
    fillSecondary: "bg-orange-500/20",
    fillNeutral: "bg-slate-200/50"
  },

  gardenSerenity: {
    bg: "bg-gradient-to-br from-slate-950 via-emerald-950 to-black",
    blobA: "bg-emerald-500/20",
    blobB: "bg-green-500/15",
    titleAccent: "text-emerald-400",
    subtitle: "text-slate-300",
    text: "text-white",
    paragraph: "text-slate-300",
    primaryBtn:
      "bg-gradient-to-r from-emerald-500 to-green-500 text-black shadow-emerald-500/30",
    secondaryBtn: "bg-emerald-500/10 border-emerald-400/30 text-emerald-300",
    neutralBtn: "bg-white/5 border-slate-700 text-slate-200",
    fillPrimary: "bg-black/10",
    fillSecondary: "bg-emerald-500/20",
    fillNeutral: "bg-white/10"
  },

  scholarlyTwilight: {
    bg: "bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900",
    blobA: "bg-purple-500/20",
    blobB: "bg-fuchsia-500/15",
    titleAccent: "text-purple-400",
    subtitle: "text-slate-300",
    text: "text-white",
    paragraph: "text-slate-300",
    primaryBtn:
      "bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-purple-500/30",
    secondaryBtn: "bg-purple-500/10 border-purple-400/30 text-purple-300",
    neutralBtn: "bg-white/5 border-slate-700 text-slate-200",
    fillPrimary: "bg-white/10",
    fillSecondary: "bg-purple-500/20",
    fillNeutral: "bg-white/10"
  }
};

// ── Theme configurations ──────────────────────────────────

// ── Styled Select Component ───────────────────────────────

const StyledSelect = ({ data, value, onChange, placeholder }) => {
  return (
    <div className="relative w-full max-w-xs mx-auto mt-8 group">
      {/* Glow backdrop */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-500/20 via-violet-500/20 to-amber-500/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500" />

      <div className="relative">
        {/* Globe icon */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none z-10">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-slate-400 group-hover:text-amber-400 transition-colors duration-300"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="2" y1="12" x2="22" y2="12" />
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
          </svg>
        </div>

        {/* Chevron icon */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none z-10">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-slate-500 group-hover:text-amber-400 transition-colors duration-300 group-hover:rotate-180"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>

        <select
          value={value}
          onChange={onChange}
          className="w-full appearance-none bg-slate-900/80 backdrop-blur-sm 
                     border border-slate-700/60 hover:border-amber-500/50 
                     text-slate-200 text-sm font-medium
                     rounded-xl pl-12 pr-12 py-3.5
                     cursor-pointer outline-none
                     transition-all duration-300 ease-out
                     focus:border-amber-500/70 focus:ring-2 focus:ring-amber-500/20
                     hover:bg-slate-800/80
                     shadow-lg shadow-black/20"
          style={{
            backgroundImage: "none"
          }}
        >
          <option value="" disabled className="bg-slate-900 text-slate-500">
            {placeholder || "Select language"}
          </option>
          {data.map((item) => (
            <option
              key={item.key}
              value={item.key}
              className="bg-slate-900 text-slate-200 py-2"
            >
              {item.label}
            </option>
          ))}
        </select>
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-transparent rounded-full group-hover:w-3/4 transition-all duration-500" />
    </div>
  );
};

// ── Button Renderer ──────────────────────────────────────

const RenderButton = (item, t) => {
  const baseClasses =
    "relative w-full sm:w-auto px-8 py-3.5 rounded-xl text-sm font-semibold " +
    "tracking-wide transition-all duration-300 ease-out " +
    "flex items-center justify-center gap-2 overflow-hidden group";

  const variantClasses = {
    primary: t.primaryBtn,
    secondary: t.secondaryBtn,
    neutral: t.neutralBtn
  };

  return (
    <Link
      to={item.href}
      key={item.label}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      whileHover={{ y: item.hoverY || -3, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseClasses} ${variantClasses[item.variant] || variantClasses.neutral}`}
    >
      {/* Shimmer effect on hover */}
      <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {item.variant === "primary" && (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-transform duration-300 group-hover:rotate-12"
        >
          <path d="M12 2a10 10 0 1 0 10 10H12V2z" />
          <path d="M12 2a10 10 0 0 1 10 10" />
          <path d="M12 12 2.1 10.5" />
        </svg>
      )}

      {item.variant === "secondary" && (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-transform duration-300 group-hover:translate-x-0.5"
        >
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </svg>
      )}

      {item.variant === "neutral" && (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-transform duration-300 group-hover:translate-x-0.5"
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
      )}

      <span className="relative z-10">{item.label}</span>
    </Link>
  );
};

// ── Main Component ────────────────────────────────────────

export default function HeroSection({ theme = "nightGuidance" }) {
  const { translatedText } = useStaticText();

  const HERO_ACTIONS = [
    {
      label: translatedText.hero.actions.introductionToIslam,
      href: "/article/article-islamic-history-001",
      variant: "secondary",
      hoverY: -4
    },
    {
      label: translatedText.hero.actions.islamQA,
      href: "/global-islam-ai",
      variant: "primary",
      hoverY: -5
    },
    {
      label: translatedText.hero.actions.continueWebsite,
      href: "/home",
      variant: "neutral",
      hoverY: -4
    }
  ];

  const t = THEMES[theme] || THEMES.default;

  const { languages, handleLanguage, selectedLanguage } = useLanguage();

  const [value, handleChange] = useInput("");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  function handleLanguageChange(e) {
    handleChange(e);
    handleLanguage(e.target.value);
  }

  return (
    <div
      className={`relative min-h-screen flex items-center justify-center overflow-hidden ${t.bg}`}
    >
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-500/5 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-slate-500/3 rounded-full blur-3xl" />
      </div>

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "60px 60px"
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-3xl mx-auto px-6 sm:px-8 text-center py-20">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={`text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight ${t.text} leading-[1.15]`}
        >
          {translatedText.hero.title.explore}
          <span className={`${t.titleAccent} font-bold`}>
            {translatedText.hero.title.clarity}
          </span>
          <span className={`block mt-2 ${t.subtitle} font-light`}>
            {translatedText.hero.title.peace}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.8, ease: "easeOut" }}
          className={`mt-8 text-base sm:text-lg leading-relaxed tracking-wide ${t.paragraph} font-light max-w-xl mx-auto`}
        >
          {translatedText.hero.description}
        </motion.p>

        {/* Buttons */}
        <motion.div
          className="mt-12 flex flex-col sm:flex-row gap-3 sm:gap-4 items-center justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          {HERO_ACTIONS.map((item) => RenderButton(item, t))}
        </motion.div>

        {/* Divider */}
        <motion.div
          className="mt-12 mb-8 flex items-center gap-4 justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-slate-600/40" />
          <span className="text-xs uppercase tracking-[0.2em] text-slate-500 font-medium">
            Choose your language
          </span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-slate-600/40" />
        </motion.div>

        {/* Styled Select Input */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          <StyledSelect
            data={languages.map((item) => ({
              key: item.code,
              label: item.name
            }))}
            value={value}
            onChange={handleLanguageChange}
            placeholder={selectedLanguage}
          />
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-950/50 to-transparent pointer-events-none" />
    </div>
  );
}
