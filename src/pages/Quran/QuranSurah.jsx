import { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, Loader2 } from "lucide-react";
import Retry from "../../components/common/Retry";
import Surah from "../../components/Quran/Surah";
import Verse from "../../components/Quran/Verse";
import useLanguage from "../../hooks/useLanguage";
import { fetchSurahByNumber, fetchSupportedLanguages } from "../../service/quran";
import AudioPlayer from "./Audio";
import quranThumbnail from "../../assets/thumbnails/quran.jpeg";
import AudioWrapper from "./AudioWrapper";
import { useTheme } from "../../context/ThemeProvider"; // adjust path as needed

function QuranSurah() {
  const { id } = useParams();

  const { selectedLanguage } = useLanguage();
  const { mode, colors, isDark } = useTheme();
  const [surahInArabic, setArabic] = useState(null);
  const [translation, setTranslation] = useState(null);
  const [missing, setMissing] = useState(false);
  const [networkError, setNetworkError] = useState(false);
  const [attempt, retry] = useState(0);
  const [rec, setRec] = useState([]);
  const [value, setValue] = useState();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [verse, setVerse] = useState(null);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);
  const reciter = rec.find(item => item.id === value) || rec[0];
  const audioPath = verse && reciter
    ? `https://alfurqan.online/api/v1/audio/${reciter.id}/surah/${id}/ayah/${verse}`
    : undefined;
  const surahData = translation || surahInArabic;

  useEffect(() => {
    window.scroll(0, 0);
    setVerse(null);
    setPlaying(false);
    setArabic(null);
    setNetworkError(false);
    const controller = new AbortController();
    const { signal } = controller;
    fetchSurahByNumber(id, null, signal).then(({ data }) => {
      if (!signal.aborted) setArabic(data);
    }).catch(() => {
      if (!signal.aborted) setNetworkError(true);
    });
    return () => controller.abort();
  }, [id, attempt]);

  useEffect(() => {
    setTranslation(null);
    setMissing(false);
    if (selectedLanguage === "ar") return;
    const controller = new AbortController();
    const { signal } = controller;
    async function load() {
      const { data } = await fetchSupportedLanguages(selectedLanguage, signal);
      const texts = data.filter(item => item.format === "text" && item.type === "translation" && item.language === selectedLanguage);
      const edition = texts.find(item => item.identifier === "en.sahih") || texts[0];
      if (!edition?.identifier) throw new Error();
      const result = await fetchSurahByNumber(id, edition.identifier, signal);
      if (!signal.aborted) setTranslation(result.data);
    }
    load().catch(() => {
      if (!signal.aborted) setMissing(true);
    });
    return () => controller.abort();
  }, [id, selectedLanguage, attempt]);

  // ─── Fetch Reciters ───
  useEffect(() => {
    let cancelled = false;
    async function fetchReciters() {
      try {
        setLoading(true);
        const resp = await fetch("https://alfurqan.online/api/v1/reciters", { signal: AbortSignal.timeout(12000) });
        if (!resp.ok) throw new Error("Failed to fetch reciters");
        const result = await resp.json();
        if (!Array.isArray(result?.reciters) || !result.reciters.length) throw new Error("No reciters available");
        if (!cancelled) setRec(result.reciters);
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
    setVerse(null);
    setPlaying(false);
    setValue(record.id);
    setError("");
  };

  const handleAudioClick = number => {
    if (!reciter) return;
    setError("");
    if (number !== verse) {
      setPlaying(false);
      setVerse(number);
      return;
    }
    const audio = audioRef.current;
    if (audio?.paused) audio.play().catch(() => setError("Playback unavailable."));
    else audio?.pause();
  };

  if (networkError) return <Retry onClick={() => retry(n => n + 1)} />;
  if (!surahInArabic || surahInArabic.number !== Number(id)) {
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

  return (
    <div
      className="min-h-screen transition-colors duration-700"
      style={{ backgroundColor: colors.background }}
    >
      {missing && <p role="status" className="text-center p-3">Translation unavailable. Showing Arabic. <button onClick={() => retry(n => n + 1)}>Try again</button></p>}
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
              isPlaying={playing && verse === item.numberInSurah}
              handleAudioClick={handleAudioClick}
              isArabic={!translation}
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
          {error && <p role="alert">{error}</p>}
          <AudioWrapper
            onChange={handleChange}
            value={reciter?.id}
            reciters={rec}
            theme={mode}
          >
            <AudioPlayer
              id={id}
              title={surahData?.englishName}
              audioSrc={audioPath}
              reciter={reciter?.name}
              audioRef={audioRef}
              isPlaying={playing}
              setPlaying={setPlaying}
              setError={setError}
              toggleAudio={() => handleAudioClick(verse || 1)}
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
