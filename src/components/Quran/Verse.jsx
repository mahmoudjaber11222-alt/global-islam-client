// import your language context
// import { LanguageContext } from "../context/LanguageContext";

import { useEffect, useState } from "react";
import { HiMiniSpeakerWave } from "react-icons/hi2";

import useLanguage from "../../hooks/useLanguage";
import { HiOutlineLightBulb } from "react-icons/hi2";
import TranslationBox from "./TranslationBox";
import { IoCloseCircleOutline } from "react-icons/io5";

function Verse({
  verse,
  selectedReciter,
  isArabic = false,
  surah_ar,
  surahNumber,
  handleAudioClick,
}) {
  const { selectedLanguage } = useLanguage();
  const arabicVerse = surah_ar?.ayahs?.find(
    (item) => item.number === verse.number,
  );
  const [showTranslation, setShowTranslation] = useState(false);

  // useEffect(()=>{
  //   async function getTrVerse(){
  //     try{

  //       const resp = await fetch("https://global-islam5-islam-g-5.hf.space/quran/",{
  //         method: "POST",
  //         body: JSON.stringify({ surah_number:surahNumber, ayah_number:verse?.numberInSurah,language_code:selectedLanguage }),
  //         headers: {
  //           "content-type": "application/json",
  //         },
  //       })
  //       if(!resp.ok){
  //         throw new Error("something went wrong")
  //       }
  //       const result  =await resp.json(0);
  //       console.log(result)
  //     }catch(err){
  //       console.log(err);
  //     }
  //   }
  //   getTrVerse();

  // },[surahNumber , verse?.numberInSurah , selectedLanguage]);

  return (
    <div className="py-4 border-b border-gray-200 space-y-2">
      {/* Arabic Text */}
      <p className="text-xl leading-loose text-right font-serif">
        {arabicVerse?.text.concat(` (${verse.numberInSurah})`)}
      </p>

      {/* Translation (based on global language or toggle) */}
      {!isArabic && (
        <p className="text-sm text-gray-600 leading-relaxed">
          {verse?.text?.concat(` (${verse.numberInSurah})`)}
        </p>
      )}

      {/* Actions */}
      <div className="flex items-center justify-end gap-3">
        {showTranslation ? (
          <IoCloseCircleOutline
            className="rounded-full hover:opacity-80 cursor-pointer w-5 h-5"
            onClick={() => setShowTranslation((prev) => !prev)}
          />
        ) : (
          <button
            onClick={() => setShowTranslation((prev) => !prev)}
            className={`text-xs px-3 py-1 rounded-full border border-gray-300 hover:bg-gray-100 transition`}
          >
            <HiOutlineLightBulb />
          </button>
        )}

        <button
          onClick={async () =>
            await handleAudioClick(
              verse?.numberInSurah,
              surahNumber,
              selectedReciter,
            )
          }
          className="
          hover:text-white
    inline-flex items-center justify-center
    p-2
    bg-white/80
    text-black
    border border-gray-200
    rounded-md

    transition-all duration-200 ease-in-out

    hover:bg-black
  
    

    active:scale-95

    focus:outline-none focus:ring-2 focus:ring-green-300
    cursor-pointer
  "
        >
          <HiMiniSpeakerWave className="text-[16px]" />
        </button>
      </div>
      {showTranslation && selectedLanguage !== "ar" && (
        <TranslationBox
          selectedLanguage={selectedLanguage}
          surahNumber={surahNumber}
          verseNumber={verse?.numberInSurah}
          key={surahNumber + "" + verse?.numberInSurah}
        />
      )}
    </div>
  );
}

export default Verse;
