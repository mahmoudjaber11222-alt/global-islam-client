import StyledBackground from "../../../components/StyledBackground";
import News from "../../../components/Overview/News";
import NextPrayer from "../../../components/prayeres/NextPrayer";
import AthkarContainer from "../../../components/Overview/AthkarContainer";
import useQibla from "../../../hooks/useQibla";
import Compass from "../../../components/prayeres/Compass";
import Loader from "../../../components/common/Loader";
import Toast from "../../../components/common/Toast";
import Button from "../../../components/common/Button";
import usePrayeres from "../../../hooks/usePrayeres";
import SectionTitle from "../../../components/common/SectionTitle";
import { useNavigate } from "react-router";

import useStaticText from "../../../hooks/useStaticText";
import HadithOfTheDay from "../../../components/Overview/HadithOfTheDay";
import VerseOfTheDay from "../../../components/Overview/VerseOfTheDay";
import Qibla from "../../../components/Qibla";

function HomeOverview() {
  const { translatedText } = useStaticText();

  const {
    leftSecondsUntilNext,
    loading,
    nextPrayer,
    currentPrayer,
    staticSeconds
  } = usePrayeres();

  const cardStyles =
    "rounded-3xl border border-white/20 bg-white/40 backdrop-blur-xl shadow-md";

  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen px-4 py-8 sm:px-6">
      {/* <div className="absolute inset-0 -z-10">
        <StyledBackground theme="cleanDaylight" />
      </div> */}

      <div className="max-w-7xl mx-auto">
        <div className="grid gap-6 grid-cols-1 xl:grid-cols-12 auto-rows-[minmax(120px,auto)]">
          {/* NEWS */}
          {/* NEWS */}
          <div
            className={`xl:col-span-8 xl:row-span-3 overflow-hidden ${cardStyles}`}
          >
            {/* <div className="pt-6 px-6 mb-6"></div> */}

            <div className="px-3 sm:px-4 lg:px-6 pb-6">
              {/* Equal Height + Stable Responsive Layout */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 lg:gap-6 items-stretch">
                {/* Verse */}
                <div className="min-w-0 flex">
                  <div className="flex-1 h-full rounded-2xl overflow-hidden">
                    <VerseOfTheDay />
                  </div>
                </div>

                {/* Hadith */}
                <div className="min-w-0 flex">
                  <div className="flex-1 h-full rounded-2xl overflow-hidden">
                    <HadithOfTheDay />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* NEXT PRAYER */}
          <div
            className={`xl:col-span-4 xl:row-span-3 p-5 md:p-6 flex flex-col justify-between ${cardStyles}`}
          >
            {loading ? (
              <Loader />
            ) : (
              <>
                <div>
                  <SectionTitle
                    custom={{ title: "text-3xl" }}
                    subtitle={translatedText?.home?.prayer.subtitle}
                    title={translatedText?.home?.prayer.title}
                    align="center"
                  />

                  <div className="mt-6">
                    <NextPrayer
                      staticSeconds={staticSeconds}
                      currentPrayer={currentPrayer}
                      leftSeconds={leftSecondsUntilNext}
                      nextPrayer={nextPrayer}
                      translatedNextPrayerLabel={
                        translatedText?.home?.prayer.nextPrayerLabel
                      }
                    />
                  </div>
                </div>

                <div className="mt-8">
                  <Button
                    onClick={() => navigate("/prayers")}
                    size="lg"
                    fullWidth
                    theme="primary"
                  >
                    {translatedText?.home?.prayer.button}
                  </Button>
                </div>
              </>
            )}
          </div>

          {/* ATHKAR */}
          <div
            className={`xl:col-span-8 p-5 md:p-6 flex items-center ${cardStyles}`}
          >
            <div className="w-full">
              <SectionTitle
                custom={{ title: "text-3xl" }}
                subtitle={translatedText?.home?.athkar.subtitle}
                title={translatedText?.home?.athkar.title}
                align="center"
              />

              <div className="mt-5">
                <AthkarContainer />

                <Button
                  onClick={() => navigate("/mentions")}
                  size="lg"
                  fullWidth
                  theme="primary"
                >
                  {translatedText?.home?.athkar.button}
                </Button>
              </div>
            </div>
          </div>

          {/* QIBLA */}
          <Qibla cardStyles={cardStyles} />
        </div>
      </div>
    </div>
  );
}

export default HomeOverview;
