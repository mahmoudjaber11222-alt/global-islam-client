import { useState } from "react";
import { motion } from "framer-motion";
import { Volume2, Languages, Copy, Check } from "lucide-react";
import useLanguage from "../../hooks/useLanguage";
import TranslationBox from "./TranslationBox";
import useStaticText from "../../hooks/useStaticText";
import { useTheme } from "../../context/ThemeProvider";
function Verse({
  verse,
  selectedReciter,
  isArabic = false,
  surah_ar,
  surahNumber,
  handleAudioClick,
  index = 0
}) {
  const { selectedLanguage } = useLanguage();
  const { colors, isDark } = useTheme();
  const { translatedText } = useStaticText();
  const [showTranslation, setShowTranslation] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [copied, setCopied] = useState(false);

  const verseNumber = verse?.numberInSurah;
  const verseText = verse?.text;
  const arabicVerse = surah_ar?.ayahs?.find(
    (item) => item.number === verse?.number
  );

  function onPlay() {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    setIsPlaying(true);
    handleAudioClick(verseNumber, surahNumber, selectedReciter).catch(() =>
      setIsPlaying(false)
    );
  }

  function onCopy() {
    const text = `${arabicVerse?.text || verseText} [${surahNumber}:${verseNumber}]`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  // ─── Dynamic colors ───
  const cardBg = colors.surface;
  const textColor = colors.primary;
  const mutedColor = colors.tertiary;
  const accentColor = colors.accent;
  const borderColor = colors.border;

  const numberBg = isDark ? colors.surface5 : colors.surface2;
  const numberText = isDark ? colors.successText : colors.secondary;

  const actionBtnBase = {
    backgroundColor: cardBg,
    borderColor: borderColor,
    color: mutedColor
  };

  const actionActiveStyle = {
    backgroundColor: accentColor,
    borderColor: accentColor,
    color: isDark ? colors.background : "#ffffff"
  };

  const playingGlow = isDark
    ? "shadow-[0_0_0_4px_rgba(212,168,83,0.2)]"
    : "shadow-[0_0_0_4px_rgba(184,134,11,0.15)]";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: index * 0.04,
        ease: [0.22, 1, 0.36, 1]
      }}
      className={`
        group relative rounded-2xl border p-6 transition-all duration-300
        hover:shadow-[0_8px_30px_rgba(0,0,0,${isDark ? "0.3" : "0.08"})]
      `}
      style={{
        backgroundColor: cardBg,
        borderColor: borderColor
      }}
    >
      {/* Action Buttons */}
      {/* Action Buttons */}
      <div className="absolute top-1 right-5 flex items-center gap-1.5 opacity-100 translate-y-0 transition-all duration-250 md:opacity-0 md:translate-y-[-4px] md:group-hover:opacity-100 md:group-hover:translate-y-0">
        <button
          onClick={onCopy}
          className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-all duration-150 hover:opacity-80`}
          style={
            copied
              ? {
                  backgroundColor: isDark ? colors.surface5 : "#f0fdf4",
                  borderColor: isDark ? colors.successText : "#86efac",
                  color: isDark ? colors.successText : "#16a34a"
                }
              : actionBtnBase
          }
          title="Copy"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
        </button>
        <button
          onClick={() => setShowTranslation(!showTranslation)}
          className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-all duration-150 hover:opacity-80`}
          style={showTranslation ? actionActiveStyle : actionBtnBase}
          title={translatedText?.other?.translation}
        >
          <Languages size={14} />
        </button>
        <button
          onClick={onPlay}
          className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-all duration-150 hover:opacity-80 ${isPlaying ? playingGlow : ""}`}
          style={isPlaying ? actionActiveStyle : actionBtnBase}
          title="Play Audio"
        >
          <Volume2 size={14} />
        </button>
      </div>

      {/* Arabic Text */}
      <div className="pr-12 pt-1">
        <p
          className="font-['Noto_Naskh_Arabic',serif] text-[26px] leading-[2.4] text-right"
          style={{ color: textColor }}
          dir="rtl"
        >
          {arabicVerse?.text}
          <span
            className="inline-flex items-center justify-center w-8 h-8 rounded-full border-2 text-xs font-bold mr-2 ml-1 align-middle"
            style={{
              borderColor: accentColor,
              color: accentColor
            }}
          >
            {verseNumber}
          </span>
        </p>
      </div>

      {/* Translation Text (inline for non-Arabic) */}
      {!isArabic && verseText && (
        <p
          className="mt-4 text-sm leading-relaxed border-t pt-4"
          style={{
            color: mutedColor,
            borderColor: borderColor
          }}
        >
          {verseText}
        </p>
      )}

      {/* Expandable Translation Box */}
      {showTranslation && selectedLanguage !== "ar" && (
        <TranslationBox
          surahNumber={surahNumber}
          verseNumber={verseNumber}
          selectedLanguage={selectedLanguage}
        />
      )}
    </motion.div>
  );
}

export default Verse;
