import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import {
  Search,
  BookOpen,
  Moon,
  Sun,
  ChevronRight,
  Sparkles,
  Filter,
  X,
  ArrowUpRight,
  Bookmark
} from "lucide-react";
import useQuranContext from "../../hooks/useQuranContext";
import useQuran from "../../hooks/useQuran";
import useLanguage from "../../hooks/useLanguage";
import useQuranSupportedLanguages from "../../hooks/useQuranSupportedLanguages";
import useStaticText from "../../hooks/useStaticText";
import { formatArabicText } from "../../utils/formater";
import Loader from "../../components/common/Loader";
import {
  getFallbackLanguage,
  isLanguageSupported
} from "../../utils/validator";
import { useTheme } from "../../context/ThemeProvider";
import quranMeta from "../../assets/mock data/surahsMeta.json";
import { IoMdArrowRoundBack } from "react-icons/io";
/* ─── Animated Number Counter ─── */

/* ─── Surah Card ─── */
/* ─── Surah Card ─── */
function SurahCard({ surah, index, isArabic, onClick, colors, isDark }) {
  const isMeccan = surah.revelation === "Meccan";
  console.log(surah);
  const { translatedText } = useStaticText();
  useEffect(() => {
    window.scroll(0, 0);
  }, []);
  const cardStyle = {
    backgroundColor: colors.surface,
    border: isDark ? `${colors.border}40` : `${colors.border}60`,
    boxShadow: isDark
      ? `0 1px 3px ${colors.surface}20`
      : `0 1px 3px ${colors.quaternary}08`
  };

  const numberBgStyle = {
    backgroundColor: colors.surface2,
    color: colors.secondary
  };

  const meccanBadgeStyle = {
    backgroundColor: colors.surface3,
    color: colors.accent
  };

  const medinanBadgeStyle = {
    backgroundColor: colors.surface5,
    color: colors.successText
  };

  const progressColor = isDark ? `${colors.accent}30` : `${colors.accent}20`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: index * 0.03,
        ease: [0.22, 1, 0.36, 1]
      }}
      whileHover={{ scale: 1.01, y: -2 }}
      whileTap={{ scale: 0.99 }}
      onClick={() => onClick(surah)}
      className="group relative cursor-pointer rounded-2xl p-5 transition-all duration-300"
      style={cardStyle}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = isDark
          ? `0 8px 30px ${colors.surface}30`
          : `0 8px 30px ${colors.quaternary}10`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = isDark
          ? `0 1px 3px ${colors.surface}20`
          : `0 1px 3px ${colors.quaternary}08`;
      }}
    >
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `linear-gradient(135deg, ${colors.accent}05, transparent)`
        }}
      />
      <div
        dir={isArabic ? "rtl" : "ltr"}
        className="relative flex items-center gap-5"
      >
        <div className="relative flex-shrink-0">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
            style={numberBgStyle}
          >
            <span className="text-lg font-bold">{surah.number}</span>
          </div>
          <div
            className="absolute -top-1 -right-1 w-3 h-3 rounded-full"
            style={{
              backgroundColor: isMeccan ? colors.accent : colors.successText,
              opacity: 0.8
            }}
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-1.5">
            <h3
              className="text-base font-semibold tracking-tight"
              style={{ color: colors.primary }}
            >
              {surah.name}
            </h3>
            <span
              className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider"
              style={isMeccan ? meccanBadgeStyle : medinanBadgeStyle}
            >
              {isMeccan ? "Meccan" : "Medinan"}
            </span>
          </div>
          {/* English name added here */}
          {surah.englishName && (
            <p
              className="text-sm font-medium mb-1"
              style={{ color: colors.secondary }}
            >
              {surah.englishName}
            </p>
          )}
          <p
            className="text-sm flex items-center gap-2"
            style={{ color: colors.tertiary }}
          >
            <BookOpen size={13} strokeWidth={2.5} />
            {quranMeta[surah.number - 1].numberOfVerses}
            {translatedText.other.verse}
            <span
              className="w-1 h-1 rounded-full"
              style={{ backgroundColor: colors.border }}
            />
            {translatedText.other.page}
            {quranMeta[surah.number - 1].pageInQuran}
          </p>
        </div>
        <div className="flex-shrink-0 text-right hidden sm:block">
          <p
            className="font-['Noto_Naskh_Arabic',serif] text-2xl leading-none opacity-80 group-hover:opacity-100 transition-opacity"
            style={{ color: colors.primary }}
            dir="rtl"
          >
            {surah.arabicName}
          </p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <ChevronRight
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-1"
            style={{ color: colors.quaternary }}
          />
        </div>
      </div>
      <div className="mt-4 h-0.5 w-full rounded-full overflow-hidden bg-transparent">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: progressColor }}
          initial={{ width: "0%" }}
          whileInView={{ width: `${(surah.number / 114) * 100}%` }}
          transition={{ duration: 1, delay: 0.2 }}
        />
      </div>
    </motion.div>
  );
}

