import { Link, Navigate, Outlet, useNavigate, useParams } from "react-router";
import SectionTitle from "../../components/common/SectionTitle";
import { useEffect, useState } from "react";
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
import { useTheme } from "../../context/ThemeProvider";
const avalibleLearningResources = ["quran", "arabic"];

function Learn() {
  const { languages, handleLanguage, selectedLanguage } = useLanguage();
  const [term, setTerm] = useState("");
  const [playlist, setPlaylist] = useState();
  const { colors, isDark } = useTheme();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    let active = true;
    getTranslationFile(selectedLanguage, "learn_translations")
      .then(res => { if (active) setPlaylist(res.default); })
      .catch(() => { if (active) setPlaylist(null); });
    return () => { active = false; };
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
        return playlist?.playlistTajweed?.data;
      }
      case "arabic": {
        return playlist?.playlistArabic?.data;
      }
      default: {
        return [];
      }
    }
  }

  return (
    <>
      {/* Page Wrapper */}
      <div
        className="min-h-screen flex flex-col"
        style={{ backgroundColor: colors.background, color: colors.primary }}
      >
        {/* Navbar */}
        <header
          className="w-full sticky top-0 z-50"
          style={{
            backgroundColor: colors.surface,
            borderBottom: `1px solid ${colors.border}`
          }}
        >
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
              theme={isDark ? "dark" : "light"}
            />

            {/* Grid + Custom Section */}
            <div className="flex flex-col gap-10">
              <input
                placeholder={`${translatedText?.contentNormal?.searchSection?.button}...`}
                className="w-full h-14 px-5 rounded-2xl border text-base outline-none transition-colors duration-200 focus:ring-2"
                style={{
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  color: colors.primary,
                  boxShadow: `0 0 0 2px transparent`
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = colors.accent;
                  e.currentTarget.style.boxShadow = `0 0 0 2px ${colors.accentMuted}`;
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = colors.border;
                  e.currentTarget.style.boxShadow = `0 0 0 2px transparent`;
                }}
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
                  <p className="col-span-full text-center">
                    {playlist === null ? "Lessons unavailable." : playlist === undefined ? "Loading…" : null}
                  </p>
                )}
              </div>

              <LearnCustom type={learnType} term={term} />
            </div>
          </div>
        </main>
      </div>
    </>
  );
}

export default Learn;
