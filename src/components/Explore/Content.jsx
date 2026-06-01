import { memo } from "react";
import SearchableList from "../common/List/SearchableList";
import Loader from "../common/Loader";
import Toast from "../common/Toast";
import List from "../common/List/List";
import Card from "../common/Card/Card";
import useStaticText from "../../hooks/useStaticText";

const Content = memo(
  ({
    onClick,
    firstSearch,
    hadithLoading,
    networkError,
    selectedLanguage,
    hadithResult
  }) => {
    const { translatedText } = useStaticText();
    return (
      <div className="w-full min-h-75 backdrop-blur-2xl border border-white/10 rounded-2xl p-4 shadow-lg transition-all">
        {firstSearch ? (
          <div className="relative flex items-center justify-center py-24 px-4 text-center">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.04] via-transparent to-cyan-500/[0.04] blur-2xl pointer-events-none" />

            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent" />

            <h1 className="relative z-10 text-2xl sm:text-3xl md:text-5xl font-semibold tracking-tight leading-[1.3] text-transparent bg-clip-text bg-gradient-to-r from-zinc-800 via-zinc-600 to-zinc-800 dark:from-zinc-100 dark:via-zinc-300 dark:to-zinc-100 max-w-3xl">
              {translatedText?.explore?.content.heroTitle}
            </h1>
          </div>
        ) : hadithLoading ? (
          <Loader label={translatedText?.explore?.content.loading.label} />
        ) : networkError ? (
          <div className="mx-auto w-80 h-40 flex items-center justify-center">
            <Toast
              theme="error"
              title={translatedText?.explore?.content.error.title}
              msg={translatedText?.explore?.content.error.message}
            />
          </div>
        ) : hadithResult?.length === 0 ? (
          <Toast
            allowClose={false}
            title={translatedText?.explore?.content.empty.title}
          />
        ) : (
          <div className="max-h-125 overflow-auto pr-1">
            <List>
              {hadithResult?.map((item, i) => (
                <Card
                  key={item?.id || i}
                  dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
                  item={item}
                  theme={"light"}
                  footerData={item?.footerData}
                  headerMeta={item?.headerMeta}
                  headerData={item?.headerData}
                  className="h-full hover:-translate-y-1 transition-all duration-300"
                >
                  <div
                    onClick={() => {
                      onClick(item?.["headerData"]?.["ID"]);
                    }}
                    className="group dark:bg-zinc-900 p-5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden relative"
                  >
                    <div className="absolute inset-0 bg-linear-to-br from-emerald-500/0 via-emerald-500/0 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    <div className="relative z-10 mb-4">
                      <span className="inline-flex items-center rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 text-xs font-semibold px-3 py-1">
                        {translatedText?.explore?.content.card.reference} • #
                        {item?.["headerData"]?.["ID"]}
                      </span>
                    </div>

                    <p className="relative z-10 text-zinc-700 dark:text-zinc-300 leading-8 text-base line-clamp-5">
                      {item?.["content"]}
                    </p>

                    <div className="relative z-10 mt-5 flex items-center justify-between text-sm text-zinc-400 group-hover:text-emerald-500 transition-colors">
                      <span>
                        {translatedText?.explore?.content.card.readMore}
                      </span>

                      <span className="translate-x-0 group-hover:translate-x-1 transition-transform">
                        →
                      </span>
                    </div>
                  </div>
                </Card>
              ))}
            </List>
          </div>
        )}
      </div>
    );
  }
);

export default Content;
