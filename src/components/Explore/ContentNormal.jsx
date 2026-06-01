import { memo, useEffect, useMemo, useRef, useState } from "react";

import Loader from "../common/Loader";
import Card from "../common/Card/Card";
import useLanguage from "../../hooks/useLanguage";
import useStaticText from "../../hooks/useStaticText"; // <-- assumed
import Toast from "../common/Toast";
import { IoWarning } from "react-icons/io5";

const BASE =
  "https://raw.githubusercontent.com/fawazahmed0/hadith-api/master/editions";

const PAGE_SIZE = 10;

/* ================= LANGUAGE MAP ================= */
const LANGUAGE_MAP = {
  ar: "ara",
  en: "eng",
  fr: "fra",
  tr: "tur",
  ur: "urd",
  ru: "rus",
  id: "ind",
  bn: "ben",
  ta: "tam",
};

/* ================= NORMALIZATION ================= */
const normalize = (t = "") =>
  t
    .replace(/[\u064B-\u065F]/g, "")
    .replace(/أ|إ|آ/g, "ا")
    .toLowerCase();

/* ================= GRADE STYLING ================= */
const getGradeStyle = (grade = "") => {
  const g = grade.toLowerCase();

  if (g.includes("sahih"))
    return "bg-emerald-100 text-emerald-700 border-emerald-200";

  if (g.includes("hasan"))
    return "bg-yellow-100 text-yellow-700 border-yellow-200";

  if (g.includes("daif") || g.includes("weak"))
    return "bg-red-100 text-red-700 border-red-200";

  return "bg-blue-100 text-blue-700 border-blue-200";
};

