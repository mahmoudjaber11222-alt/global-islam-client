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
      <div className="w-full h-fit">
        <Navbar
          logo={
            <img
              className="h-14 md:h-16 lg:h-15 w-auto object-contain transition-all duration-300 hover:scale-105"
              src={logo}
            />
          }
          navItems={{}}
          languageSelector={
            <SelectInput
              data={languages.map((item) => {
                return { key: item.code, label: item.name };
              })}
              value={value}
              theme="subtle"
              onChange={handleLanguageChange}
              placeholder={selectedLanguage}
            />
          }
        />
      </div>{" "}
      <div className="flex flex-col gap-12 py-12">
        <SectionTitle
          align="center"
          title={titleTexts?.title}
          subtitle={titleTexts?.subtitle}
        />

        <div>
          <div className="max-h-180 overflow-auto  max-w-350 mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 py-4">
            {data?.map((card, i) => (
              <LearnCard
                key={i}
                card={card}
                selectedLanguage={selectedLanguage}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Learn;
