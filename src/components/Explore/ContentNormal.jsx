import Retry from "../common/Retry";
import { memo, useMemo, useRef, useState, useCallback, useEffect } from "react";
import Loader from "../common/Loader";
import Card from "../common/Card/Card";
import useLanguage from "../../hooks/useLanguage";
import useStaticText from "../../hooks/useStaticText";
import Toast from "../common/Toast";
import { IoWarning } from "react-icons/io5";
import { useTheme } from "../../context/ThemeProvider";

const BASE =
  "https://raw.githubusercontent.com/fawazahmed0/hadith-api/master/editions";
const PAGE_SIZE = 10;

const LANGUAGE_MAP = {
  ar: "ara",
  en: "eng",
  fr: "fra",
  tr: "tur",
  ur: "urd",
  ru: "rus",
  id: "ind",
  bn: "ben",
  ta: "tam"
};

const normalize = (t = "") =>
  t
    .replace(/[\u0640\u064B-\u065F\u0670\u06D6-\u06ED]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/\s+/g, " ")
    .toLowerCase();

const ContentNormal = memo(() => {
  const { selectedLanguage } = useLanguage();
  const { translatedText } = useStaticText();
  const { colors, isDark } = useTheme();

  const [book, setBook] = useState("bukhari");
  const [inputValue, setInputValue] = useState("");
  const [query, setQuery] = useState("");
  const [hadiths, setHadiths] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [expanded, setExpanded] = useState({});
  const isFallbackLanguage = !LANGUAGE_MAP[selectedLanguage];
  const cache = useRef(new Map());
  const [failed, setFailed] = useState(false);
  const [revision, retry] = useState(0);
  const active = Boolean(query);

  const topRef = useRef(null);
  const isRTL = selectedLanguage === "ar";

  const scrollToTop = useCallback(() => {
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const toggleExpand = useCallback((id) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const BOOKS = useMemo(() => {
    const opts = translatedText?.contentNormal?.searchSection?.books?.options;
    return opts
      ? Object.entries(opts).map(([value, label]) => ({ value, label }))
      : [];
  }, [translatedText]);

  useEffect(() => {
    const key = (LANGUAGE_MAP[selectedLanguage] || "eng") + "-" + book;
    const saved = cache.current.get(key);
    setFailed(false);
    setExpanded({});
    setPage(1);
    setHadiths(saved || []);
    setLoading(active && !saved);
    if (!active || saved) return;

    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch(BASE + "/" + key + ".json", {
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(30000)])
        });
        if (!response.ok) throw new Error();
        const rows = (await response.json()).hadiths;
        if (!Array.isArray(rows) || !rows.length) throw new Error();
        if (controller.signal.aborted) return;
        const books = cache.current;
        if (books.size >= 2) books.delete(books.keys().next().value);
        books.set(key, rows);
        setHadiths(rows);
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load();
    return () => controller.abort();
  }, [active, book, selectedLanguage, revision]);

  const handleSearch = useCallback(() => {
    const trimmed = inputValue.trim();
    setExpanded({});
    setPage(1);
    if (!trimmed) {
      setQuery("");
      return;
    }
    setQuery(trimmed);
    setTimeout(scrollToTop, 50);
  }, [inputValue, scrollToTop]);

  const filtered = useMemo(() => {
    if (!query.trim()) return [];
    const q = normalize(query);
    return hadiths.filter((h) => normalize(h.text || "").includes(q));
  }, [query, hadiths]);

  const paginated = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, page]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

  // Grade styling using theme colors
  const getGradeStyle = useCallback(
    (grade = "") => {
      const g = grade.toLowerCase();
      if (g.includes("sahih"))
        return {
          backgroundColor: isDark
            ? `${colors.success}20`
            : `${colors.success}15`,
          color: colors.successText,
          borderColor: isDark ? `${colors.success}30` : `${colors.success}25`
        };
      if (g.includes("hasan"))
        return {
          backgroundColor: isDark ? `${colors.accent}20` : `${colors.accent}15`,
          color: colors.accent,
          borderColor: isDark ? `${colors.accent}30` : `${colors.accent}25`
        };
      if (g.includes("daif") || g.includes("weak"))
        return {
          backgroundColor: isDark ? `${colors.error}20` : `${colors.error}15`,
          color: colors.error,
          borderColor: isDark ? `${colors.error}30` : `${colors.error}25`
        };
      return {
        backgroundColor: isDark ? `${colors.accent}20` : `${colors.accent}15`,
        color: colors.accent,
        borderColor: isDark ? `${colors.accent}30` : `${colors.accent}25`
      };
    },
    [colors, isDark]
  );

  return (
    <div ref={topRef} className="space-y-5">
      {/* Search */}
      <form className="flex flex-col md:flex-row gap-3" onSubmit={event => { event.preventDefault(); handleSearch(); }}>
        <input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={translatedText?.contentNormal?.searchSection.placeholder}
          className="flex-1 px-4 py-3 rounded-xl outline-none transition-all duration-200"
          style={{
            backgroundColor: colors.surface,
            border: `1px solid ${colors.border}`,
            color: colors.primary
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = colors.accent;
            e.currentTarget.style.boxShadow = `0 0 0 3px ${colors.accent}20`;
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = colors.border;
            e.currentTarget.style.boxShadow = "none";
          }}
        />
        <button
          type="submit"
          className="px-5 py-3 rounded-xl transition-all duration-200 font-medium"
          style={{
            backgroundColor: colors.success,
            color: isDark ? colors.background : colors.surface
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.filter = "brightness(1.1)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.filter = "brightness(1)";
          }}
        >
          {translatedText?.contentNormal?.searchSection.button}
        </button>
        <select
          value={book}
          onChange={(e) => setBook(e.target.value)}
          className="px-4 py-3 rounded-2xl outline-none transition-all duration-200 cursor-pointer"
          style={{
            backgroundColor: colors.surface,
            border: `1px solid ${colors.border}`,
            color: colors.primary
          }}
        >
          {BOOKS?.map((b) => (
            <option
              key={b.value}
              value={b.value}
              style={{ backgroundColor: colors.surface, color: colors.primary }}
            >
              {b.label}
            </option>
          ))}
        </select>
      </form>

      {/* Fallback Toast */}
      {isFallbackLanguage && (
        <Toast
          icon={IoWarning}
          theme="warning"
          title={translatedText?.contentNormal?.fallbackLanguageToast.title}
          msg={translatedText?.contentNormal?.fallbackLanguageToast.msg}
          description={
            translatedText?.contentNormal?.fallbackLanguageToast.description
          }
        />
      )}

      {/* Initial State */}
      {!query && (
        <div className="text-center py-16" style={{ color: colors.tertiary }}>
          {translatedText?.contentNormal?.initialPlaceholder}
        </div>
      )}

      {/* Loading */}
      {loading && (
        <Loader label={translatedText?.contentNormal?.loading.label} />
      )}

      {/* Results */}
      <div
        dir={isRTL ? "rtl" : "ltr"}
        className="grid grid-cols-1 lg:grid-cols-2 gap-4"
      >
        {paginated.map((h, i) => {
          const isOpen = expanded[h.hadithnumber];
          return (
            <Card key={h.hadithnumber || i} dir={isRTL ? "rtl" : "ltr"}>
              <div
                dir={isRTL ? "rtl" : "ltr"}
                className="p-5 space-y-4 h-full flex flex-col"
              >
                {/* Header */}
                <div
                  dir={isRTL ? "rtl" : "ltr"}
                  className="flex items-center justify-between gap-3"
                >
                  <span
                    className="text-xs px-3 py-1 rounded-full font-medium"
                    style={{
                      backgroundColor: isDark
                        ? `${colors.success}20`
                        : `${colors.success}15`,
                      color: colors.successText
                    }}
                  >
                    {h.bookName || BOOKS.find(option => option.value === book)?.label}
                  </span>
                  <span className="text-xs" style={{ color: colors.tertiary }}>
                    {
                      translatedText?.contentNormal?.hadithCard.header
                        .hadithPrefix
                    }
                    {h.hadithnumber}
                  </span>
                </div>

                {/* Text */}
                <p
                  className="leading-8 sm:text-[18px] text-[15px] flex-1"
                  style={{ color: colors.secondary }}
                >
                  {isOpen ? h.text : h.text?.slice(0, 250) + "..."}
                </p>

                <button
                  dir={isRTL ? "rtl" : "ltr"}
                  onClick={() => toggleExpand(h.hadithnumber)}
                  className="text-xs font-medium w-fit transition-colors hover:underline"
                  style={{ color: colors.successText }}
                >
                  {isOpen
                    ? translatedText?.contentNormal?.hadithCard.showLess
                    : translatedText?.contentNormal?.hadithCard.showMore}
                </button>

                {/* Grades */}
                {h.grades?.length > 0 && (
                  <div
                    dir={isRTL ? "rtl" : "ltr"}
                    className="flex flex-wrap gap-2"
                  >
                    {h.grades.map((g, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] px-2.5 py-1 rounded-full border font-medium"
                        style={getGradeStyle(g.grade)}
                      >
                        {g.name}: {g.grade}
                      </span>
                    ))}
                  </div>
                )}

                {/* References */}
                <div
                  dir={isRTL ? "rtl" : "ltr"}
                  className="pt-4 space-y-3"
                  style={{ borderTop: `1px solid ${colors.border}` }}
                >
                  <div className="flex items-center gap-2">
                    <div
                      dir={isRTL ? "rtl" : "ltr"}
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: colors.success }}
                    />
                    <span
                      className="text-xs uppercase tracking-wide font-semibold"
                      style={{ color: colors.tertiary }}
                    >
                      {
                        translatedText?.contentNormal?.hadithCard.header
                          .referencesTitle
                      }
                    </span>
                  </div>

                  <div
                    className="rounded-xl px-4 py-3"
                    style={{
                      backgroundColor: colors.surface2,
                      border: `1px solid ${colors.border}`
                    }}
                  >
                    <div
                      className="text-[11px] mb-1"
                      style={{ color: colors.tertiary }}
                    >
                      {
                        translatedText?.contentNormal?.hadithCard.header
                          .referenceLabel
                      }
                    </div>
                    <div
                      className="text-sm font-semibold"
                      style={{ color: colors.primary }}
                    >
                      {h.bookName || BOOKS.find(option => option.value === book)?.label} {h.hadithnumber}
                    </div>
                  </div>

                  {h.reference && (
                    <div
                      className="rounded-xl px-4 py-3"
                      style={{
                        backgroundColor: colors.surface2,
                        border: `1px solid ${colors.border}`
                      }}
                    >
                      <div
                        className="text-[11px] mb-1"
                        style={{ color: colors.tertiary }}
                      >
                        {
                          translatedText?.contentNormal?.hadithCard.header
                            .inBookReference
                        }
                      </div>
                      <div
                        className="text-sm font-medium"
                        style={{ color: colors.secondary }}
                      >
                        Book {h.reference.book} • Hadith {h.reference.hadith}
                      </div>
                    </div>
                  )}

                  {h.arabicnumber && (
                    <div
                      className="text-xs"
                      style={{ color: colors.quaternary }}
                    >
                      {
                        translatedText?.contentNormal?.hadithCard.header
                          .arabicReference
                      }
                      : #{h.arabicnumber}
                    </div>
                  )}
                </div>
              </div>
            </Card>
          );
        })}

        {/* Empty */}
        {failed && <Retry message="Could not download this book." onClick={() => retry(n => n + 1)} />}
        {query && !loading && !failed && filtered.length === 0 && (
          <div
            className="col-span-full text-center py-14"
            style={{ color: colors.tertiary }}
          >
            {translatedText?.contentNormal?.emptyState}
          </div>
        )}
      </div>

      {/* Pagination */}
      {query && totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 pt-4">
          <button
            disabled={page === 1}
            onClick={() => {
              setPage((p) => p - 1);
              setTimeout(scrollToTop, 50);
            }}
            className="px-3 py-2 rounded transition-all duration-200 disabled:opacity-40"
            style={{
              backgroundColor: colors.surface,
              border: `1px solid ${colors.border}`,
              color: colors.primary
            }}
          >
            {translatedText?.contentNormal?.pagination.prev}
          </button>
          <span className="text-sm" style={{ color: colors.secondary }}>
            {page} / {totalPages}
          </span>
          <button
            disabled={page === totalPages}
            onClick={() => {
              setPage((p) => p + 1);
              setTimeout(scrollToTop, 50);
            }}
            className="px-3 py-2 rounded transition-all duration-200 disabled:opacity-40"
            style={{
              backgroundColor: colors.surface,
              border: `1px solid ${colors.border}`,
              color: colors.primary
            }}
          >
            {translatedText?.contentNormal?.pagination.next}
          </button>
        </div>
      )}
    </div>
  );
});

export default ContentNormal;
