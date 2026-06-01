import { useState } from "react";
import Surah from "../../components/Quran/Surah";
import Verse from "../../components/Quran/Verse";
import useLanguage from "../../hooks/useLanguage";
import useQuranContext from "../../hooks/useQuranContext";
import { useParams } from "react-router-dom";
import { useEffect } from "react";
import useQuran from "../../hooks/useQuran";
import { fetchSurahByNumber } from "../../service/quran";
import Loader from "../../components/common/Loader";
import Toast from "../../components/common/Toast";
import AudioPlayer from "./Audio";
import quranThumnail from "../../assets/thumbnails/quran.jpeg";
import useInput from "../../hooks/useInput";
import AudioWrapper from "./AudioWrapper";
import { IoWarning } from "react-icons/io5";
function QuranSurah() {
  const { id } = useParams();
  const { availableEditions, allSurahList } = useQuranContext();
  const [getSurah, surahLoading] = useQuran(fetchSurahByNumber);
  const { selectedLanguage } = useLanguage();
  const [surahData, setSurahData] = useState([]);
  const [audioPath, setAudioPath] = useState(null);
  const [networkError, setNetworkError] = useState(false);
  const surahInArabic = allSurahList.find((item) => item.number == id);
  // const [value, onInputChange] = useInput();
  const [rec, setRec] = useState();
  const [value, setValue] = useState();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(record) {
    setValue(record?.id || record?.value);
  }
  async function handleAudioClick(currentVerse, surahNumber, selectedReciter) {
    try {
      setLoading(true);
      const response = await fetch(
        `https://alfurqan.online/api/v1/audio/${selectedReciter}/surah/${surahNumber}/ayah/${currentVerse}`,
      );
      if (!response.ok) {
        throw new Error("Something went wrong while fetching reciters");
      }
      const { url } = response;
      setAudioPath(url);

      // const reciters = result?.reciters;
      // setRec(reciters);
    } catch (err) {
      console.log(err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    async function getSurahData() {
      try {
        const data = await getSurah(
          id,
          selectedLanguage === "ar" ? "" : availableEditions[0]?.identifier,
        );

        setSurahData(data);
      } catch (err) {
        setNetworkError(true);
      }
    }
    getSurahData();
  }, [availableEditions, selectedLanguage, id]);

  useEffect(() => {
    async function getRec() {
      try {
        setLoading(true);
        const response = await fetch("https://alfurqan.online/api/v1/reciters");
        if (!response.ok) {
          throw new Error("Something went wrong while fetching reciters");
        }
        const result = await response.json();
        const reciters = result?.reciters;

        // onInputChange();
        setRec(reciters);
      } catch (err) {
        console.log(err);
        setError(err);
      } finally {
        setLoading(false);
      }
    }
    getRec();
  }, []);

  return (
    <div className="w-full h-fit relative inset-0">
      {surahLoading ? (
        <div className="w-full h-screen flex justify-center items-center">
          <Loader />
        </div>
      ) : networkError ? (
        <div className="w-full h-80 flex justify-center items-center">
          <div className="w-fit">
            <Toast
              theme="error"
              title="Network Error"
              msg="Error acured while fetching data, make sure connection is good and try again"
            />
          </div>
        </div>
      ) : (
        <Surah
          number={surahData?.number}
          numberOfAyahs={surahData?.numberOfAyahs}
          englishName={surahData?.englishName}
          englishNameTranslation={surahData?.englishNameTranslation}
          revelationType={surahData?.revelationType}
          name={surahData?.name}
        >
          {surahData?.ayahs?.map((item) => (
            <Verse
              selectedReciter={value || rec?.[0]?.id}
              handleAudioClick={handleAudioClick}
              key={item?.number}
              isArabic={selectedLanguage === "ar"}
              verse={item}
              surahNumber={surahData?.number}
              surah_ar={surahInArabic}
            />
          ))}
        </Surah>
      )}
      <div
        className="
    fixed bottom-0 left-0 z-50
    w-full
    border-t border-gray-800/80
    bg-black/95 backdrop-blur-md
    supports-[backdrop-filter]:bg-black/75
    shadow-[0_-8px_30px_rgba(0,0,0,0.35)]

    animate-in slide-in-from-bottom-4 fade-in
    duration-500 ease-out

    will-change-transform
  "
      >
        <AudioWrapper
          onChange={handleChange}
          value={value || rec?.[0]?.id}
          reciters={rec}
        >
          <AudioPlayer
            title={surahData?.englishName}
            audioSrc={audioPath}
            reciter={value || rec?.[0]?.id}
            thumbnail={quranThumnail}
            loading={loading}
          />
        </AudioWrapper>
      </div>
    </div>
  );
}

export default QuranSurah;
