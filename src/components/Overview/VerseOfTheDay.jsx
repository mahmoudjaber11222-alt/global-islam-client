import { useEffect, useState } from "react";
import { BookOpen, CalendarDays, Globe, RefreshCw } from "lucide-react";
import useLanguage from "../../hooks/useLanguage";
import useStaticText from "../../hooks/useStaticText";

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
  const { selectedLanguage } = useLanguage();
  const { translatedText } = useStaticText();

  const [verse, setVerse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showMore, setShowMore] = useState(false);

  // ✅ Better RTL support
  const RTL_LANGS = new Set(["ar", "ur", "fa", "he", "ps", "ku"]);
  const isRTLLayout = RTL_LANGS.has(selectedLanguage);

  const isArabicText = (text) => /[\u0600-\u06FF]/.test(text);

  // Generate a cache key based on language and current date (new verse each day)
  const getCacheKey = (lang) =>
    `verse_of_the_day_${lang}_${new Date().toISOString().split("T")[0]}`;

  const fetchVerse = async (forceRefresh = false) => {
    try {
      setLoading(true);
      setError("");

      const cacheKey = getCacheKey(selectedLanguage);

      // Check cache first (unless force refresh)
      if (!forceRefresh) {
        const cached = localStorage.getItem(cacheKey);
        if (cached) {
          const parsed = JSON.parse(cached);
          setVerse(parsed);
          setLoading(false);
          return;
        }
      }

      // RANDOM VERSE
      const response = await fetch(
        `https://api.quran.com/api/v4/verses/random?fields=text_uthmani,chapter_id,hizb_number,juz_number,page_number,verse_key,audio`,
      );

      if (!response.ok) throw new Error("Failed to fetch verse");

      const data = await response.json();
      const verseData = data.verse;

      // CHAPTER INFO
      const chapterResponse = await fetch(
        `https://api.quran.com/api/v4/chapters/${verseData.chapter_id}`,
      );

      const chapterData = await chapterResponse.json();

      // GET TRANSLATION FROM YOUR API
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
            headers: {
              "content-type": "application/json",
            },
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

      // Save to cache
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

  // Cleanup old cache entries (keep only last 7 days)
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
          if (diffDays > 7) {
            localStorage.removeItem(key);
          }
        }
      }
    };
    cleanupOldCache();
  }, []);

  if (loading) {
    return (
      <div className="w-full rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
        <div className="animate-pulse space-y-4">
          <div className="h-5 w-40 rounded bg-neutral-200" />
          <div className="h-28 rounded-2xl bg-neutral-100" />
          <div className="h-5 w-32 rounded bg-neutral-200" />
        </div>
      </div>
    );
  }

  if (error || !verse) {
    return (
      <div className="rounded-3xl border border-red-200 bg-red-50 p-6 text-red-700">
        {error}
      </div>
    );
  }

  const translation = verse.translation || "";

  // ✅ Correct Surah title based on language
  const surahTitle = isRTLLayout
    ? verse.chapter?.name_arabic
    : verse.chapter?.name_simple;

  return (
    <section
      dir={isRTLLayout ? "rtl" : "ltr"}
      className="font-sub relative w-full overflow-hidden rounded-2xl border border-neutral-200 bg-white p-4 sm:p-6 shadow-sm transition-all duration-300 hover:shadow-md"
    >
      {/* Glow */}
      <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-emerald-100 opacity-70 blur-3xl" />

      {/* Header */}
      <div
        dir={isRTLLayout ? "rtl" : "ltr"}
        className="relative z-10 mb-4 lg:mb-5 flex items-start justify-between gap-3 lg:gap-4"
      >
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1 text-xs sm:text-sm font-medium text-emerald-700">
            <BookOpen size={14} />
            {translatedText?.other?.verse}
          </div>

          <div className="flex items-center gap-2 text-xs sm:text-sm text-neutral-500">
            <CalendarDays size={14} />
            {formatDate(selectedLanguage)}
          </div>
        </div>

        {/* RIGHT ACTIONS */}
        <div className="flex items-center gap-2">
          {/* Refresh Button */}
          <button
            onClick={() => fetchVerse(true)}
            disabled={loading}
            className="group inline-flex items-center justify-center rounded-xl border border-neutral-200 bg-white p-2 text-neutral-700 transition-all duration-200 hover:border-emerald-300 hover:text-emerald-700 active:scale-95 disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={`transition-transform duration-500 ${
                loading ? "animate-spin" : "group-hover:rotate-180"
              }`}
            />
          </button>

          {/* Language */}
          <div className="inline-flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3 py-1 text-xs sm:text-sm text-neutral-700">
            <Globe size={14} />
            {selectedLanguage.toUpperCase()}
          </div>
        </div>
      </div>

      {/* Surah title */}
      <div className="relative z-10 mb-4" dir="ltr">
        <h2
          dir={isRTLLayout ? "rtl" : "ltr"}
          className="font-sub line-clamp-2 text-sm sm:text-base lg:text-xl font-semibold text-neutral-900"
        >
          {surahTitle} | {verse.verse_key}
        </h2>
      </div>

      {/* Arabic verse */}
      <div className="relative z-10 mb-6 rounded-2xl bg-neutral-50 p-4 sm:p-6">
        <p
          dir="rtl"
          className="font-sub text-right text-base sm:text-lg lg:text-2xl leading-loose text-neutral-800"
        >
          {verse.text_uthmani}
        </p>
      </div>

      {/* Translation */}
      {selectedLanguage !== "ar" && (
        <div dir={isRTLLayout ? "rtl" : "ltr"} className="relative z-10 mb-6">
          <h3 className="mb-2 text-xs sm:text-sm font-semibold uppercase text-neutral-500">
            {translatedText?.other?.translation}
          </h3>

          <p className="text-sm sm:text-sm lg:text-lg leading-6 lg:leading-7 text-neutral-700">
            {translation}
          </p>
        </div>
      )}

      {/* Metadata */}
      <div className="relative z-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-2xl border border-neutral-100 bg-neutral-50 p-4">
          <p className="text-xs sm:text-sm text-neutral-500 mb-1">
            {translatedText?.other?.chapter}
          </p>
          <p className="text-sm sm:text-base lg:text-lg font-semibold text-neutral-900">
            {surahTitle}
          </p>
        </div>

        <div className="rounded-2xl border border-neutral-100 bg-neutral-50 p-4">
          <p className="text-xs sm:text-sm text-neutral-500 mb-1">
            {translatedText?.other?.part}
          </p>
          <p className="text-sm sm:text-base lg:text-lg font-semibold text-neutral-900">
            {verse.juz_number}
          </p>
        </div>

        <div className="rounded-2xl border border-neutral-100 bg-neutral-50 p-4">
          <p className="text-xs sm:text-sm text-neutral-500 mb-1">
            {translatedText?.other?.page}
          </p>
          <p className="text-sm sm:text-base lg:text-lg font-semibold text-neutral-900">
            {verse.page_number}
          </p>
        </div>
      </div>
    </section>
  );
}

export default VerseOfTheDay;