function AnimatedNumber({ value, className, colors }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    const duration = 800;
    const start = performance.now();
    const from = display;
    const animate = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(from + (value - from) * eased));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [value]);
  return (
    <span className={className} style={{ color: colors.secondary }}>
      {display}
    </span>
  );
}
/* ─── Stats Pill ─── */
function StatPill({ icon: Icon, label, value, delay, colors, isDark }) {
  const pillStyle = useMemo(
    () => ({
      backgroundColor: colors.surface,
      border: isDark ? `${colors.border}40` : `${colors.border}60`,
      boxShadow: isDark
        ? `0 1px 3px ${colors.surface}20`
        : `0 1px 3px ${colors.quaternary}08`
    }),
    [colors.surface, colors.border, colors.quaternary, isDark]
  );

  const iconBgStyle = useMemo(
    () => ({
      backgroundColor: isDark ? `${colors.accent}15` : `${colors.accent}10`
    }),
    [colors.accent, isDark]
  );

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5 }}
      className="flex items-center gap-3 px-5 py-3 rounded-full"
      style={pillStyle}
    >
      <div className="p-2 rounded-full" style={iconBgStyle}>
        <Icon size={16} style={{ color: colors.accent }} strokeWidth={2.5} />
      </div>
      <div>
        <p
          className="text-xs font-medium uppercase tracking-wider"
          style={{ color: colors.tertiary }}
        >
          {label}
        </p>
        <AnimatedNumber
          colors={colors}
          value={value}
          className="text-lg font-bold tabular-nums"
          style={{ color: colors.primary }}
        />
      </div>
    </motion.div>
  );
}

