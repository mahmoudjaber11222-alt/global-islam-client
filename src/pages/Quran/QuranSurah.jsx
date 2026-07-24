import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, Loader2 } from "lucide-react";
import Surah from "../../components/Quran/Surah";
import Verse from "../../components/Quran/Verse";
import useLanguage from "../../hooks/useLanguage";
import useQuranContext from "../../hooks/useQuranContext";
import useQuran from "../../hooks/useQuran";
import { fetchSurahByNumber } from "../../service/quran";
import Loader from "../../components/common/Loader";
import Toast from "../../components/common/Toast";
import AudioPlayer from "./Audio";
import quranThumbnail from "../../assets/thumbnails/quran.jpeg";
import AudioWrapper from "./AudioWrapper";
import { useTheme } from "../../context/ThemeProvider"; // adjust path as needed

function QuranSurah() {
  const { id } = useParams();

  const { availableEditions, allSurahList } = useQuranContext();
  const [getSurah, surahLoading] = useQuran(fetchSurahByNumber);
  const { selectedLanguage } = useLanguage();
  const { mode, colors, toggle, isDark } = useTheme();

  const [surahData, setSurahData] = useState(null);
  const [audioPath, setAudioPath] = useState(null);
  const [networkError, setNetworkError] = useState(false);
  const [rec, setRec] = useState();
  const [value, setValue] = useState();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const surahInArabic = allSurahList.find((item) => item.number == id);

  // ─── Fetch Surah Data ───
  useEffect(() => {
    let cancelled = false;
    async function fetchData() {
      try {
        const data = await getSurah(
          id,
          selectedLanguage === "ar" ? "" : availableEditions[0]?.identifier
        );
        if (!cancelled) setSurahData(data);
      } catch {
        if (!cancelled) setNetworkError(true);
      }
    }
    fetchData();
    return () => {
      cancelled = true;
    };
  }, [id, selectedLanguage, availableEditions]);

  // ─── Fetch Reciters ───
  useEffect(() => {
    let cancelled = false;
    async function fetchReciters() {
      try {
        setLoading(true);
        const resp = await fetch("https://alfurqan.online/api/v1/reciters");
        if (!resp.ok) throw new Error("Failed to fetch reciters");
        const result = await resp.json();
        if (!cancelled) setRec(result?.reciters);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    fetchReciters();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleChange = (record) => {
    console.log(record.id);
    setValue(record?.id || record?.value);
  };

  const handleAudioClick = async (
    currentVerse,
    surahNumber,
    selectedReciter
  ) => {
    try {
      setLoading(true);
      const uri = `https://alfurqan.online/api/v1/audio/${selectedReciter}/surah/${surahNumber}/ayah/${currentVerse}`;
      setAudioPath(uri);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    window.scroll(0, 0);
  }, []);

  // ─── Loading State ───
  if (surahLoading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center transition-colors duration-700"
        style={{ backgroundColor: colors.background }}
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        >
          <Loader2 size={32} style={{ color: colors.quaternary }} />
        </motion.div>
      </div>
    );
  }

  // ─── Network Error State ───
  if (networkError) {
    return (
      <div
        className="min-h-screen flex items-center justify-center px-6 transition-colors duration-700"
        style={{ backgroundColor: colors.background }}
      >
        <div
          className="rounded-3xl border p-8 max-w-md text-center"
          style={{
            backgroundColor: colors.surface,
            borderColor: colors.border
          }}
        >
          <h3
            className="text-lg font-semibold mb-2"
            style={{ color: colors.primary }}
          >
            Network Error
          </h3>
          <p className="text-sm" style={{ color: colors.tertiary }}>
            Please check your connection and try again.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen transition-colors duration-700"
      style={{ backgroundColor: colors.background }}
    >
      {/* Theme Toggle (top-right floating) */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={toggle}
        className="fixed top-6 right-6 z-50 p-3 rounded-2xl border backdrop-blur-md shadow-lg hover:shadow-xl transition-all"
        style={{
          backgroundColor: colors.surface,
          borderColor: colors.border,
          color: colors.primary
        }}
      >
        {isDark ? "☀️" : "🌙"}
      </motion.button>

      <Surah
        number={surahData?.number}
        numberOfAyahs={surahData?.numberOfAyahs}
        englishName={surahData?.englishName}
        englishNameTranslation={surahData?.englishNameTranslation}
        revelationType={surahData?.revelationType}
        name={surahData?.name}
        theme={mode}
      >
        <AnimatePresence>
          {surahData?.ayahs?.map((item, idx) => (
            <Verse
              key={item.number}
              verse={item}
              selectedReciter={value || rec?.[0]?.id}
              handleAudioClick={handleAudioClick}
              isArabic={selectedLanguage === "ar"}
              surah_ar={surahInArabic}
              surahNumber={surahData?.number}
              theme={mode}
              index={idx}
            />
          ))}
        </AnimatePresence>
      </Surah>

      {/* Audio Player Bar */}
      <div
        className="fixed bottom-0 left-0 right-0 z-50 border-t backdrop-blur-xl shadow-[0_-8px_30px_rgba(0,0,0,0.08)]"
        style={{
          backgroundColor: isDark ? colors.surface : colors.surface,
          borderColor: colors.border
        }}
      >
        <div className="max-w-3xl mx-auto px-6 py-4">
          <AudioWrapper
            onChange={handleChange}
            value={value || rec?.[0]?.id}
            reciters={rec}
            theme={mode}
          >
            <AudioPlayer
              id={id}
              title={surahData?.englishName}
              audioSrc={audioPath}
              reciter={value || rec?.[0]?.id}
              thumbnail={quranThumbnail}
              loading={loading}
              theme={mode}
            />
          </AudioWrapper>
        </div>
      </div>

      {/* Scroll to Top */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-24 right-6 z-40 p-3 rounded-2xl shadow-xl"
        style={{
          backgroundColor: colors.accent,
          color: colors.background
        }}
      >
        <ArrowUp size={20} />
      </motion.button>
    </div>
  );
}

export default QuranSurah;
