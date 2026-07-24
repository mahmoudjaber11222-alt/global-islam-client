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
import { useTheme } from "../../../context/ThemeProvider";

function HomeOverview() {
  const { colors, isDark } = useTheme();
  const { translatedText } = useStaticText();
  const {
    leftSecondsUntilNext,
    loading,
    nextPrayer,
    currentPrayer,
    staticSeconds,
  } = usePrayeres();

  const navigate = useNavigate();

  // Theme-aware card styles using CSS variables
  const cardStyles = isDark
    ? "rounded-3xl border border-theme-border/30 bg-theme-surface/60 backdrop-blur-xl shadow-lg shadow-black/20"
    : "rounded-3xl border border-theme-border/50 bg-theme-surface/80 backdrop-blur-xl shadow-lg shadow-theme-quaternary/10";

  return (
    <div
      className="relative min-h-screen px-4 py-8 sm:px-6 transition-colors duration-300"
      style={{ backgroundColor: colors.background }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid gap-6 grid-cols-1 xl:grid-cols-12 auto-rows-[minmax(120px,auto)]">
          {/* NEWS / Verse + Hadith */}
          <div
            className={`xl:col-span-8 xl:row-span-3 overflow-hidden ${cardStyles}`}
          >
            <div className="px-3 sm:px-4 lg:px-6 pb-6">
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 lg:gap-6 items-stretch">
                <div className="min-w-0 flex">
                  <div className="flex-1 h-full rounded-2xl overflow-hidden border border-theme-border/20">
                    <VerseOfTheDay />
                  </div>
                </div>
                <div className="min-w-0 flex">
                  <div className="flex-1 h-full rounded-2xl overflow-hidden border border-theme-border/20">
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
                      translatedNextPrayerLabel={
                        translatedText.prayers.nextLabel
                      }
                      staticSeconds={staticSeconds}
                      currentPrayer={currentPrayer}
                      leftSeconds={leftSecondsUntilNext}
                      nextPrayer={nextPrayer}
                    />
                  </div>
                </div>
                <div className="mt-8">
                  <Button
                    onClick={() => navigate("/prayers")}
                    size="lg"
                    fullWidth
                    theme="accent"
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
                  theme="accent"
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
