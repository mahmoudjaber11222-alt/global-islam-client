import { useEffect, useState } from "react";
import Loader from "../common/Loader";

function TranslationBox({ surahNumber, verseNumber, selectedLanguage }) {
  const [translation, setTranslation] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function seFetchTr() {
      try {
        setLoading(true);
        const resp = await fetch(
          "https://global-islam5-islam-g-5.hf.space/quran/",
          {
            method: "POST",
            body: JSON.stringify({
              surah_number: surahNumber,
              ayah_number: verseNumber,
              language_code: selectedLanguage,
            }),
            headers: {
              "content-type": "application/json",
            },
          },
        );
        if (!resp.ok) {
          throw new Error("something went wrong");
        }
        const result = await resp.json();
        console.log(result);

        const { data } = result;
        setTranslation(data["translation-content"]);
        console.log(result);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    }
    seFetchTr();
  }, []);
  if (loading)
    return (
      <div className="mt-3 rounded-lg border border-gray-200 bg-gray-50 px-4 py-3">
        <Loader />
      </div>
    );
  return (
    <div
      className="
      mt-3
      rounded-xl
      border border-gray-200
      bg-gradient-to-b from-gray-50 to-white
      px-4 py-3

      text-sm leading-relaxed
      text-gray-700
      font-sans

      shadow-sm
      will-change-transform
      animate-[fadeIn_140ms_ease-out]
    "
    >
      {translation}
    </div>
  );
}
export default TranslationBox;
