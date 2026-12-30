import StyledBackground from "../../../components/StyledBackground";
import News from "../../../components/Overview/News";
import NextPrayer from "../../../components/prayeres/NextPrayer";
import AthkarContainer from "../../../components/Overview/AthkarContainer";
import useQibla from "../../../hooks/useQibla";

import Compass from "../../../components/prayeres/Compass";
import { GiCompass } from "react-icons/gi";
import { BsFillPatchQuestionFill } from "react-icons/bs";
import { TbLanguageKatakana } from "react-icons/tb";

import Loader from "../../../components/common/Loader";
import { SiArkecosystem } from "react-icons/si";

import Toast from "../../../components/common/Toast";
import { FaBookQuran } from "react-icons/fa6";

import Button from "../../../components/common/Button";
import usePrayeres from "../../../hooks/usePrayeres";
import SectionTitle from "../../../components/common/SectionTitle";
import { useNavigate } from "react-router";
import useStaticText from "../../../hooks/useStaticText";
import HadithOfTheDay from "../../../components/Overview/HadithOfTheDay";
import VerseOfTheDay from "../../../components/Overview/VerseOfTheDay";
import Qibla from "../../../components/Qibla";
import { useTheme } from "../../../context/ThemeProvider";
import HomeItem from "../../../components/Home/HomeItem";
import { FaBook, FaQuran } from "react-icons/fa";
import ArticlesCarousel from "../../../components/Home/ArticlesCarousel";
import useLanguage from "../../../hooks/useLanguage";

