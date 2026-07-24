import { useEffect, useState } from "react";
import { BookOpen, CalendarDays, Globe, RefreshCw } from "lucide-react";
import useLanguage from "../../hooks/useLanguage";
import useStaticText from "../../hooks/useStaticText";
import { useTheme } from "../../context/ThemeProvider";

function formatDate(language = "en") {
  try {
    return new Intl.DateTimeFormat(language, {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date());
  } catch {
    return new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }
}

function VerseOfTheDay() {
  const { colors, isDark } = useTheme();
  const { selectedLanguage } = useLanguage();
  const { translatedText } = useStaticText();

  const [verse, setVerse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showMore, setShowMore] = useState(false);

  const RTL_LANGS = new Set(["ar", "ur", "fa", "he", "ps", "ku"]);
  const isRTLLayout = RTL_LANGS.has(selectedLanguage);
  const isArabicText = (text) => /[\u0600-\u06FF]/.test(text);

  const getCacheKey = (lang) =>
    `verse_of_the_day_${lang}_${new Date().toISOString().split("T")[0]}`;

  const fetchVerse = async (forceRefresh = false) => {
    try {
      setLoading(true);
      setError("");
      const cacheKey = getCacheKey(selectedLanguage);

      if (!forceRefresh) {
        const cached = localStorage.getItem(cacheKey);
        if (cached) {
          setVerse(JSON.parse(cached));
          setLoading(false);
          return;
        }
      }

      const response = await fetch(
        `https://api.quran.com/api/v4/verses/random?fields=text_uthmani,chapter_id,hizb_number,juz_number,page_number,verse_key,audio`,
      );
      if (!response.ok) throw new Error("Failed to fetch verse");
      const data = await response.json();
      const verseData = data.verse;

      const chapterResponse = await fetch(
        `https://api.quran.com/api/v4/chapters/${verseData.chapter_id}`,
      );
      const chapterData = await chapterResponse.json();

      let translation = "";
      if (selectedLanguage !== "ar") {
        const [surahNumber, verseNumber] = verseData.verse_key
          .split(":")
          .map(Number);
        const resp = await fetch(
          "https://global-islam5-islam-g-5.hf.space/quran/",
          {
            method: "POST",
            body: JSON.stringify({
              surah_number: surahNumber,
              ayah_number: verseNumber,
              language_code: selectedLanguage,
            }),
            headers: { "content-type": "application/json" },
          },
        );
        const translationData = await resp.json();
        translation = translationData?.data?.["translation-content"] || "";
      }

      const versePayload = {
        ...verseData,
        chapter: chapterData.chapter,
        translation,
      };
      localStorage.setItem(cacheKey, JSON.stringify(versePayload));
      setVerse(versePayload);
    } catch (err) {
      console.error(err);
      setError("Unable to load Verse of the Day");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVerse();
  }, [selectedLanguage]);

  useEffect(() => {
    const cleanupOldCache = () => {
      const prefix = "verse_of_the_day_";
      const today = new Date().toISOString().split("T")[0];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith(prefix)) {
          const keyDate = key.split("_").pop();
          const diffDays =
            (new Date(today) - new Date(keyDate)) / (1000 * 60 * 60 * 24);
          if (diffDays > 7) localStorage.removeItem(key);
        }
      }
    };
    cleanupOldCache();
  }, []);

  // Theme-aware styles
  const cardBg = colors.surface;
  const cardBorder = colors.border;
  const glowColor = isDark ? `${colors.success}15` : `${colors.success}10`;
  const accentBg = isDark ? `${colors.success}20` : `${colors.success}15`;
  const accentText = colors.successText;
  const accentBorder = isDark ? `${colors.success}30` : `${colors.success}25`;
  const mutedText = colors.tertiary;
  const primaryText = colors.primary;
  const secondaryText = colors.secondary;
  const surface2Bg = colors.surface2;
  const errorBg = colors.errorMuted;
  const errorBorder = isDark ? `${colors.error}40` : `${colors.error}30`;
  const errorText = colors.error;

  if (loading) {
    return (
      <div
        className="w-full rounded-3xl p-6 shadow-sm"
        style={{ backgroundColor: cardBg, border: `1px solid ${cardBorder}` }}
      >
        <div className="animate-pulse space-y-4">
          <div
            className="h-5 w-40 rounded"
            style={{ backgroundColor: surface2Bg }}
          />
          <div
            className="h-28 rounded-2xl"
            style={{ backgroundColor: surface2Bg }}
          />
          <div
            className="h-5 w-32 rounded"
            style={{ backgroundColor: surface2Bg }}
          />
        </div>
      </div>
    );
  }

  if (error || !verse) {
    return (
      <div
        className="rounded-3xl p-6"
        style={{
          backgroundColor: errorBg,
          border: `1px solid ${errorBorder}`,
          color: errorText,
        }}
      >
        {error}
      </div>
    );
  }

  const translation = verse.translation || "";
  const surahTitle = isRTLLayout
    ? verse.chapter?.name_arabic
    : verse.chapter?.name_simple;

  return (
    <section
      dir={isRTLLayout ? "rtl" : "ltr"}
      className="font-sub relative w-full overflow-hidden rounded-2xl p-4 sm:p-6 transition-all duration-300 hover:shadow-md"
      style={{
        backgroundColor: cardBg,
        border: `1px solid ${cardBorder}`,
        boxShadow: isDark
          ? "0 1px 3px rgba(0,0,0,0.3)"
          : "0 1px 3px rgba(0,0,0,0.05)",
      }}
    >
      {/* Glow */}
      <div
        className="absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-70 blur-3xl"
        style={{ backgroundColor: glowColor }}
      />

      {/* Header */}
      <div
        dir={isRTLLayout ? "rtl" : "ltr"}
        className="relative z-10 mb-4 lg:mb-5 flex items-start justify-between gap-3 lg:gap-4"
      >
        <div>
          <div
            className="mb-2 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs sm:text-sm font-medium"
            style={{ backgroundColor: accentBg, color: accentText }}
          >
            <BookOpen size={14} />
            {translatedText?.other?.verse}
          </div>
          <div
            className="flex items-center gap-2 text-xs sm:text-sm"
            style={{ color: mutedText }}
          >
            <CalendarDays size={14} />
            {formatDate(selectedLanguage)}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => fetchVerse(true)}
            disabled={loading}
            className="group inline-flex items-center justify-center rounded-xl p-2 transition-all duration-200 active:scale-95 disabled:opacity-50"
            style={{
              backgroundColor: cardBg,
              border: `1px solid ${cardBorder}`,
              color: secondaryText,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = accentBorder;
              e.currentTarget.style.color = accentText;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = cardBorder;
              e.currentTarget.style.color = secondaryText;
            }}
          >
            <RefreshCw
              size={16}
              className={`transition-transform duration-500 ${loading ? "animate-spin" : "group-hover:rotate-180"}`}
            />
          </button>
          <div
            className="inline-flex items-center gap-2 rounded-xl px-3 py-1 text-xs sm:text-sm"
            style={{
              backgroundColor: cardBg,
              border: `1px solid ${cardBorder}`,
              color: secondaryText,
            }}
          >
            <Globe size={14} />
            {selectedLanguage.toUpperCase()}
          </div>
        </div>
      </div>

      {/* Surah title */}
      <div className="relative z-10 mb-4" dir="ltr">
        <h2
          dir={isRTLLayout ? "rtl" : "ltr"}
          className="font-sub line-clamp-2 text-sm sm:text-base lg:text-xl font-semibold"
          style={{ color: primaryText }}
        >
          {surahTitle} | {verse.verse_key}
        </h2>
      </div>

      {/* Arabic verse */}
      <div
        className="relative z-10 mb-6 rounded-2xl p-4 sm:p-6"
        style={{ backgroundColor: surface2Bg }}
      >
        <p
          dir="rtl"
          className="font-sub text-right text-base sm:text-lg lg:text-2xl leading-loose"
          style={{ color: primaryText }}
        >
          {verse.text_uthmani}
        </p>
      </div>

      {/* Translation */}
      {selectedLanguage !== "ar" && (
        <div dir={isRTLLayout ? "rtl" : "ltr"} className="relative z-10 mb-6">
          <h3
            className="mb-2 text-xs sm:text-sm font-semibold uppercase"
            style={{ color: mutedText }}
          >
            {translatedText?.other?.translation}
          </h3>
          <p
            className="text-sm sm:text-sm lg:text-lg leading-6 lg:leading-7"
            style={{ color: secondaryText }}
          >
            {translation}
          </p>
        </div>
      )}

      {/* Metadata */}
      <div className="relative z-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div
          className="rounded-2xl p-4"
          style={{
            backgroundColor: surface2Bg,
            border: `1px solid ${cardBorder}`,
          }}
        >
          <p className="text-xs sm:text-sm mb-1" style={{ color: mutedText }}>
            {translatedText?.other?.chapter}
          </p>
          <p
            className="text-sm sm:text-base lg:text-lg font-semibold"
            style={{ color: primaryText }}
          >
            {surahTitle}
          </p>
        </div>
        <div
          className="rounded-2xl p-4"
          style={{
            backgroundColor: surface2Bg,
            border: `1px solid ${cardBorder}`,
          }}
        >
          <p className="text-xs sm:text-sm mb-1" style={{ color: mutedText }}>
            {translatedText?.other?.part}
          </p>
          <p
            className="text-sm sm:text-base lg:text-lg font-semibold"
            style={{ color: primaryText }}
          >
            {verse.juz_number}
          </p>
        </div>
        <div
          className="rounded-2xl p-4"
          style={{
            backgroundColor: surface2Bg,
            border: `1px solid ${cardBorder}`,
          }}
        >
          <p className="text-xs sm:text-sm mb-1" style={{ color: mutedText }}>
            {translatedText?.other?.page}
          </p>
          <p
            className="text-sm sm:text-base lg:text-lg font-semibold"
            style={{ color: primaryText }}
          >
            {verse.page_number}
          </p>
        </div>
      </div>
    </section>
  );
}

export default VerseOfTheDay;
