import { useEffect, useState } from "react";
import { getTranslationFile } from "../utils/filter";
const DEFAULTS_LANGUAGES = ["ar", "en"];

export default function useMention(selectedLanguage, type, folderName) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [attempt, retry] = useState(0);
  const objectNamePre = type === "mention" ? "mentions" : "categories";
  const isSelectedLanguageDefault =
    DEFAULTS_LANGUAGES.includes(selectedLanguage);

  useEffect(() => {
    let ignore = false;
    setData([]);
    setLoading(true);
    setFailed(false);
    async function load() {
      try {
        const code = isSelectedLanguageDefault ? "default" : selectedLanguage;
        const module = await getTranslationFile(code, folderName);
        const rows = module[isSelectedLanguageDefault ? objectNamePre : objectNamePre + "_" + code];
        if (!Array.isArray(rows)) throw new Error();
        if (!ignore) setData(rows);
      } catch {
        if (!ignore) setFailed(true);
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => { ignore = true; };
  }, [attempt, selectedLanguage, folderName, isSelectedLanguageDefault, objectNamePre]);

  return [data, loading, failed, () => retry(n => n + 1)];
}
