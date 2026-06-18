import { Link, Navigate, Outlet, useNavigate, useParams } from "react-router";
import SectionTitle from "../../components/common/SectionTitle";
import { useEffect, useMemo, useState } from "react";
import { FiSearch } from "react-icons/fi";
import { CiWarning } from "react-icons/ci";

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
  const [term, setTerm] = useState("");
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
  const filteredData = data?.filter(
    (item) =>
      item?.title?.toLowerCase()?.includes(term?.toLowerCase()) ||
      item?.content?.toLowerCase()?.includes(term?.toLowerCase()) ||
      !term
  );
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
              <input
                placeholder={`${translatedText?.contentNormal?.searchSection?.button}...`}
                className="
    w-full
  
    h-14
    px-5
    rounded-2xl
    border border-slate-300
    bg-white
    text-slate-800
    placeholder:text-slate-400
    text-base
    outline-none
    transition-colors
    duration-200
    focus:border-slate-900
    focus:ring-2
    focus:ring-slate-200
  "
                onChange={(e) => setTerm(e.target.value)}
                value={term}
              />
              {/* Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {filteredData?.length ? (
                  filteredData.map((card, i) => (
                    <LearnCard
                      key={i}
                      card={card}
                      selectedLanguage={selectedLanguage}
                    />
                  ))
                ) : (
                  <div className="col-span-full flex flex-col items-center justify-center py-20">
                    <div className="relative flex items-center justify-center">
                      {/* soft yellow glow */}
                      <div className="absolute h-24 w-24 rounded-full bg-yellow-400/20 blur-2xl" />

                      {/* icon container */}
                      <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-yellow-500/30 bg-yellow-400/10">
                        <CiWarning className="h-11 w-11 text-yellow-500" />
                      </div>
                    </div>

                    {/* subtle indicator */}
                    <div className="mt-6 flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-yellow-500/60 animate-pulse" />
                      <span className="h-1.5 w-1.5 rounded-full bg-yellow-500/60 animate-pulse delay-150" />
                      <span className="h-1.5 w-1.5 rounded-full bg-yellow-500/60 animate-pulse delay-300" />
                    </div>
                  </div>
                )}
              </div>

              {/* Custom Section */}
            </div>
          </div>
        </main>
      </div>
    </>
  );
}

export default Learn;
