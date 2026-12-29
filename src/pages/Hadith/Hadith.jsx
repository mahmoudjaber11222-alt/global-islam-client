import Retry from "../../components/common/Retry";
import { useNavigate, useParams } from "react-router";
import { useEffect, useState, useMemo } from "react";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Languages,
  Lightbulb,
  Quote,
  ShieldCheck
} from "lucide-react";
import Loader from "../../components/common/Loader";
import useLanguage from "../../hooks/useLanguage";
import useStaticText from "../../hooks/useStaticText";
import { fetchHadith } from "../../service/hadith";
import { useTheme } from "../../context/ThemeProvider";

function SelectedHadith() {
  const { colors, isDark } = useTheme();
  const { selectedLanguage } = useLanguage();
  const { id } = useParams();
  const [hadith, setHadith] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { translatedText } = useStaticText();

  const dir = useMemo(
    () => (selectedLanguage === "ar" ? "rtl" : "ltr"),
    [selectedLanguage]
  );
  const isRTL = dir === "rtl";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [revision, retry] = useState(0);
  const [fallback, setFallback] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    const request = language => fetchHadith(id, language,
      AbortSignal.any([controller.signal, AbortSignal.timeout(12000)]));
    setLoading(true);
    setHadith(null);
    setFallback(false);
    async function load() {
      try {
        const data = await request(selectedLanguage);
        if (!controller.signal.aborted) setHadith(data);
      } catch {
        if (selectedLanguage === "en" || controller.signal.aborted) return;
        const english = await request("en").catch(() => null);
        if (!controller.signal.aborted && english) {
          setHadith(english);
          setFallback(true);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load();
    return () => controller.abort();
  }, [id, selectedLanguage, revision]);

  if (loading) return <Loader />;
  if (!hadith) return <Retry onClick={() => retry(n => n + 1)} />;

  // Reusable card style
  const cardStyle = {
    backgroundColor: isDark ? `${colors.surface}cc` : `${colors.surface}cc`,
    border: isDark ? `${colors.border}40` : `${colors.border}60`,
    backdropFilter: "blur(12px)",
    boxShadow: isDark
      ? `0 4px 20px ${colors.surface}20`
      : `0 4px 20px ${colors.quaternary}08`
  };

  // Reusable section title style
  const sectionTitleStyle = {
    color: colors.primary
  };

  // Reusable text style
  const textStyle = {
    color: colors.secondary
  };

  // Reusable arabic text style
  const arabicTextStyle = {
    color: colors.primary
  };

  // Badge style for hadith label
  const badgeStyle = {
    backgroundColor: isDark ? `${colors.success}20` : `${colors.success}15`,
    color: colors.successText,
    border: isDark ? `${colors.success}30` : `${colors.success}20`
  };

  // Grade box style
  const gradeBoxStyle = {
    backgroundColor: isDark ? `${colors.success}15` : `${colors.success}10`,
    border: isDark ? `${colors.success}25` : `${colors.success}20`
  };

  return (
    <div
      dir={dir}
      className="min-h-screen transition-colors duration-300"
      style={{ backgroundColor: colors.background }}
    >
      <div dir={dir} className="max-w-6xl mx-auto px-4 py-10">
        {fallback && <p role="status">{isRTL ? "يُعرض النص بالإنجليزية لعدم توفر الترجمة." : "Showing English because the requested translation is unavailable."}</p>}
        <div dir={dir} className="mb-8">
          <div
            dir={dir}
            className="flex justify-between items-center flex-wrap gap-3"
          >
            <span
              className="inline-flex items-center gap-2 rounded-full px-4 py-1 text-sm font-medium"
              style={badgeStyle}
            >
              <BookOpen
                className="w-4 h-4"
                style={{ color: colors.successText }}
              />
              {translatedText?.hadith?.header.hadithLabel} #{hadith.id}
            </span>
            <button
              dir={dir}
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 hover:-translate-x-1 hover:shadow-md"
              style={{
                backgroundColor: colors.surface,
                border: `1px solid ${colors.border}`,
                color: colors.secondary
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = colors.accent;
                e.currentTarget.style.color = colors.accent;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = colors.border;
                e.currentTarget.style.color = colors.secondary;
              }}
            >
              {isRTL ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
              {translatedText?.hadith?.header.backButton}
            </button>
          </div>

          <h1
            dir={dir}
            className="mt-5 text-2xl md:text-3xl font-semibold leading-relaxed tracking-tight max-w-4xl"
            style={{ color: colors.primary }}
          >
            {hadith.title}
          </h1>

          <div dir={dir} className="mt-5 flex flex-wrap gap-3">
            <span
              className="rounded-full px-4 py-1 text-sm font-medium"
              style={badgeStyle}
            >
              {hadith.grade}
            </span>
            <span
              className="rounded-full px-4 py-1 text-sm"
              style={{
                backgroundColor: colors.surface2,
                color: colors.tertiary,
                border: `1px solid ${colors.border}`
              }}
            >
              {hadith.attribution}
            </span>
          </div>
        </div>

        {/* Main Content */}
        <div dir={dir} className="grid lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div dir={dir} className="lg:col-span-2 space-y-6">
            {/* English Hadith */}
            <section dir={dir} className="rounded-3xl p-6" style={cardStyle}>
              <div dir={dir} className="flex items-center gap-2 mb-5">
                <Quote
                  className="w-5 h-5"
                  style={{ color: colors.successText }}
                />
                <h2 className="text-xl font-semibold" style={sectionTitleStyle}>
                  {translatedText?.hadith?.sections.hadithText}
                </h2>
              </div>
              <p dir={dir} className="text-lg leading-9" style={textStyle}>
                {hadith.hadeeth}
              </p>
            </section>

            {/* Arabic Hadith */}
            <section dir={dir} className="rounded-3xl p-6" style={cardStyle}>
              <div dir={dir} className="flex items-center gap-2 mb-5">
                <Languages
                  className="w-5 h-5"
                  style={{ color: colors.accent }}
                />
                <h2
                  dir={dir}
                  className="text-xl font-semibold"
                  style={sectionTitleStyle}
                >
                  {translatedText?.hadith?.sections.arabicText}
                </h2>
              </div>
              <p
                dir="rtl"
                className="text-2xl leading-[3rem] text-right font-arabic"
                style={arabicTextStyle}
              >
                {hadith.hadeeth_ar}
              </p>
            </section>

            {/* Explanation */}
            <section dir={dir} className="rounded-3xl p-6" style={cardStyle}>
              <div className="flex items-center gap-2 mb-5">
                <Lightbulb
                  className="w-5 h-5"
                  style={{ color: colors.accent }}
                />
                <h2 className="text-xl font-semibold" style={sectionTitleStyle}>
                  {translatedText?.hadith?.sections.explanation}
                </h2>
              </div>
              <p dir={dir} className="leading-8" style={textStyle}>
                {hadith.explanation}
              </p>
              <div
                dir={dir}
                className="mt-6 pt-6"
                style={{ borderTop: `1px solid ${colors.border}` }}
              >
                <p
                  className="text-right text-lg leading-9 font-arabic"
                  style={arabicTextStyle}
                >
                  {hadith.explanation_ar}
                </p>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div dir={dir} className="space-y-6">
            {/* Grade */}
            <section dir={dir} className="rounded-3xl p-6" style={cardStyle}>
              <div dir={dir} className="flex items-center gap-2 mb-4">
                <ShieldCheck
                  className="w-5 h-5"
                  style={{ color: colors.successText }}
                />
                <h2 className="font-semibold" style={sectionTitleStyle}>
                  {translatedText?.hadith?.sections.authentication}
                </h2>
              </div>
              <div dir={dir} className="space-y-3">
                <div className="rounded-2xl p-4" style={gradeBoxStyle}>
                  <p
                    className="font-semibold"
                    style={{ color: colors.successText }}
                  >
                    {hadith.grade}
                  </p>
                </div>
                <div className="rounded-2xl p-4" style={gradeBoxStyle}>
                  <p
                    className="font-semibold text-right"
                    style={{ color: colors.successText }}
                  >
                    {hadith.grade_ar}
                  </p>
                </div>
              </div>
            </section>

            {/* Lessons */}
            {hadith.hints?.length > 0 && (
              <section className="rounded-3xl p-6" style={cardStyle}>
                <h2
                  className="text-xl font-semibold mb-5"
                  style={sectionTitleStyle}
                >
                  {translatedText?.hadith?.sections.lessons}
                </h2>
                <ul className="space-y-3">
                  {hadith.hints.map((hint, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-sm leading-7"
                      style={{ color: colors.secondary }}
                    >
                      <span style={{ color: colors.accent }}>•</span>
                      <span>{hint}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Narrator info */}
            {hadith.narrator && (
              <section className="rounded-3xl p-6" style={cardStyle}>
                <h2
                  className="text-xl font-semibold mb-4"
                  style={sectionTitleStyle}
                >
                  {translatedText?.hadith?.sections.narrator || "Narrator"}
                </h2>
                <p
                  className="text-sm leading-7"
                  style={{ color: colors.secondary }}
                >
                  {hadith.narrator}
                </p>
              </section>
            )}

            {/* Reference */}
            {hadith.reference && (
              <section className="rounded-3xl p-6" style={cardStyle}>
                <h2
                  className="text-xl font-semibold mb-4"
                  style={sectionTitleStyle}
                >
                  {translatedText?.hadith?.sections.reference || "Reference"}
                </h2>
                <div
                  className="rounded-xl p-4 text-sm"
                  style={{
                    backgroundColor: colors.surface2,
                    border: `1px solid ${colors.border}`,
                    color: colors.secondary
                  }}
                >
                  {hadith.reference}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SelectedHadith;