/* ─── Main Component ─── */
export default function QuranHome() {
  const navigate = useNavigate();
  const { colors, isDark } = useTheme();
  const { translatedText } = useStaticText();
  const {
    allSurahList,
    handleSetAllSurahs,
    handleSupportedLanguages,
    handleSupportedEditions,
    handleSurahClick
  } = useQuranContext();

  const { selectedLanguage } = useLanguage();
  const [run, loading] = useQuran();
  const [getSupportedLanguages] = useQuranSupportedLanguages();
  const isArabic = selectedLanguage === "ar";

  const [searchQuery, setSearchQuery] = useState("");
  const [filterRevelation, setFilterRevelation] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const searchRef = useRef(null);
  const runRef = useRef(run);
  const getSupportedLanguagesRef = useRef(getSupportedLanguages);
  const handleSupportedEditionsRef = useRef(handleSupportedEditions);
  const handleSupportedLanguagesRef = useRef(handleSupportedLanguages);
  const handleSetAllSurahsRef = useRef(handleSetAllSurahs);

  // Fetch data
  useEffect(() => {
    async function fetchData() {
      const data = await runRef.current();
      const supportedLang = await getSupportedLanguagesRef.current();
      const supportedEdi = await getSupportedLanguagesRef.current(
        isLanguageSupported(selectedLanguage, supportedLang)
          ? selectedLanguage
          : getFallbackLanguage()
      );
      const formattedData = data.map((item) => ({
        ...item,
        name: formatArabicText(item?.name),
        revelation: item.revelationType === "Meccan" ? "Meccan" : "Medinan",
        verses: item.numberOfAyahs,
        startsPage: item.number
      }));
      handleSupportedEditionsRef.current(supportedEdi);
      handleSupportedLanguagesRef.current(supportedLang);
      handleSetAllSurahsRef.current(formattedData);
    }
    fetchData();
  }, [selectedLanguage]);

  useEffect(() => {
    window.scroll(0, 0);
  }, []);

  // Filter & search
  const filteredSurahs = useMemo(() => {
    return allSurahList.filter((surah) => {
      const matchesSearch =
        !searchQuery ||
        surah.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        surah.englishName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        surah.arabicName?.includes(searchQuery);
      const matchesFilter =
        filterRevelation === "all" || surah.revelation === filterRevelation;
      return matchesSearch && matchesFilter;
    });
  }, [allSurahList, searchQuery, filterRevelation]);

  const meccanCount = useMemo(
    () => allSurahList.filter((s) => s.revelation === "Meccan").length,
    [allSurahList]
  );
  const medinanCount = useMemo(
    () => allSurahList.filter((s) => s.revelation === "Medinan").length,
    [allSurahList]
  );

  // Theme-aware styles
  const pageBgStyle = {
    backgroundColor: colors.background
  };

  const gradientStyle = {
    background: `linear-gradient(180deg, ${colors.surface}20, ${colors.background})`
  };

  const headerAccentLineStyle = {
    backgroundColor: colors.accent,
    opacity: 0.6
  };

  const searchContainerStyle = {
    backgroundColor: colors.surface,
    border: isDark ? `${colors.border}40` : `${colors.border}60`,
    boxShadow: isDark
      ? `0 1px 3px ${colors.surface}20`
      : `0 1px 3px ${colors.quaternary}08`
  };

  const filterPanelStyle = {
    backgroundColor: colors.surface,
    border: isDark ? `${colors.border}40` : `${colors.border}60`,
    boxShadow: isDark
      ? `0 1px 3px ${colors.surface}20`
      : `0 1px 3px ${colors.quaternary}08`
  };

  const activeFilterStyle = {
    backgroundColor: colors.accent,
    color: isDark ? colors.background : colors.surface
  };

  const inactiveFilterStyle = {
    backgroundColor: "transparent",
    color: colors.tertiary
  };

  const emptyStateIconStyle = {
    color: colors.quaternary,
    opacity: 0.4
  };

  const scrollTopStyle = {
    backgroundColor: colors.accent,
    color: isDark ? colors.background : colors.surface
  };

  return (
    <div
      className="min-h-screen transition-colors duration-700"
      style={pageBgStyle}
    >
      <div className="relative overflow-hidden" style={gradientStyle}>
        <div
          dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
          className="max-w-4xl mx-auto px-6 pt-16 pb-8"
        >
          <button
            className="relative -top-3 cursor-pointer hover:opacity-55 transition-all"
            onClick={() => {
              navigate(-1);
            }}
          >
            <IoMdArrowRoundBack size={25} style={{ color: colors.accent }} />
          </button>
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between mb-12"
          >
            <div className="flex items-center gap-2">
              <Sparkles size={20} style={{ color: colors.accent }} />
              <span
                className="text-sm font-semibold tracking-wide"
                style={{ color: colors.accent }}
              >
                Al-Furqan
              </span>
            </div>
          </motion.div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-10"
          >
            <p
              className="text-xs font-bold uppercase tracking-[3px] mb-3"
              style={{ color: colors.tertiary }}
            >
              {translatedText?.quran?.header?.subtitle || "Al-Quran Al-Kareem"}
            </p>
            <h1
              className="text-4xl sm:text-5xl font-light tracking-tight leading-tight"
              style={{ color: colors.primary }}
            >
              {translatedText?.quran?.header?.title || "The Noble Quran"}
            </h1>
            <div
              className="mt-4 h-px w-24 rounded-full"
              style={headerAccentLineStyle}
            />
          </motion.div>

          {/* Stats */}
          <div className="flex flex-wrap gap-3 mb-10">
            <StatPill
              icon={BookOpen}
              label={translatedText?.other?.chapter}
              value={allSurahList.length}
              delay={0.2}
              colors={colors}
              isDark={isDark}
            />
            <StatPill
              icon={Moon}
              label="Meccan"
              value={meccanCount}
              delay={0.3}
              colors={colors}
              isDark={isDark}
            />
            <StatPill
              icon={Sun}
              label="Medinan"
              value={medinanCount}
              delay={0.4}
              colors={colors}
              isDark={isDark}
            />
          </div>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="relative"
          >
            <div
              className="relative flex items-center gap-3 px-5 py-4 rounded-2xl border transition-all duration-300"
              style={searchContainerStyle}
              onFocus={(e) => {
                e.currentTarget.style.boxShadow = `0 0 0 2px ${colors.accent}20`;
              }}
              onBlur={(e) => {
                e.currentTarget.style.boxShadow = isDark
                  ? `0 1px 3px ${colors.surface}20`
                  : `0 1px 3px ${colors.quaternary}08`;
              }}
            >
              <Search size={20} style={{ color: colors.tertiary }} />
              <input
                ref={searchRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={translatedText?.explore?.searchBar?.button}
                className="flex-1 bg-transparent outline-none text-base"
                style={{ color: colors.primary }}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="transition-colors"
                  style={{ color: colors.tertiary }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = colors.primary;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = colors.tertiary;
                  }}
                >
                  <X size={18} />
                </button>
              )}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="p-2 rounded-xl transition-all duration-200"
                style={{
                  backgroundColor: showFilters
                    ? isDark
                      ? `${colors.accent}15`
                      : `${colors.accent}10`
                    : "transparent",
                  color: showFilters ? colors.accent : colors.tertiary
                }}
              >
                <Filter size={18} />
              </button>
            </div>

            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ opacity: 0, y: -10, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: "auto" }}
                  exit={{ opacity: 0, y: -10, height: 0 }}
                  className="mt-3 p-2 rounded-2xl border overflow-hidden"
                  style={filterPanelStyle}
                >
                  <div className="flex gap-2 p-2">
                    {["all", "Meccan", "Medinan"].map((type) => (
                      <button
                        key={type}
                        onClick={() => setFilterRevelation(type)}
                        className="px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200"
                        style={
                          filterRevelation === type
                            ? activeFilterStyle
                            : inactiveFilterStyle
                        }
                        onMouseEnter={(e) => {
                          if (filterRevelation !== type) {
                            e.currentTarget.style.backgroundColor =
                              colors.surface2;
                            e.currentTarget.style.color = colors.secondary;
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (filterRevelation !== type) {
                            e.currentTarget.style.backgroundColor =
                              "transparent";
                            e.currentTarget.style.color = colors.tertiary;
                          }
                        }}
                      >
                        {type === "all" ? "All Surahs" : type}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Surah List */}
      <div className="max-w-4xl mx-auto px-6 py-10">
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader />
          </div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence mode="popLayout">
              {filteredSurahs.map((surah, index) => (
                <SurahCard
                  key={surah.number}
                  surah={surah}
                  index={index}
                  isArabic={isArabic}
                  onClick={handleSurahClick}
                  colors={colors}
                  isDark={isDark}
                />
              ))}
            </AnimatePresence>

            {filteredSurahs.length === 0 && !loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <Search
                  size={48}
                  className="mx-auto mb-4"
                  style={emptyStateIconStyle}
                />
                <p
                  className="text-lg font-medium"
                  style={{ color: colors.primary }}
                >
                  No surahs found
                </p>
                <p className="text-sm mt-1" style={{ color: colors.tertiary }}>
                  Try adjusting your search or filters
                </p>
              </motion.div>
            )}
          </div>
        )}
      </div>

      {/* Scroll to top */}
    </div>
  );
}
