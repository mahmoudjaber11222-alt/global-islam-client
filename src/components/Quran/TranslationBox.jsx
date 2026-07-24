import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, Loader2 } from "lucide-react";
import useStaticText from "../../hooks/useStaticText";
import { useTheme } from "../../context/ThemeProvider";
function TranslationBox({ surahNumber, verseNumber, selectedLanguage }) {
  const [translation, setTranslation] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { colors, isDark } = useTheme();
  const { translatedText } = useStaticText();

  useEffect(() => {
    let cancelled = false;

    async function fetchTranslation() {
      setLoading(true);
      setError(null);
      try {
        const resp = await fetch(
          "https://global-islam5-islam-g-5.hf.space/quran/",
          {
            method: "POST",
            body: JSON.stringify({
              surah_number: surahNumber,
              ayah_number: verseNumber,
              language_code: selectedLanguage
            }),
            headers: { "content-type": "application/json" }
          }
        );

        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const result = await resp.json();
        if (!cancelled)
          setTranslation(result?.data?.["translation-content"] || "");
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchTranslation();
    return () => {
      cancelled = true;
    };
  }, [surahNumber, verseNumber, selectedLanguage]);

  // Dynamic gradient backgrounds
  const boxGradient = isDark
    ? "linear-gradient(to bottom right, #1a2e18, #1e231f)"
    : "linear-gradient(to bottom right, #e8f0e4, #f0f5ed)";

  const lineGradient = isDark
    ? "linear-gradient(to bottom, #7fb069, #5a8f4f)"
    : "linear-gradient(to bottom, #4a6741, #5a8f4f)";

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="mt-5 rounded-2xl border overflow-hidden relative"
      style={{
        background: boxGradient,
        borderColor: colors.border
      }}
    >
      {/* Left accent line */}
      <div
        className="absolute left-0 top-0 bottom-0 w-[3px]"
        style={{ background: lineGradient }}
      />

      <div className="px-6 py-5">
        {/* Label */}
        <div
          className="flex items-center gap-2 mb-3"
          style={{ color: colors.accent }}
        >
          <Globe size={13} strokeWidth={2.5} />
          <span className="text-[10px] font-bold uppercase tracking-[2px]">
            {translatedText?.other?.translation}
          </span>
          <span
            className="text-[10px] ml-auto"
            style={{ color: colors.tertiary }}
          >
            {selectedLanguage.toUpperCase()}
          </span>
        </div>

        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-3 py-2"
            >
              <Loader2
                size={16}
                className="animate-spin"
                style={{ color: colors.accent }}
              />
              <span className="text-sm" style={{ color: colors.tertiary }}>
                Fetching translation...
              </span>
            </motion.div>
          ) : error ? (
            <motion.p
              key="error"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-sm"
              style={{ color: colors.tertiary }}
            >
              Unable to load translation
            </motion.p>
          ) : (
            <motion.p
              key="text"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-[15px] leading-[1.8]"
              style={{ color: colors.primary }}
            >
              {translation}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default TranslationBox;
