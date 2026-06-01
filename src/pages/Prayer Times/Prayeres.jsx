import NextPrayer from "../../components/prayeres/NextPrayer";
import Loader from "../../components/common/Loader";
import Toast from "../../components/common/Toast";
import SectionTitle from "../../components/common/SectionTitle";
import Navbar from "../../components/Navbar";
import usePrayeres from "../../hooks/usePrayeres";
import PrayerList from "../../components/prayeres/PrayerList";
import SelectInput from "../../components/common/Input/SelectInput";
import useLanguage from "../../hooks/useLanguage";
import useInput from "../../hooks/useInput";
import { IoWarning } from "react-icons/io5";
import Compass from "../../components/prayeres/Compass";
import logo from "../../assets/logo.svg";
import useStaticText from "../../hooks/useStaticText";
import Button from "../../components/common/Button";
import { useEffect } from "react";
import Qibla from "../../components/Qibla";
const cardStyles =
  "rounded-3xl border border-white/20 bg-white/40 backdrop-blur-xl shadow-md";

function Prayeres() {
  const {
    leftSecondsUntilNext,
    loading,
    nextPrayer,
    prayeresTimings,
    essentialMeta,
    staticSeconds
  } = usePrayeres();
  const { translatedText } = useStaticText();
  const { languages, handleLanguage, selectedLanguage } = useLanguage();
  const [value, handleChange] = useInput("");
  const dir = selectedLanguage === "ar" ? "rtl" : "ltr";

  function handleLanguageChange(e) {
    handleChange(e);

    handleLanguage(e.target.value);
  }
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  if (loading) return <Loader />;

  return (
    <>
      <Navbar
        logo={
          <img
            className="h-14 md:h-16 lg:h-15 w-auto object-contain transition-all duration-300 hover:scale-105"
            src={logo}
          />
        }
        languageSelector={
          <SelectInput
            data={languages.map((item) => ({
              key: item.code,
              label: item.name
            }))}
            value={value}
            theme="subtle"
            onChange={handleLanguageChange}
            placeholder={selectedLanguage}
          />
        }
      />

      <main
        dir={dir}
        className="relative min-h-screen px-4 sm:px-6 lg:px-10 py-6 font-sans"
      >
        {/* Header */}
        <div className="w-full h-fit mb-8">
          <SectionTitle
            align="center"
            subtitle={translatedText?.prayers?.header.subtitle}
            title={translatedText?.prayers?.header.title}
          />
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-[420px_1fr] gap-6 items-start">
          {/* LEFT */}
          <div className="top-6 self-start">
            <NextPrayer
              translatedNextPrayerLabel={translatedText?.prayers?.nextLabel}
              staticSeconds={staticSeconds}
              nextPrayer={nextPrayer}
              leftSeconds={leftSecondsUntilNext}
            />

            <Qibla cardStyles={cardStyles} />
          </div>

          {/* RIGHT */}
          <div>
            <PrayerList
              dir={dir}
              methodName={essentialMeta?.methodName}
              activePrayerKey={nextPrayer?.name}
              timezone={essentialMeta?.timezone}
              nextPrayerKey={nextPrayer?.name}
              prayers={prayeresTimings}
            />

            <div className="flex flex-col gap-4 max-h-80 overflow-auto">
              <Toast
                icon={IoWarning}
                theme="warning"
                msg={translatedText?.prayers?.list.warning}
              />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default Prayeres;
