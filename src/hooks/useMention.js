import { useEffect, useState } from "react";
import { getTranslationFile } from "../utils/filter";
const DEFAULTS_LANGUAGES = ["ar", "en"];

export default function useMention(selectedLanguage, type, folderName) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState([]);
  const objectNamePre = type === "mention" ? "mentions" : "categories";
  const isSelectedLanguageDefault =
    DEFAULTS_LANGUAGES.includes(selectedLanguage);

  useEffect(() => {
    async function getMentions() {
      setLoading(true);
      const data = await getTranslationFile(
        isSelectedLanguageDefault ? "default" : selectedLanguage,
        folderName
      );

      setLoading(false);
      setData(
        isSelectedLanguageDefault
          ? data[`${objectNamePre}`]
          : data[`${objectNamePre}_${selectedLanguage}`]
      );
    }
    getMentions();
  }, [
    selectedLanguage,
    isSelectedLanguageDefault,
    objectNamePre,
    type,
    folderName
  ]);

  return [data, loading];
}
