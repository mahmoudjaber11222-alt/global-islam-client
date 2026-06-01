import { useEffect, useState } from "react";
import useLanguage from "../../hooks/useLanguage";
import { translateText } from "../../service/translation";

function NewsArticle({ news }) {
  const { selectedLanguage } = useLanguage();
  const [translatedTitle, setTranslatedTitle] = useState(news?.title);

  useEffect(() => {
    async function seTranslate() {
      if (news?.title) {
        const res = await translateText(news?.title, {
          from: "en",
          to: selectedLanguage
        });

        setTranslatedTitle(res);
      }
    }
    seTranslate();
  }, [selectedLanguage, news?.title]);
  return (
    <article
      dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
      className="w-full h-full px-4 sm:px-8 lg:px-14 py-6 relative overflow-hidden border shadow-2xl shadow-slate-900/70 transition-all duration-700 hover:-translate-y-1 focus-within:-translate-y-1 "
      style={{
        backgroundImage: news?.img
          ? `linear-gradient(135deg, rgba(30,41,59,0.75), rgba(15,23,42,0.7)), url(${news.img})`
          : "linear-gradient(135deg, rgba(30,41,59,0.95), rgba(15,23,42,0.9))",
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >
      <div className="absolute inset-0 bg-linear-to-b from-slate-900/85 via-slate-900/10 to-slate-950" />

      <div className="max-w-225 relative z-10 flex h-full flex-col justify-between gap-6 p-4 sm:p-8">
        <div>
          <h3 className="mt-3 text-xl md:text-4xl font-semibold text-white leading-tight drop-shadow-lg">
            {translatedTitle}
          </h3>
        </div>
      </div>
    </article>
  );
}

export default NewsArticle;
