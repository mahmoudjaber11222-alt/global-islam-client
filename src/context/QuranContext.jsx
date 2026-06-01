import { createContext } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router";
import useQuranSupportedLanguages from "../hooks/useQuranSupportedLanguages";
import useLanguage from "../hooks/useLanguage";
const quranContext = createContext(null);
export function QuranContext({ children }) {
  const navigate = useNavigate();
  // const { selectedLanguage } = useLanguage();
  const [allSurahList, setAllSurahList] = useState([]);
  const [supportedLanguages, setSupportedLanguegs] = useState([]);
  const [availableEditions, setAvailableEditions] = useState([]);

  // const [getSupportedLanguages] = useQuranSupportedLanguages(selectedLanguage);

  function handleSetAllSurahs(allSurahs) {
    setAllSurahList(allSurahs);
  }
  function handleSurahClick(clickedSurah) {
    navigate(`surah/${clickedSurah.number}`);
  }
  function handleSupportedLangueges(languages) {
    setSupportedLanguegs(languages);
  }
  function handleSupportedEditions(editions) {
    setAvailableEditions(editions);
  }
  function getSurahByNumber(number) {
    const surah = allSurahList.find((item) => item.number === number);

    return surah;
  }
  // useEffect(() => {
  //   async function f() {
  //     const supportedLang = await getSupportedLanguages();
  //     const supportedEdi = await getSupportedLanguages(selectedLanguage);

  //     handleSupportedEditions(supportedEdi);
  //     handleSupportedLangueges(supportedLang);
  //   }
  //   f();
  // }, [selectedLanguage]);
  return (
    <quranContext.Provider
      value={{
        handleSetAllSurahs,
        handleSurahClick,
        getSurahByNumber,
        handleSupportedLangueges,
        handleSupportedEditions,
        allSurahList,
        supportedLanguages,
        availableEditions
      }}
    >
      {children}
    </quranContext.Provider>
  );
}
export default { quranContext, QuranContext };
