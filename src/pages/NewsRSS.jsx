import { useEffect, useRef, useState } from "react";
import { translateText } from "../service/translation";
import useLanguage from "../hooks/useLanguage";

function NewsRSS() {
  const [articles, setArticles] = useState([]);
  const [translatedTitles, setTranslatedTitles] = useState({});
  const [loading, setLoading] = useState(true);
  const { selectedLanguage } = useLanguage();
  const [titleLabel, setTitleLabel] = useState("Muslims News");
  const [translationsReady, setTranslationsReady] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  const opacityRef = useRef(1);
  const translateYRef = useRef(0);
  const [animState, setAnimState] = useState({ opacity: 1, translateY: 0 });

  // FETCH ONLY
  useEffect(() => {
    const ISLAMIC_EVENTS = [
      {
        title: "Muslims worldwide preparing for Hajj season in Makkah",
        link: "#",
      },
      { title: "Ramadan community initiatives across countries", link: "#" },
      { title: "Eid celebrations and global Muslim gatherings", link: "#" },
      { title: "Islamic New Year community events worldwide", link: "#" },
    ];
    const RSS_FEEDS = [
      "https://www.aljazeera.com/xml/rss/all.xml",
      "https://feeds.bbci.co.uk/news/world/middle_east/rss.xml",
      "https://feeds.skynews.com/feeds/rss/world.xml",
      "https://rss.nytimes.com/services/xml/rss/nyt/World.xml",
    ];
    const fetchRSS = async () => {
      try {
        setLoading(true);

        const allArticles = [];

        for (const rssUrl of RSS_FEEDS) {
          try {
            const response = await fetch(
              `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(
                rssUrl,
              )}`,
            );

            const data = await response.json();

            if (data.items) {
              allArticles.push(...data.items);
            }
          } catch (err) {
            console.log(err);
            console.error("Feed failed:", rssUrl);
          }
        }

        allArticles.push(...ISLAMIC_EVENTS);

        const uniqueArticles = allArticles.filter(
          (article, index, self) =>
            index === self.findIndex((a) => a.title === article.title),
        );

        setArticles(uniqueArticles);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchRSS();
    const interval = setInterval(fetchRSS, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  // TRANSLATION TRIGGERED BY selectedLanguage
  useEffect(() => {
    const runTranslation = async () => {
      setTranslationsReady(false);

      if (selectedLanguage === "en") {
        setTranslatedTitles({});
        setTitleLabel("Muslims News");
        setTranslationsReady(true);
        return;
      }

      const translations = {};

      await Promise.all(
        articles.map(async (article) => {
          try {
            const translated = await translateText(article.title, {
              from: "en",
              to: selectedLanguage,
            });

            translations[article.link] = translated;
          } catch {
            translations[article.link] = article.title;
          }
        }),
      );
      const label = await translateText("Muslims News", {
        from: "en",
        to: selectedLanguage,
      });

      setTitleLabel(label);
      setTranslatedTitles(translations);
      setTranslationsReady(true);
    };

    if (articles.length > 0) {
      runTranslation();
    }
  }, [selectedLanguage, articles]);

  // Auto-rotate news item every 5s with fade/slide animation
  useEffect(() => {
    if (articles.length <= 1) return;

    const animate = (from, to, duration, callback) => {
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic

        const val = from + (to - from) * eased;
        callback(val);

        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };
      requestAnimationFrame(step);
    };

    const interval = setInterval(() => {
      // Fade out + slide up
      animate(1, 0, 250, (v) => {
        opacityRef.current = v;
        setAnimState((s) => ({ ...s, opacity: v }));
      });
      animate(0, -8, 250, (v) => {
        translateYRef.current = v;
        setAnimState((s) => ({ ...s, translateY: v }));
      });

      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % articles.length);

        // Reset position below
        translateYRef.current = 8;
        setAnimState((s) => ({ ...s, translateY: 8 }));

        // Fade in + slide to center
        animate(0, 1, 250, (v) => {
          opacityRef.current = v;
          setAnimState((s) => ({ ...s, opacity: v }));
        });
        animate(8, 0, 250, (v) => {
          translateYRef.current = v;
          setAnimState((s) => ({ ...s, translateY: v }));
        });
      }, 260);
    }, 5000);

    return () => clearInterval(interval);
  }, [articles]);

  const loadingText =
    selectedLanguage === "ar"
      ? "جاري تحميل الأخبار الإسلامية..."
      : "Loading Muslim world news...";

  if (loading) {
    return (
      <div className="border-b border-neutral-200 bg-white py-3 px-5">
        <div className="flex flex-col items-center justify-center gap-2">
          <div className="h-4 w-4 animate-spin rounded-full border-2 border-neutral-300 border-t-emerald-500" />
          <p className="text-xs text-center tracking-wide text-neutral-400">
            {loadingText}
          </p>
        </div>
      </div>
    );
  }

  const currentArticle = articles[currentIndex];
  const displayTitle =
    selectedLanguage === "en"
      ? currentArticle?.title
      : translatedTitles[currentArticle?.link] || currentArticle?.title;

  const isRTL = selectedLanguage === "ar";

  return (
    <div
      className="border-b border-neutral-200 bg-white overflow-hidden"
      dir={isRTL ? "rtl" : "ltr"}
    >
      <div className="flex items-center h-12">
        {/* Title Badge */}
        <div className="px-4 h-full flex items-center justify-center shrink-0 bg-emerald-500">
          <span className="text-[11px] font-bold tracking-[1.5px] uppercase text-white leading-tight text-center">
            {isRTL ? "أخبار\nالمسلمين" : titleLabel}
          </span>
        </div>

        {/* Single news item with fade/slide */}
        <div className="flex-1 overflow-hidden px-2">
          <a
            href={currentArticle?.link || "#"}
            target="_blank"
            rel="noreferrer"
            className="block py-3 px-2"
          >
            <span
              className="text-[18px] tracking-wide text-neutral-600 block truncate"
              style={{
                opacity: animState.opacity,
                transform: `translateY(${animState.translateY}px)`,
                transition: "none",
              }}
            >
              {displayTitle
                ?.substring(0, 200)
                .concat(displayTitle?.length > 200 ? "..." : "")}
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default NewsRSS;