function HomeOverview() {
  const { colors, isDark } = useTheme();
  const { translatedText } = useStaticText();
  const { selectedLanguage } = useLanguage();
  // const {
  //   leftSecondsUntilNext,
  //   loading,
  //   nextPrayer,
  //   currentPrayer,
  //   staticSeconds
  // } = usePrayeres();

  const navigate = useNavigate();

  // Theme-aware card styles using CSS variables
  const cardStyles = isDark
    ? "rounded-3xl  bg-theme-surface/60 backdrop-blur-xl shadow-lg shadow-black/20"
    : "rounded-3xl  bg-theme-surface/80 backdrop-blur-xl shadow-lg shadow-theme-quaternary/10";

  if (true)
    return (
      <>
        <div className=" py-6 w-full h-full md:px-16 flex flex-col gap-12">
          <div
            style={{ direction: selectedLanguage === "ar" ? "rtl" : "ltr" }}
            className="w-full h-full grid grid-cols-1 grid-rows-1 md:grid-cols-4 md:grid-rows-2 gap-4 "
          >
            <div className="w-full lg:col-span-2 ">
              <ArticlesCarousel />
            </div>
            <HomeItem
              to={"/quran"}
              description={translatedText?.quran?.header?.subtitle}
              title={translatedText?.quran?.header?.title}
              icon={<FaBookQuran />}
            />
            <HomeItem
              onClick={() => {
                setTimeout(() => {
                  window.scrollBy({
                    top: 700,
                    behavior: "smooth"
                  });
                }, 500);
              }}
              to={"/prayers"}
              description={translatedText?.home?.qibla.subtitle}
              title={translatedText?.home?.qibla.title}
              icon={<GiCompass />}
            />

            <HomeItem
              to="/home?mode=normal#hadith-search"
              title={translatedText?.explore?.header?.title}
              description={translatedText?.explore?.header?.subtitle}
              icon={<FaBook />}
              onClick={() => {
                document.getElementById("hadith-search")?.scrollIntoView({
                  behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
                });
              }}
            />

            <HomeItem
              featured
              to={"/global-islam-ai"}
              // description={translatedText?.home?.qibla.subtitle}
              title={translatedText?.ai?.header.title}
              icon={<SiArkecosystem />}
            />

            <HomeItem
              featured
              to={"/religion-comparison"}
              // description={translatedText?.home?.qibla.subtitle}
              title={translatedText?.compareRelg?.mainTitle}
              icon={<BsFillPatchQuestionFill />}
            />
            <div className="lg:col-span-1 md:col-span-2 flex gap-4 px-4 py-2">
              <HomeItem
                to={"/learn/quran"}
                icon={<FaQuran />}
                title={
                  translatedText?.navbar?.routes?.learnNested?.quranTajweed
                }
              />
              <HomeItem
                to={"/learn/arabic"}
                title={translatedText?.navbar?.routes?.learnNested?.arabic}
                icon={<TbLanguageKatakana />}
              />
            </div>
          </div>
          {/* <div className="">
            <div className="w-fit">
              <div className="mt-5">
                <AthkarContainer />
                <Button
                  onClick={() => navigate("/mentions")}
                  size="lg"
                  fullWidth
                  theme="accent"
                >
                  {translatedText?.home?.athkar.button}
                </Button>
              </div>
            </div>
          </div> */}
        </div>
      </>
    );
  // return (
  //   <div
  //     className="relative min-h-screen px-4 py-8 sm:px-6 transition-colors duration-300"
  //     style={{ backgroundColor: colors.background }}
  //   >
  //     <div className="max-w-7xl mx-auto">
  //       <div className="grid gap-6 grid-cols-1 xl:grid-cols-12 auto-rows-[minmax(120px,auto)]">
  //         {/* NEWS / Verse + Hadith */}
  //         <div
  //           className={`xl:col-span-8 xl:row-span-3 overflow-hidden ${cardStyles}`}
  //         >
  //           <div className="px-3 sm:px-4 lg:px-6 pb-6">
  //             <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 lg:gap-6 items-stretch">
  //               <div className="min-w-0 flex">
  //                 <div className="flex-1 h-full rounded-2xl overflow-hidden ">
  //                   <VerseOfTheDay />
  //                 </div>
  //               </div>
  //               <div className="min-w-0 flex">
  //                 <div className="flex-1 h-full rounded-2xl overflow-hidden ">
  //                   <HadithOfTheDay />
  //                 </div>
  //               </div>
  //             </div>
  //           </div>
  //         </div>

  //         {/* NEXT PRAYER */}
  //         <div
  //           className={`xl:col-span-4 xl:row-span-3 p-5 md:p-6 flex flex-col justify-between ${cardStyles}`}
  //         >
  //           {loading ? (
  //             <Loader />
  //           ) : (
  //             <>
  //               <div>
  //                 <SectionTitle
  //                   custom={{ title: "text-3xl" }}
  //                   subtitle={translatedText?.home?.prayer.subtitle}
  //                   title={translatedText?.home?.prayer.title}
  //                   align="center"
  //                 />
  //                 <div className="mt-6">
  //                   <NextPrayer
  //                     translatedNextPrayerLabel={
  //                       translatedText.prayers.nextLabel
  //                     }
  //                     staticSeconds={staticSeconds}
  //                     currentPrayer={currentPrayer}
  //                     leftSeconds={leftSecondsUntilNext}
  //                     nextPrayer={nextPrayer}
  //                   />
  //                 </div>
  //               </div>
  //               <div className="mt-8">
  //                 <Button
  //                   onClick={() => navigate("/prayers")}
  //                   size="lg"
  //                   fullWidth
  //                   theme="accent"
  //                 >
  //                   {translatedText?.home?.prayer.button}
  //                 </Button>
  //               </div>
  //             </>
  //           )}
  //         </div>

  //         {/* ATHKAR */}
  //         <div
  //           className={`xl:col-span-8 p-5 md:p-6 flex items-center ${cardStyles}`}
  //         >
  //           <div className="w-full">
  //             <SectionTitle
  //               custom={{ title: "text-3xl" }}
  //               subtitle={translatedText?.home?.athkar.subtitle}
  //               title={translatedText?.home?.athkar.title}
  //               align="center"
  //             />
  //             <div className="mt-5">
  //               <AthkarContainer />
  //               <Button
  //                 onClick={() => navigate("/mentions")}
  //                 size="lg"
  //                 fullWidth
  //                 theme="accent"
  //               >
  //                 {translatedText?.home?.athkar.button}
  //               </Button>
  //             </div>
  //           </div>
  //         </div>

  //         {/* QIBLA */}
  //         <Qibla cardStyles={cardStyles} />
  //       </div>
  //     </div>
  //   </div>
  // );
}

export default HomeOverview;
