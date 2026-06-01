import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";

import SelectInput from "../../components/common/Input/SelectInput";
import Navbar from "../../components/Navbar";
import useInput from "../../hooks/useInput";
import useLanguage from "../../hooks/useLanguage";
import useStaticText from "../../hooks/useStaticText";

import Explore from "./Explore/Explore";
import HomeOverview from "./Overview/HomeOverview";

import logo from "../../assets/logo.svg";

function Home() {
  const navigate = useNavigate();

  const { translatedText } = useStaticText();
  const { languages, handleLanguage, selectedLanguage } = useLanguage();

  const [value, handleChange] = useInput("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  function handleLanguageChange(e) {
    handleChange(e);
    handleLanguage(e.target.value);
  }

  const listItems = useMemo(
    () => [
      {
        name: translatedText?.navbar?.routes?.home,
        value: "/home"
      },
      {
        name: translatedText?.navbar?.routes?.prayers,
        value: "/prayers"
      },
      {
        name: translatedText?.navbar?.routes?.quran,
        value: "/quran"
      },
      {
        name: translatedText?.navbar?.routes?.athkar,
        value: "/mentions"
      },
      {
        name: translatedText?.navbar?.routes?.articles,
        value: "/articles",
        nestedList: [
          {
            name: translatedText?.navbar?.routes?.articlesNested
              ?.islamicHistory,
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
          }
        ]
      },
      {
        name: translatedText?.navbar?.routes?.learn,
        value: "/learn",
        nestedList: [
          {
            name: translatedText?.navbar?.routes?.learnNested?.quranTajweed,
            value: "/learn/quran"
          },
          {
            name: translatedText?.navbar?.routes?.learnNested?.arabic,
            value: "/learn/arabic"
          }
        ]
      },
      {
        name: translatedText?.navbar?.routes?.dashboard,
        value: "/signin"
      },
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
        results.push({
          name: item.name,
          path: item.value
        });
      }

      if (item?.nestedList?.length) {
        item.nestedList.forEach((nested) => {
          if (nested?.name) {
            results.push({
              name: nested.name,
              path: nested.value
            });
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

  function handleNavigate(path) {
    setSearch("");
    navigate(path);
  }

  return (
    <>
      <div className="w-full h-fit">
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
        <div className="max-w-8xl mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="relative">
              {/* Search Icon */}
              <Search
                size={20}
                className="
        absolute
        left-4
        top-1/2
        -translate-y-1/2
        text-emerald-500
        pointer-events-none
        z-10
      "
              />

              {/* Search Input */}
              <input
                dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={
                  translatedText?.contentNormal?.searchSection?.button +
                    " ..." || ""
                }
                className="
        w-full
        rounded-2xl
        border
        border-emerald-200
        bg-gradient-to-r
        from-white
        to-emerald-50
        pl-12
        pr-4
        py-4
        text-gray-800
        text-base
        font-medium
        placeholder:text-black/60
        shadow-md
        outline-none
        transition-all
        duration-300
        focus:border-emerald-500
        focus:ring-4
        focus:ring-emerald-500/20
        focus:shadow-[0_0_30px_rgba(16,185,129,0.2)]
      "
              />

              {/* Search Results */}
              {filteredResults.length > 0 && (
                <div
                  dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
                  className="
          absolute
          top-full
          left-0
          right-0
          z-50
          mt-3
          overflow-hidden
          rounded-2xl
          border
          border-emerald-100
          bg-white
          shadow-[0_20px_50px_rgba(0,0,0,0.15)]
          backdrop-blur-md
          animate-in
          fade-in
          zoom-in-95
          duration-200
        "
                >
                  <div
                    dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
                    className="
            px-4
            py-2
            text-xs
            font-semibold
            uppercase
            tracking-wider
            text-black
            bg-gradient-to-r
            from-emerald-50
            to-amber-50
            border-b
            border-emerald-100
          "
                  ></div>

                  {filteredResults.map((item) => (
                    <button
                      dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
                      key={item.path}
                      onClick={() => handleNavigate(item.path)}
                      className={`
              w-full
              px-5
              py-4
              ${selectedLanguage === "ar" ? "text-right" : "text-left"}
              font-medium
              text-gray-700
              transition-all
              duration-200
              hover:bg-gradient-to-r
              hover:from-emerald-50
              hover:to-amber-50
              hover:text-emerald-700
              hover:pl-7
              border-b
              border-gray-100
              last:border-b-0
            `}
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

        {/* Search */}

        <Explore />
      </div>
    </>
  );
}

export default Home;
