import React, { useEffect, useMemo, useState } from "react";
import { Search, Loader2, AlertCircle } from "lucide-react";
import { useInfiniteQuery } from "@tanstack/react-query";
import useLanguage from "../../hooks/useLanguage";

/* ========================================================= */

const API_BASE =
  "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1";

const PAGE_SIZE = 40;
const RESULTS_PER_PAGE = 20;

const LANGUAGE_MAP = {
  en: "eng",
  ar: "ara",
  ur: "urd",
  tr: "tur",
  fr: "fra",
  id: "ind",
  bn: "ben",
};

const collections = [
  { label: "Bukhari", slug: "bukhari" },
  { label: "Muslim", slug: "muslim" },
  { label: "Tirmidhi", slug: "tirmidhi" },
  { label: "Abu Dawud", slug: "abudawud" },
  { label: "Nasai", slug: "nasai" },
  { label: "Ibn Majah", slug: "ibnmajah" },
];

/* ========================================================= */

const normalize = (t = "") =>
  t
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "") // remove tashkeel
    .replace(/[إأآا]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/ة/g, "ه");

const cn = (...c) => c.filter(Boolean).join(" ");

function useDebounce(value, delay = 300) {
  const [d, setD] = useState(value);

  useEffect(() => {
    const t = setTimeout(() => setD(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);

  return d;
}

/* ========================================================= */

const fetchHadiths = async ({
  language,
  book,
  pageParam = 0,
}) => {
  const lang = LANGUAGE_MAP[language] || "eng";

  try {
    const url = `${API_BASE}/editions/${lang}-${book}.json`;

    let res = await fetch(url);

    if (!res.ok) {
      res = await fetch(
        `${API_BASE}/editions/eng-${book}.json`
      );
    }

    if (!res.ok) return { results: [], nextPage: undefined };

    const data = await res.json();

    const all =
      data?.hadiths?.map((h) => ({
        ...h,
        collection: book,
      })) || [];

    const start = pageParam * PAGE_SIZE;
    const end = start + PAGE_SIZE;

    return {
      results: all.slice(start, end),
      nextPage:
        all.length > end ? pageParam + 1 : undefined,
    };
  } catch {
    return { results: [], nextPage: undefined };
  }
};

/* ========================================================= */

export default function HadithTabbedSearch() {
  const { selectedLanguage } = useLanguage();
  const language = selectedLanguage || "en";

  const [selectedBook, setSelectedBook] = useState("bukhari");
  const [query, setQuery] = useState("");
  const debounced = useDebounce(query);

  const dir = language === "ar" ? "rtl" : "ltr";

  /* ================= QUERY ================= */

  const {
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["hadith", language, selectedBook],
    queryFn: ({ pageParam = 0 }) =>
      fetchHadiths({
        language,
        book: selectedBook,
        pageParam,
      }),
    initialPageParam: 0,
    getNextPageParam: (last) => last.nextPage,
  });

  /* ================= RESULTS ================= */

  const results = useMemo(() => {
    const raw = data?.pages?.flatMap((p) => p.results || []) || [];

    if (!debounced.trim()) return raw;

    const q = normalize(debounced);

    return raw.filter((h) =>
      normalize(h.text || "").includes(q)
    );
  }, [data, debounced]);

  /* ================= UI ================= */

  return (
    <div dir={dir} className="mx-auto max-w-5xl space-y-6 p-4">

      {/* HEADER TABS */}
      <div className="flex flex-wrap gap-2 border-b pb-3">
        {collections.map((b) => {
          const active = selectedBook === b.slug;

          return (
            <button
              key={b.slug}
              onClick={() => setSelectedBook(b.slug)}
              className={cn(
                "rounded-full px-4 py-2 text-sm transition",
                active
                  ? "bg-emerald-600 text-white"
                  : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
              )}
            >
              {b.label}
            </button>
          );
        })}
      </div>

      {/* SEARCH */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 size-4" />

        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Search in ${selectedBook}...`}
          className="w-full rounded-xl border border-zinc-200 bg-white py-3 pl-10 pr-4 text-sm
                     outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
        />
      </div>

      {/* ERROR */}
      {error && (
        <div className="flex items-center gap-2 rounded-xl bg-red-50 p-4 text-red-700">
          <AlertCircle className="size-4" />
          Failed to load hadiths
        </div>
      )}

      {/* LOADING */}
      {isLoading && (
        <div className="flex items-center gap-2 text-zinc-500">
          <Loader2 className="size-4 animate-spin" />
          Loading...
        </div>
      )}

      {/* RESULTS */}
      <div className="space-y-4">
        {results.map((h, i) => (
          <div
            key={i}
            className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm hover:shadow-md transition"
          >
            <div className="mb-2 text-xs text-zinc-500">
              {h.collection} • #{h.hadithnumber}
            </div>

            <p className="text-zinc-800 leading-7">
              {h.text}
            </p>
          </div>
        ))}
      </div>

      {/* LOAD MORE */}
      {hasNextPage && (
        <div className="flex justify-center pt-4">
          <button
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            className="rounded-xl bg-emerald-600 px-5 py-2 text-white disabled:opacity-50"
          >
            {isFetchingNextPage ? (
              <span className="flex items-center gap-2">
                <Loader2 className="size-4 animate-spin" />
                Loading...
              </span>
            ) : (
              "Load More"
            )}
          </button>
        </div>
      )}
    </div>
  );
}