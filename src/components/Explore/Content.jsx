import { Link } from "react-router";
import { memo } from "react";
import SearchableList from "../common/List/SearchableList";
import Loader from "../common/Loader";
import Toast from "../common/Toast";
import List from "../common/List/List";
import Card from "../common/Card/Card";
import useStaticText from "../../hooks/useStaticText";
import { useTheme } from "../../context/ThemeProvider";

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
    const { colors, isDark } = useTheme();

    return (
      <div
        className="w-full min-h-75 rounded-2xl p-4 transition-all"
        style={{
          backgroundColor: isDark
            ? `${colors.surface}40`
            : `${colors.surface}60`,
          border: isDark ? `${colors.border}20` : `${colors.border}40`,
          backdropFilter: "blur(24px)",
          boxShadow: isDark
            ? `0 10px 40px ${colors.surface}20`
            : `0 10px 40px ${colors.quaternary}08`
        }}
      >
        {firstSearch ? (
          <div className="relative flex items-center justify-center py-24 px-4 text-center">
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `radial-gradient(circle at center, ${colors.success}08, transparent)`
              }}
            />
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px"
              style={{
                background: `linear-gradient(90deg, transparent, ${colors.accent}40, transparent)`
              }}
            />
            <h1
              className="relative z-10 text-2xl sm:text-3xl md:text-5xl font-semibold tracking-tight leading-[1.3] max-w-3xl"
              style={{
                background: `linear-gradient(90deg, ${colors.primary}, ${colors.secondary}, ${colors.primary})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text"
              }}
            >
              {translatedText?.explore?.content.heroTitle}
            </h1>
          </div>
        ) : hadithLoading ? (
          <Loader label={translatedText?.explore?.content.loading.label} />
        ) : networkError ? (
          <div className="mx-auto w-full max-w-md py-6 flex flex-col items-center gap-4">
            <Toast
              theme="error"
              title={translatedText?.explore?.content.error.title}
              msg={networkError}
            />
            <Link to="/home?mode=normal" className="underline" style={{ color: colors.primary }}>
              {selectedLanguage === "ar" ? "البحث العادي بدون ذكاء اصطناعي" : "Use normal search without AI"}
            </Link>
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
                  theme={isDark ? "dark" : "light"}
                  footerData={item?.footerData}
                  headerMeta={item?.headerMeta}
                  headerData={item?.headerData}
                  className="h-full hover:-translate-y-1 transition-all duration-300"
                >
                  <div
                    onClick={() => onClick(item?.["headerData"]?.["ID"])}
                    className="group p-5 cursor-pointer overflow-hidden relative transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                    style={{
                      backgroundColor: isDark ? colors.surface : colors.surface,
                      borderRadius: "inherit"
                    }}
                  >
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                      style={{
                        background: `linear-gradient(135deg, ${colors.success}08, transparent, ${colors.accent}08)`
                      }}
                    />

                    <div className="relative z-10 mb-4">
                      <span
                        className="inline-flex items-center rounded-full text-xs font-semibold px-3 py-1"
                        style={{
                          backgroundColor: isDark
                            ? `${colors.success}20`
                            : `${colors.success}15`,
                          color: colors.successText,
                          border: isDark
                            ? `${colors.success}30`
                            : `${colors.success}20`
                        }}
                      >
                        {translatedText?.explore?.content.card.reference} • #
                        {item?.["headerData"]?.["ID"]}
                      </span>
                    </div>

                    <p
                      className="relative z-10 leading-8 text-base line-clamp-5"
                      style={{ color: colors.secondary }}
                    >
                      {item?.["content"]}
                    </p>

                    <div
                      className="relative z-10 mt-5 flex items-center justify-between text-sm transition-colors group-hover:text-emerald-500"
                      style={{ color: colors.tertiary }}
                    >
                      <span>
                        {translatedText?.explore?.content.card.readMore}
                      </span>
                      <span
                        className="translate-x-0 group-hover:translate-x-1 transition-transform"
                        style={{ color: colors.accent }}
                      >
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
