import { useEffect, useRef, useState, useCallback, useMemo } from "react";
import { translateText } from "../service/translation";
import useLanguage from "../hooks/useLanguage";
import { useTheme } from "../context/ThemeProvider";

const RSS_FEEDS = [
  "https://www.aljazeera.com/xml/rss/all.xml",
  "https://feeds.bbci.co.uk/news/world/middle_east/rss.xml",
  "https://feeds.skynews.com/feeds/rss/world.xml",
  "https://rss.nytimes.com/services/xml/rss/nyt/World.xml"
];

const RTL_LANGS = new Set(["ar", "ur", "fa", "he", "ps", "ku"]);

function NewsRSS() {
  const { colors, isDark } = useTheme();
  const { selectedLanguage } = useLanguage();

  const [articles, setArticles] = useState([]);
  const [translatedTitles, setTranslatedTitles] = useState({});
  const [loading, setLoading] = useState(true);
  const [titleLabel, setTitleLabel] = useState("Muslims News");
  const [currentIndex, setCurrentIndex] = useState(0);

  // Use refs for animation values to avoid re-renders
  const animRef = useRef({ opacity: 1, translateY: 0 });
  const [, forceRender] = useState(0); // Minimal state to trigger render
  const intervalRef = useRef(null);
  const abortRef = useRef(new AbortController());

  // Memoize current article
  const currentArticle = useMemo(
    () => articles[currentIndex],
    [articles, currentIndex]
  );
  const isRTL = useMemo(
    () => RTL_LANGS.has(selectedLanguage),
    [selectedLanguage]
  );

  // ── Fetch RSS ───────────────────────────────────────────

  const fetchRSS = useCallback(async () => {
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      setLoading(true);
      const allArticles = [];

      await Promise.all(
        RSS_FEEDS.map(async (rssUrl) => {
          try {
            const response = await fetch(
              `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`,
              { signal: AbortSignal.any([controller.signal, AbortSignal.timeout(10000)]) }
            );
            const data = await response.json();
            if (response.ok && Array.isArray(data.items)) allArticles.push(...data.items);
          } catch (err) {
            if (err.name !== "AbortError")
              console.error("Feed failed:", rssUrl, err);
          }
        })
      );

      if (controller.signal.aborted) return;
      const seen = new Set();
      const unique = [];
      for (const article of allArticles) {
        if (!article?.title || !/^https:\/\//i.test(article.link) || seen.has(article.link)) continue;
        seen.add(article.link);
        unique.push(article);
      }
      setCurrentIndex(0);
      setArticles(unique);
    } catch (error) {
      if (error.name !== "AbortError") console.error(error);
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRSS();
    const interval = setInterval(fetchRSS, 5 * 60 * 1000);
    return () => {
      clearInterval(interval);
      abortRef.current.abort();
    };
  }, [fetchRSS]);

  // ── Translation ─────────────────────────────────────────

  useEffect(() => {
    let cancelled = false;

    const runTranslation = async () => {
      if (selectedLanguage === "en") {
        setTranslatedTitles({});
        setTitleLabel("Muslims News");
        return;
      }

      const translations = {};
      await Promise.all(
        articles.map(async (article) => {
          try {
            const translated = await translateText(article.title, {
              from: "en",
              to: selectedLanguage
            });
            translations[article.link] = translated;
          } catch {
            translations[article.link] = article.title;
          }
        })
      );

      if (cancelled) return;
      setTranslatedTitles(translations);

      try {
        const label = await translateText("Muslims News", {
          from: "en",
          to: selectedLanguage
        });
        if (!cancelled) setTitleLabel(label);
      } catch {
        if (!cancelled) setTitleLabel("Muslims News");
      }
    };

    if (articles.length > 0) runTranslation();
    return () => {
      cancelled = true;
    };
  }, [selectedLanguage, articles]);

  // ── Auto-rotate with optimized animation ────────────────

  useEffect(() => {
    if (articles.length <= 1) return;

    let stopped = false;
    let transition;
    const animate = (from, to, duration, onUpdate) => {
      const start = performance.now();
      const tick = (now) => {
        if (stopped) return;
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        onUpdate(from + (to - from) * eased);
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    intervalRef.current = setInterval(() => {
      // Fade out + slide up
      animate(1, 0, 250, (v) => {
        animRef.current.opacity = v;
        forceRender((n) => n + 1);
      });
      animate(0, -8, 250, (v) => {
        animRef.current.translateY = v;
        forceRender((n) => n + 1);
      });

      transition = setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % articles.length);
        animRef.current.translateY = 8;

        // Fade in + slide to center
        animate(0, 1, 250, (v) => {
          animRef.current.opacity = v;
          forceRender((n) => n + 1);
        });
        animate(8, 0, 250, (v) => {
          animRef.current.translateY = v;
          forceRender((n) => n + 1);
        });
      }, 260);
    }, 5000);

    return () => {
      stopped = true;
      clearTimeout(transition);
      clearInterval(intervalRef.current);
    };
  }, [articles.length]);

  // ── Display text ────────────────────────────────────────

  const displayTitle = useMemo(() => {
    if (!currentArticle) return "";
    const title =
      selectedLanguage === "en"
        ? currentArticle.title
        : translatedTitles[currentArticle.link] || currentArticle.title;
    return title.length > 200 ? title.substring(0, 200) + "..." : title;
  }, [currentArticle, selectedLanguage, translatedTitles]);

  const loadingText = useMemo(() => {
    return isRTL
      ? "جاري تحميل الأخبار الإسلامية..."
      : "Loading Muslim world news...";
  }, [isRTL]);

  // ── Render ──────────────────────────────────────────────

  if (!loading && !currentArticle) return null;
  if (loading) {
    return (
      <div
        className="py-3 px-5 transition-colors duration-300"
        style={{
          backgroundColor: colors.surface,
          borderBottom: `1px solid ${colors.border}`
        }}
      >
        <div className="flex flex-col items-center justify-center gap-2">
          <div
            className="h-4 w-4 animate-spin rounded-full border-2"
            style={{
              borderColor: colors.border,
              borderTopColor: colors.success
            }}
          />
          <p
            className="text-xs text-center tracking-wide"
            style={{ color: colors.tertiary }}
          >
            {loadingText}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="overflow-hidden transition-colors duration-300"
      dir={isRTL ? "rtl" : "ltr"}
      style={{
        backgroundColor: colors.surface,
        borderBottom: `1px solid ${colors.border}`
      }}
    >
      <div className="flex items-center h-14">
        {/* Title Badge */}
        <div
          className="px-4 h-full flex items-center justify-center shrink-0"
          style={{ backgroundColor: colors.success }}
        >
          <span
            className="hidden md:block text-[11px] font-bold tracking-[1.5px] uppercase leading-tight text-center"
            style={{ color: isDark ? colors.background : colors.surface }}
          >
            {isRTL ? "أخبار\nالمسلمين" : titleLabel}
          </span>
        </div>

        {/* News ticker */}
        <div className="flex-1 overflow-hidden px-2">
          <a
            href={currentArticle.link}
            target="_blank"
            rel="noreferrer"
            className="block py-3 px-2"
          >
            <span
              className="text-[18px] tracking-wide block truncate"
              style={{
                color: colors.secondary,
                opacity: animRef.current.opacity,
                transform: `translateY(${animRef.current.translateY}px)`,
                transition: "none"
              }}
            >
              {displayTitle}
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default NewsRSS;
