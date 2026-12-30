import { useEffect, useMemo, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";

import SelectInput from "../../components/common/Input/SelectInput";
import Navbar from "../../components/Navbar";
import useInput from "../../hooks/useInput";
import useLanguage from "../../hooks/useLanguage";
import useStaticText from "../../hooks/useStaticText";
import { useTheme } from "../../context/ThemeProvider";

import Explore from "./Explore/Explore";
import HomeOverview from "./Overview/HomeOverview";

import logo from "../../assets/logo.svg";

function Home({ onThemeToggle }) {
  const navigate = useNavigate();
  const { colors, isDark } = useTheme();
  const { translatedText } = useStaticText();
  const { languages, handleLanguage, selectedLanguage } = useLanguage();

  const [value, handleChange] = useInput("");
  const [search, setSearch] = useState("");

  const isRTL = useMemo(() => selectedLanguage === "ar", [selectedLanguage]);

  useEffect(() => {
    const mode = new URLSearchParams(window.location.search).get("mode");
    if (mode !== "normal" && mode !== "advanced") {
      window.scrollTo(0, 0);
      return;
    }
    const frame = requestAnimationFrame(() => document.getElementById("hadith-search")?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, []);

  const handleLanguageChange = useCallback(
    (e) => {
      handleChange(e);
      handleLanguage(e.target.value);
    },
    [handleChange, handleLanguage]
  );

  const listItems = useMemo(
    () => [
      { name: translatedText?.navbar?.routes?.home, value: "/home" },
      { name: translatedText?.navbar?.routes?.prayers, value: "/prayers" },
      { name: translatedText?.navbar?.routes?.quran, value: "/quran" },
      { name: translatedText?.navbar?.routes?.athkar, value: "/mentions" },
      {
        name: translatedText?.navbar?.routes?.articlesNested?.islamicHistory,
        value: "/article/article-islamic-history-001"
      },
      {
        name: translatedText?.navbar?.routes?.articlesNested?.prayerInIslam,
        value: "/article/article-salat-how-to-pray-001"
      },
      {
        name: translatedText?.navbar?.routes?.articlesNested?.womenInIslam,
        value: "/article/article-woman-islam-001"
      },
      {
        name: translatedText?.navbar?.routes?.articlesNested?.purification,
        value: "/article/article-tahara-wudu-002"
      },
      {
        name: translatedText?.navbar?.routes?.learnNested?.quranTajweed,
        value: "/learn/quran"
      },
      {
        name: translatedText?.navbar?.routes?.learnNested?.arabic,
        value: "/learn/arabic"
      },
      { name: translatedText?.navbar?.routes?.dashboard, value: "/signin" },
      {
        name: translatedText?.compareRelg?.staticText?.navbar,
        value: "/religion-comparison"
      },
      {
        name: translatedText?.navbar?.routes?.aiAssistant,
        value: "/global-islam-ai"
      }
    ],
    [translatedText]
  );

  const searchableItems = useMemo(() => {
    const results = [];
    listItems.forEach((item) => {
      if (item?.name) {
        results.push({ name: item.name, path: item.value });
      }
      if (item?.nestedList?.length) {
        item.nestedList.forEach((nested) => {
          if (nested?.name) {
            results.push({ name: nested.name, path: nested.value });
          }
        });
      }
    });
    return results;
  }, [listItems]);

  const filteredResults = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return [];
    return searchableItems.filter((item) =>
      item.name?.toLowerCase().includes(query)
    );
  }, [search, searchableItems]);

  const handleNavigate = useCallback(
    (path) => {
      setSearch("");
      navigate(path);
    },
    [navigate]
  );

  if (true) {
    return (
      <div>
        <div className="w-full h-fit bg-black">
          <Navbar onThemeToggle={onThemeToggle}
            logo={
              <img
                className="h-14 md:h-16 lg:h-15 w-auto object-contain transition-all duration-300 hover:scale-105"
                src={logo}
                alt="Logo"
              />
            }
            languageSelector={
              <SelectInput
                data={languages.map((item) => ({
                  key: item.code,
                  label: item.name
                }))}
                value={value}
                theme="subtle"
                onChange={handleLanguageChange}
                placeholder={selectedLanguage}
              />
            }
          />
        </div>
        <div className="w-full h-fit sm:px-4 md:px-8">
          <HomeOverview />
        </div>
        <Explore />
      </div>
    );
  }

  return (
    <>
      <div className="w-full h-fit bg-black">
        <Navbar
          logo={
            <img
              className="h-14 md:h-16 lg:h-15 w-auto object-contain transition-all duration-300 hover:scale-105"
              src={logo}
              alt="Logo"
            />
          }
          languageSelector={
            <SelectInput
              data={languages.map((item) => ({
                key: item.code,
                label: item.name
              }))}
              value={value}
              theme="subtle"
              onChange={handleLanguageChange}
              placeholder={selectedLanguage}
            />
          }
        />
      </div>

      <div className="w-full h-fit">
        <div
          className="max-w-8xl mx-auto px-4 py-8"
          style={{ backgroundColor: colors.background }}
        >
          <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="relative">
              {/* Search Icon */}
              <Search
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none z-10"
                style={{ color: colors.accent }}
              />

              {/* Search Input */}
              <input
                dir={isRTL ? "rtl" : "ltr"}
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={
                  translatedText?.contentNormal?.searchSection?.button +
                    " ..." || ""
                }
                className="w-full rounded-2xl border pl-12 pr-4 py-4 text-base font-medium outline-none transition-all duration-300"
                style={{
                  backgroundColor: colors.surface,
                  borderColor: isDark
                    ? `${colors.accent}40`
                    : `${colors.accent}30`,
                  color: colors.primary,
                  boxShadow: isDark
                    ? `0 4px 20px ${colors.surface}30`
                    : `0 4px 20px ${colors.quaternary}10`
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = colors.accent;
                  e.currentTarget.style.boxShadow = `0 0 0 4px ${colors.accent}20, 0 0 30px ${colors.accent}20`;
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = isDark
                    ? `${colors.accent}40`
                    : `${colors.accent}30`;
                  e.currentTarget.style.boxShadow = isDark
                    ? `0 4px 20px ${colors.surface}30`
                    : `0 4px 20px ${colors.quaternary}10`;
                }}
              />

              {/* Search Results */}
              {filteredResults.length > 0 && (
                <div
                  dir={isRTL ? "rtl" : "ltr"}
                  className="absolute top-full left-0 right-0 z-50 mt-3 overflow-hidden rounded-2xl backdrop-blur-md animate-in fade-in zoom-in-95 duration-200"
                  style={{
                    backgroundColor: `${colors.surface}f2`,
                    border: `1px solid ${colors.border}`,
                    boxShadow: `0 20px 50px ${colors.surface}40`
                  }}
                >
                  {/* Results Header */}
                  <div
                    dir={isRTL ? "rtl" : "ltr"}
                    className="px-4 py-2 text-xs font-semibold uppercase tracking-wider border-b"
                    style={{
                      color: colors.accent,
                      backgroundColor: isDark
                        ? `${colors.accent}10`
                        : `${colors.accent}08`,
                      borderColor: colors.border
                    }}
                  >
                    {translatedText?.contentNormal?.searchSection?.results ||
                      "Results"}
                  </div>

                  {filteredResults.map((item) => (
                    <button
                      dir={isRTL ? "rtl" : "ltr"}
                      key={item.path}
                      onClick={() => handleNavigate(item.path)}
                      className={`w-full px-5 py-4 font-medium transition-all duration-200 border-b last:border-b-0 ${isRTL ? "text-right" : "text-left"}`}
                      style={{
                        color: colors.secondary,
                        borderColor: `${colors.border}60`
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = `${colors.accent}10`;
                        e.currentTarget.style.color = colors.accent;
                        e.currentTarget.style.paddingLeft = isRTL
                          ? undefined
                          : "28px";
                        e.currentTarget.style.paddingRight = isRTL
                          ? "28px"
                          : undefined;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = "transparent";
                        e.currentTarget.style.color = colors.secondary;
                        e.currentTarget.style.paddingLeft = isRTL
                          ? undefined
                          : "20px";
                        e.currentTarget.style.paddingRight = isRTL
                          ? "20px"
                          : undefined;
                      }}
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <HomeOverview />
        <Explore />
      </div>
    </>
  );
}

export default Home;
