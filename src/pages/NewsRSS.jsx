import { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import { translateText } from "../service/translation";
import useLanguage from "../hooks/useLanguage";

function NewsRSS() {
  const [articles, setArticles] = useState([]);
  const [translatedTitles, setTranslatedTitles] = useState({});
  const [loading, setLoading] = useState(true);
  const { selectedLanguage } = useLanguage();
  const [titleLabel, setTitleLabel] = useState("Muslims News");
  const [translationsReady, setTranslationsReady] = useState(true);

  // FETCH ONLY
  useEffect(() => {
    const ISLAMIC_EVENTS = [
      {
        title: "Muslims worldwide preparing for Hajj season in Makkah",
        link: "#"
      },
      { title: "Ramadan community initiatives across countries", link: "#" },
      { title: "Eid celebrations and global Muslim gatherings", link: "#" },
      { title: "Islamic New Year community events worldwide", link: "#" }
    ];
    const RSS_FEEDS = [
      "https://www.aljazeera.com/xml/rss/all.xml",
      "https://feeds.bbci.co.uk/news/world/middle_east/rss.xml",
      "https://feeds.skynews.com/feeds/rss/world.xml",
      "https://rss.nytimes.com/services/xml/rss/nyt/World.xml"
    ];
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
            console.log(err);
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
              to: selectedLanguage
            });

            translations[article.link] = translated;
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
      setTranslationsReady(true);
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
      // dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
      className="bg-black text-white border-y border-yellow-500"
      style={{ height: "100px" }}
    >
      <div className="flex flex-col sm:flex-row items-stretch h-full w-full sm:w-fit gap-0 sm:gap-0">
        {/* Title Badge */}
        <div className="bg-yellow-500 text-black font-bold px-5 flex items-center justify-center shrink-0 whitespace-nowrap text-base sm:text-lg tracking-wide">
          {titleLabel}
        </div>

        {/* Marquee Container */}
        <div className="flex-1 overflow-hidden flex items-center min-w-0 py-3 sm:py-0">
          <Marquee
            pauseOnHover
            gradient={false}
            speed={45}
            className="will-change-transform"
            play={translationsReady}
            direction={selectedLanguage === "ar" ? "right" : "left"}
          >
            {articles.map((article, index) => {
              const title =
                selectedLanguage === "en"
                  ? article.title
                  : translatedTitles[article.link] || article.title;

              return (
                <a
                  dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
                  key={`${article.link}-${selectedLanguage}`}
                  href={article.link || "#"}
                  target="_blank"
                  rel="noreferrer"
                  className="
         mx-6 sm:mx-10 
         text-sm sm:text-base md:text-lg 
         leading-relaxed
         hover:text-yellow-400 
         focus-visible:outline-2 focus-visible:outline-yellow-500 focus-visible:outline-offset-2
         transition-colors duration-200
         py-2
         flex items-center justify-center gap-4
       "
                >
                  <span
                    className="bg-yellow-500 mr-2 select-none w-4 h-4 rounded-full"
                    aria-hidden="true"
                  ></span>
                  <span className="truncate max-w-[300px] sm:max-w-[400px] text-lg">
                    {title}
                  </span>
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
