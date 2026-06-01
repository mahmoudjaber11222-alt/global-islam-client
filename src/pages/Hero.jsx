import { motion } from "framer-motion";
import RenderButton from "../components/Hero/RendererButton";
import useInput from "../hooks/useInput";
import useLanguage from "../hooks/useLanguage";
import Navbar from "../components/Navbar";
import SelectInput from "../components/common/Input/SelectInput";
import useStaticText from "../hooks/useStaticText";
import { useEffect } from "react";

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
    fillNeutral: "bg-white/10",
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
    fillNeutral: "bg-white/10",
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
    fillNeutral: "bg-slate-200/50",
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
    fillNeutral: "bg-white/10",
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
    fillNeutral: "bg-white/10",
  },
};

export default function HeroSection({ theme = "nightGuidance" }) {
  const { translatedText } = useStaticText();

  const HERO_ACTIONS = [
    {
      label: translatedText.hero.actions.introductionToIslam,
      href: "/article/article-islamic-history-001",
      variant: "secondary",
      hoverY: -4,
    },
    {
      label: translatedText.hero.actions.islamQA,
      href: "/global-islam-ai",
      variant: "primary",
      hoverY: -5,
    },
    {
      label: translatedText.hero.actions.continueWebsite,
      href: "/home",
      variant: "neutral",
      hoverY: -4,
    },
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

  /*
      <div className="w-full h-fit">
        <Navbar
          navItems={{}}
          languageSelector={
            <SelectInput
              data={languages.map((item) => {
                return { key: item.code, label: item.name };
              })}
              value={value}
              theme="subtle"
              onChange={handleLanguageChange}
              placeholder={selectedLanguage}
            />
          }
        />
      </div>
      */
  return (
    <>
      <div
        className={`relative min-h-screen flex items-center justify-center overflow-hidden ${t?.bg}`}
      >
        {/* Floating calm circles */}
        <div className="absolute w-[700px] h-[700px] rounded-full bg-white/5 blur-3xl animate-floatPeace1" />
        <div className="absolute w-[500px] h-[500px] rounded-full bg-white/5 blur-3xl animate-floatPeace2" />
        <div className="absolute w-[400px] h-[400px] rounded-full bg-white/5 blur-3xl animate-floatPeace3" />

        {/* Glow blobs */}
        <div
          className={`absolute w-[600px] h-[600px] ${t.blobA} blur-[150px] rounded-full top-[-180px] left-[-200px] animate-floatSlow`}
        />

        <div
          className={`absolute w-[600px] h-[600px] ${t.blobB} blur-[160px] rounded-full bottom-[-220px] right-[-220px] animate-floatSlow2`}
        />

        {/* Content */}
        <div className="relative z-10 w-full max-w-3xl mx-auto px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className={`text-5xl md:text-6xl font-semibold tracking-tight ${t.text} leading-[1.1]`}
          >
            {translatedText.hero.title.explore}
            <span className={`${t.titleAccent} font-semibold`}>
              {" "}
              {translatedText.hero.title.clarity}
            </span>
            <span className={t.subtitle}>
              {" "}
              {translatedText.hero.title.peace}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className={`mt-6 text-lg leading-relaxed tracking-wide ${t.paragraph} font-light max-w-xl mx-auto`}
          >
            {translatedText.hero.description}
          </motion.p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col gap-4 items-center">
            {HERO_ACTIONS.map((item) => RenderButton(item, t))}
          </div>
        </div>
      </div>
    </>
  );
}
