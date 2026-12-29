import defaultText from "../assets/mock data/static_text/en.js";
import { createContext, useEffect, useState } from "react";
import useLanguage from "../hooks/useLanguage";
import { getTranslationFile } from "../utils/filter";
const staticTextContext = createContext(null);
export function StaticTextContext({ children }) {
  const { selectedLanguage } = useLanguage();
  const [translatedText, setTranslatedText] = useState(defaultText);

  useEffect(() => {
    let ignore = false;
    getTranslationFile(selectedLanguage, "static_text").then(res => {
      if (!ignore) setTranslatedText(res?.default || defaultText);
    }).catch(() => { if (!ignore) setTranslatedText(defaultText); });
    return () => { ignore = true; };
  }, [selectedLanguage]);
  return (
    <staticTextContext.Provider value={{ translatedText }}>
      {children}
    </staticTextContext.Provider>
  );
}
export default { staticTextContext, StaticTextContext };
