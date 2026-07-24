import { createContext, useState, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";

const quranContext = createContext(null);

export function QuranContext({ children }) {
  const navigate = useNavigate();

  const [allSurahList, setAllSurahList] = useState([]);
  const [supportedLanguages, setSupportedLanguages] = useState([]);
  const [availableEditions, setAvailableEditions] = useState([]);

  const handleSetAllSurahs = useCallback((allSurahs) => {
    setAllSurahList(allSurahs);
  }, []);

  const handleSurahClick = useCallback(
    (clickedSurah) => {
      if (!clickedSurah?.number) return;
      navigate(`surah/${clickedSurah.number}`);
    },
    [navigate]
  );

  const handleSupportedLanguages = useCallback((languages) => {
    setSupportedLanguages(languages);
  }, []);

  const handleSupportedEditions = useCallback((editions) => {
    setAvailableEditions(editions);
  }, []);

  const getSurahByNumber = useCallback(
    (number) => {
      if (typeof number !== "number") return null;
      return allSurahList.find((item) => item.number === number) || null;
    },
    [allSurahList]
  );

  const contextValue = useMemo(
    () => ({
      allSurahList,
      supportedLanguages,
      availableEditions,
      handleSetAllSurahs,
      handleSurahClick,
      handleSupportedLanguages,
      handleSupportedEditions,
      getSurahByNumber
    }),
    [
      allSurahList,
      supportedLanguages,
      availableEditions,
      handleSetAllSurahs,
      handleSurahClick,
      handleSupportedLanguages,
      handleSupportedEditions,
      getSurahByNumber
    ]
  );

  return (
    <quranContext.Provider value={contextValue}>
      {children}
    </quranContext.Provider>
  );
}

export default { quranContext, QuranContext };
