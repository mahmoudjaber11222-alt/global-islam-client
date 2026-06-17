import { Link, Navigate, Outlet, useNavigate, useParams } from "react-router";
import SectionTitle from "../../components/common/SectionTitle";
import { useEffect, useState } from "react";
import logo from "../../assets/logo.svg";
import Navbar from "../../components/Navbar";
import useInput from "../../hooks/useInput";
import useLanguage from "../../hooks/useLanguage";
import SelectInput from "../../components/common/Input/SelectInput";
import Card from "../../components/common/Card/Card";
import { List } from "lucide-react";
import Badge from "../../components/common/Badge";
import LearnCard from "../../components/Learn/LearnCard";
import { getTranslationFile } from "../../utils/filter";
import useStaticText from "../../hooks/useStaticText";
import LearnCustom from "./LearnCustom";
const avalibleLearningResources = ["quran", "arabic"];
function Learn() {
  const { languages, handleLanguage, selectedLanguage } = useLanguage();
  const [playlist, setPlalist] = useState();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  useEffect(() => {
    async function seGetPlaylist() {
      const res = await getTranslationFile(
        selectedLanguage,
        "learn_translations"
      );

      setPlalist(res?.default);
      // ar , en , cs , da , de , el, es , et , fi , fr , he , hi , id , it , ja ko, lv , ms , nl , no , pl , pt , ro , ru , sv , th , tr , uk , vi , zh
    }
    seGetPlaylist();
  }, [selectedLanguage]);
  const { id: learnType } = useParams();
  const navigate = useNavigate();
  const data = getData(learnType);
  const { translatedText } = useStaticText();
  useEffect(() => {
    if (!avalibleLearningResources.includes(learnType)) {
      navigate("/");
    }
  }, [learnType, navigate]);

  const [value, handleChange] = useInput("");
  const titleTexts = getTitleTexts(learnType);
  function handleLanguageChange(e) {
    handleChange(e);
    handleLanguage(e.target.value);
  }
  function getTitleTexts(section) {
    switch (section) {
      case "quran": {
        return {
          title: translatedText?.learning?.["quran"]?.title,
          subtitle: translatedText?.learning?.["quran"]?.subtitle
        };
      }

      case "arabic": {
        return {
          title: translatedText?.learning?.["arabic"]?.title,
          subtitle: translatedText?.learning?.["arabic"]?.subtitle
        };
      }

      default: {
        return {
          title: translatedText?.learning?.["default"]?.title,
          subtitle: translatedText?.learning?.["default"]?.subtitle
        };
      }
    }
  }

  function getData(section) {
    switch (section) {
      case "quran": {
        return playlist?.playlistTajweed.data;
      }

      case "arabic": {
        return playlist?.playlistArabic.data;
      }

      default: {
        return {};
      }
    }
  }

  return (
    <>
      {/* Page Wrapper */}
      <div className="min-h-screen flex flex-col bg-white text-slate-900">
        {/* Navbar */}
        <header className="w-full border-b border-slate-100 bg-white sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Navbar
              logo={
                <img
                  className="h-12 md:h-14 w-auto object-contain transition-transform duration-200 hover:scale-105"
                  src={logo}
                  alt="Logo"
                />
              }
              navItems={{}}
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
        </header>

        {/* Main Content */}
        <main className="flex-1">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-10">
            {/* Title */}
            <SectionTitle
              align="center"
              title={titleTexts?.title}
              subtitle={titleTexts?.subtitle}
            />

            {/* Grid + Custom Section */}
            <div className="flex flex-col gap-10">
              {/* Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {data?.length ? (
                  data.map((card, i) => (
                    <LearnCard
                      key={i}
                      card={card}
                      selectedLanguage={selectedLanguage}
                    />
                  ))
                ) : (
                  <div className="col-span-full text-center text-slate-500 py-10">
                    No cards available
                  </div>
                )}
              </div>

              {/* Custom Section */}
              <LearnCustom type={learnType} />
            </div>
          </div>
        </main>
      </div>
    </>
  );
}

export default Learn;
