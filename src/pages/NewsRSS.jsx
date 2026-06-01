import { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import { translateText } from "../service/translation";
import useLanguage from "../hooks/useLanguage";

function NewsRSS() {
  const [unqueKey, setUniqueKey] = useState(10);
  const [articles, setArticles] = useState([]);
  const [translatedTitles, setTranslatedTitles] = useState({});
  const [loading, setLoading] = useState(true);
  const { selectedLanguage } = useLanguage();
  const [titleLabel, setTitleLabel] = useState("Muslims News");
  const RSS_FEEDS = [
    "https://www.aljazeera.com/xml/rss/all.xml",
    "https://feeds.bbci.co.uk/news/world/middle_east/rss.xml",
    "https://feeds.skynews.com/feeds/rss/world.xml",
    "https://rss.nytimes.com/services/xml/rss/nyt/World.xml"
  ];

  const ISLAMIC_EVENTS = [
    {
      title: "Muslims worldwide preparing for Hajj season in Makkah",
      link: "#"
    },
    { title: "Ramadan community initiatives across countries", link: "#" },
    { title: "Eid celebrations and global Muslim gatherings", link: "#" },
    { title: "Islamic New Year community events worldwide", link: "#" }
  ];

  // FETCH ONLY
  useEffect(() => {
    const fetchRSS = async () => {
      try {
        setLoading(true);

        const allArticles = [];

        for (const rssUrl of RSS_FEEDS) {
          try {
            const response = await fetch(
              `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(
                rssUrl
              )}`
            );

            const data = await response.json();

            if (data.items) {
              allArticles.push(...data.items);
            }
          } catch (err) {
            console.error("Feed failed:", rssUrl);
          }
        }

        allArticles.push(...ISLAMIC_EVENTS);

        const uniqueArticles = allArticles.filter(
          (article, index, self) =>
            index === self.findIndex((a) => a.title === article.title)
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
    setUniqueKey((p) => p + 1);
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
              to: selectedLanguage // 🔥 FIX HERE
            });

            translations[article.link] = translated; // 🔥 FIX KEY
          } catch {
            translations[article.link] = article.title;
          }
        })
      );
      const label = await translateText("Muslims News", {
        from: "en",
        to: selectedLanguage
      });

      setTitleLabel(label);
      setTranslatedTitles(translations);
    };

    if (articles.length > 0) {
      runTranslation();
    }
  }, [selectedLanguage, articles]);
  if (loading) {
    return (
      <div className="bg-black text-white py-3 px-4 text-sm">
        {selectedLanguage === "ar"
          ? "جاري تحميل الأخبار الإسلامية..."
          : "Loading Muslim world news..."}
      </div>
    );
  }

  return (
    <div
      dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
      className="bg-black text-white border-y border-yellow-500"
    >
      <div className="flex items-center gap-4">
        <div className="bg-yellow-500 text-black font-bold px-4 py-3 whitespace-nowrap">
          {titleLabel}
        </div>

        <div className="flex-1 overflow-hidden">
          <Marquee key={unqueKey} pauseOnHover gradient={false} speed={40}>
            {articles.map((article, index) => {
              const title =
                selectedLanguage === "en"
                  ? article.title
                  : translatedTitles[article.link] || article.title;

              return (
                <a
                  key={index}
                  href={article.link || "#"}
                  target="_blank"
                  rel="noreferrer"
                  className="mx-8 hover:text-yellow-400 transition-colors text-sm md:text-base"
                >
                  • {title}
                </a>
              );
            })}
          </Marquee>
        </div>
      </div>
    </div>
  );
}

export default NewsRSS;