const ContentNormal = memo(() => {
  const { selectedLanguage } = useLanguage();
  const { translatedText } = useStaticText(); // <-- STATIC TEXT SOURCE

  const [book, setBook] = useState("bukhari");

  const [inputValue, setInputValue] = useState("");
  const [query, setQuery] = useState("");

  const [hadiths, setHadiths] = useState([]);
  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState(1);
  const [expanded, setExpanded] = useState({});

  const [isFallbackLanguage, setIsFallbackLanguage] = useState(false);

  const topRef = useRef(null);

  const scrollToTop = () => {
    topRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const toggleExpand = (id) => {
    setExpanded((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  /* ================= BOOKS FROM STATIC TEXT ================= */
  const BOOKS = useMemo(
    () =>
      translatedText?.contentNormal?.searchSection?.books?.options &&
      Object.entries(
        translatedText?.contentNormal?.searchSection?.books?.options,
      ).map(([value, label]) => ({
        value,
        label,
      })),
    [translatedText],
  );

  /* ================= FETCH ================= */
  const fetchHadiths = async () => {
    setLoading(true);
    setPage(1);

    try {
      const langPrefix = LANGUAGE_MAP[selectedLanguage];
      const isSupported = langPrefix !== undefined;

      setIsFallbackLanguage(!isSupported);

      const finalLang = isSupported ? langPrefix : "eng";

      const url = `${BASE}/${finalLang}-${book}.json`;

      const res = await fetch(url);

      if (!res.ok) {
        throw new Error("Failed to fetch hadiths");
      }

      const data = await res.json();

      setHadiths(data.hadiths || []);
    } catch (e) {
      setHadiths([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (query) fetchHadiths();
  }, [book, selectedLanguage]);

  /* ================= SEARCH ================= */
  const handleSearch = () => {
    const trimmed = inputValue.trim();

    setExpanded({});
    setPage(1);

    if (!trimmed) {
      setQuery("");
      return;
    }

    setQuery(trimmed);

    setTimeout(() => {
      scrollToTop();
    }, 50);
  };

  /* ================= FILTER ================= */
  const filtered = useMemo(() => {
    if (!query.trim()) return [];

    const q = normalize(query);

    return hadiths.filter((h) => normalize(h.text || "").includes(q));
  }, [query, hadiths]);

  /* ================= PAGINATION ================= */
  const paginated = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, page]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

  return (
    <div ref={topRef} className="space-y-5">
      {/* ================= SEARCH ================= */}
      <div className="flex flex-col md:flex-row gap-3">
        <input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder={translatedText?.contentNormal?.searchSection.placeholder}
          className="flex-1 px-4 py-3 border rounded-xl"
        />

        <button
          onClick={handleSearch}
          className="px-5 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition"
        >
          {translatedText?.contentNormal?.searchSection.button}
        </button>

        <select
          value={book}
          onChange={(e) => setBook(e.target.value)}
          className="
    
    px-4 py-3
    rounded-2xl
    border border-gray-300
    bg-white
    text-gray-800
    shadow-sm
    outline-none
    transition-all duration-200
    hover:border-gray-400
    focus:ring-2 focus:ring-blue-500
    focus:border-blue-500
    cursor-pointer
  "
        >
          {BOOKS?.map((b) => (
            <option key={b.value} value={b.value}>
              {b.label}
            </option>
          ))}
        </select>
      </div>

      {/* ================= TOAST ================= */}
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

      {/* ================= INITIAL STATE ================= */}
      {!query && (
        <div className="text-center py-16 text-zinc-500">
          {translatedText?.contentNormal?.initialPlaceholder}
        </div>
      )}

      {/* ================= LOADING ================= */}
      {loading && (
        <Loader label={translatedText?.contentNormal?.loading.label} />
      )}

      {/* ================= RESULTS ================= */}
      <div
        dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
        className="grid grid-cols-1 lg:grid-cols-2 gap-4"
      >
        {paginated.map((h, i) => {
          const isOpen = expanded[h.hadithnumber];

          return (
            <Card
              dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
              key={h.hadithnumber || i}
            >
              <div
                dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
                className="p-5 space-y-4 font-arabic h-full flex flex-col"
              >
                {/* HEADER */}
                <div
                  dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
                  className="flex items-center justify-between gap-3"
                >
                  <span className="text-xs px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 font-medium">
                    {h.bookName}
                  </span>

                  <span className="text-xs text-zinc-500">
                    {
                      translatedText?.contentNormal?.hadithCard.header
                        .hadithPrefix
                    }
                    {h.hadithnumber}
                  </span>
                </div>

                {/* TEXT */}
                <p className="text-zinc-700 leading-8 sm:text-[18px] text-[15px] flex-1 font-arabic ">
                  {isOpen ? h.text : h.text?.slice(0, 250) + "..."}
                </p>

                <button
                  dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
                  onClick={() => toggleExpand(h.hadithnumber)}
                  className="text-xs font-medium text-emerald-600 hover:underline w-fit"
                >
                  {isOpen
                    ? translatedText?.contentNormal?.hadithCard.showLess
                    : translatedText?.contentNormal?.hadithCard.showMore}
                </button>

                {/* GRADES */}
                {h.grades?.length > 0 && (
                  <div
                    dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
                    className="flex flex-wrap gap-2"
                  >
                    {h.grades.map((g, idx) => (
                      <span
                        key={idx}
                        className={`text-[11px] px-2.5 py-1 rounded-full border font-medium ${getGradeStyle(
                          g.grade,
                        )}`}
                      >
                        {g.name}: {g.grade}
                      </span>
                    ))}
                  </div>
                )}

                {/* REFERENCES */}
                <div
                  dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
                  className="pt-4 border-t border-zinc-200 space-y-3"
                >
                  <div className="flex items-center gap-2">
                    <div
                      dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
                      className="w-1.5 h-1.5 rounded-full bg-emerald-500"
                    />
                    <span className="text-xs uppercase tracking-wide text-zinc-500 font-semibold">
                      {
                        translatedText?.contentNormal?.hadithCard.header
                          .referencesTitle
                      }
                    </span>
                  </div>

                  <div className="bg-zinc-50 rounded-xl px-4 py-3 border border-zinc-100">
                    <div className="text-[11px] text-zinc-500 mb-1">
                      {
                        translatedText?.contentNormal?.hadithCard.header
                          .referenceLabel
                      }
                    </div>

                    <div className="text-sm font-semibold text-zinc-800">
                      {h.bookName} {h.hadithnumber}
                    </div>
                  </div>

                  {h.reference && (
                    <div className="bg-zinc-50 rounded-xl px-4 py-3 border border-zinc-100">
                      <div className="text-[11px] text-zinc-500 mb-1">
                        {
                          translatedText?.contentNormal?.hadithCard.header
                            .inBookReference
                        }
                      </div>

                      <div className="text-sm font-medium text-zinc-700">
                        Book {h.reference.book} • Hadith {h.reference.hadith}
                      </div>
                    </div>
                  )}

                  {h.arabicnumber && (
                    <div className="text-xs text-zinc-500">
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

        {/* ================= EMPTY ================= */}
        {query && !loading && filtered.length === 0 && (
          <div className="col-span-full text-center py-14 text-zinc-500">
            {translatedText?.contentNormal?.emptyState}
          </div>
        )}
      </div>

      {/* ================= PAGINATION ================= */}
      {query && totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 pt-4">
          <button
            disabled={page === 1}
            onClick={() => {
              setPage((p) => p - 1);
              setTimeout(scrollToTop, 50);
            }}
            className="px-3 py-2 border rounded disabled:opacity-40"
          >
            {translatedText?.contentNormal?.pagination.prev}
          </button>

          <span className="text-sm">
            {page} / {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => {
              setPage((p) => p + 1);
              setTimeout(scrollToTop, 50);
            }}
            className="px-3 py-2 border rounded disabled:opacity-40"
          >
            {translatedText?.contentNormal?.pagination.next}
          </button>
        </div>
      )}
    </div>
  );
});

export default ContentNormal;
