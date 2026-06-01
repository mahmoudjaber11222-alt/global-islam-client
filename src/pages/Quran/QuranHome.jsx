import SectionTitle from "../../components/common/SectionTitle";
import SearchableList from "../../components/common/List/SearchableList";
import useQuranContext from "../../hooks/useQuranContext";
import useQuran from "../../hooks/useQuran";
import { useEffect } from "react";
import useLanguage from "../../hooks/useLanguage";
import { formatArabicText } from "../../utils/formater";
import Loader from "../../components/common/Loader";
import useQuranSupportedLanguages from "../../hooks/useQuranSupportedLanguages";
import useStaticText from "../../hooks/useStaticText";

import {
  getFallbackLanguage,
  isLanguageSupported
} from "../../utils/validator";

// import { QURAN_HOME_TEXTS as T } from "../../translations/quranHomeTexts";

function QuranHome() {
  const { translatedText } = useStaticText();
  const {
    allSurahList,
    handleSetAllSurahs,
    handleSurahClick,
    handleSupportedLangueges,
    handleSupportedEditions
  } = useQuranContext();

  const { selectedLanguage } = useLanguage();

  const [run, loading] = useQuran();

  const [getSupportedLanguages] = useQuranSupportedLanguages();

  const isArabic = selectedLanguage === "ar";

  useEffect(() => {
    async function f() {
      const data = await run();
      const supportedLang = await getSupportedLanguages();

      const supportedEdi = await getSupportedLanguages(
        isLanguageSupported(selectedLanguage, supportedLang)
          ? selectedLanguage
          : getFallbackLanguage()
      );

      const formattedData = data.map((item) => ({
        ...item,
        name: formatArabicText(item?.name)
      }));

      handleSupportedEditions(supportedEdi);
      handleSupportedLangueges(supportedLang);
      handleSetAllSurahs(formattedData);
    }

    f();
  }, [selectedLanguage]);

  return (
    <div className="flex flex-col gap-6 justify-center items-center">
      <div className="w-fit">
        <SectionTitle
          align="center"
          title={translatedText?.quran?.header.title}
          subtitle={translatedText?.quran?.header.subtitle}
        />
      </div>

      {loading ? (
        <Loader />
      ) : (
        <SearchableList
          onClick={handleSurahClick}
          dir={isArabic ? "rtl" : "ltr"}
          theme="light"
          canSearch={true}
          filter={{
            title: "englishName",
            content: "name",
            includeContent: true,
            includeTitles: true
          }}
          content={selectedLanguage === "ar" ? "name" : "englishName"}
          data={allSurahList}
          noResult={{
            title: translatedText?.quran?.search.noResultTitle,
            msg: translatedText?.quran?.search.noResultMessage
          }}
        />
      )}
    </div>
  );
}

export default QuranHome;
