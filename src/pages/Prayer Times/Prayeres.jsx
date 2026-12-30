import Retry from "../../components/common/Retry";
import { useEffect, useMemo } from "react";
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
import logo from "../../assets/logo.svg";
import useStaticText from "../../hooks/useStaticText";
import Qibla from "../../components/Qibla";
import { useTheme } from "../../context/ThemeProvider";

function Prayeres() {
  const { colors, isDark } = useTheme();
  const {
    leftSecondsUntilNext,
    loading, error, retry,
    nextPrayer,
    prayeresTimings,
    essentialMeta,
    staticSeconds
  } = usePrayeres();
  const { translatedText } = useStaticText();
  const { languages, handleLanguage, selectedLanguage } = useLanguage();
  const [value, handleChange] = useInput("");

  const dir = useMemo(
    () => (selectedLanguage === "ar" ? "rtl" : "ltr"),
    [selectedLanguage]
  );
  const isRTL = dir === "rtl";

  const handleLanguageChange = (e) => {
    handleChange(e);
    handleLanguage(e.target.value);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Theme-aware card styles (replaces hardcoded string)
  const cardStyles = useMemo(
    () => ({
      borderRadius: "1.5rem",
      border: isDark ? `${colors.border}40` : `${colors.border}50`,
      backgroundColor: isDark ? `${colors.surface}50` : `${colors.surface}70`,
      backdropFilter: "blur(24px)",
      boxShadow: isDark
        ? `0 4px 20px ${colors.surface}30`
        : `0 4px 20px ${colors.quaternary}10`
    }),
    [colors, isDark]
  );

  if (loading) return <Loader />;

  return (
    <>
      <Navbar
        logo={
          <img
            className="h-14 md:h-16 lg:h-15 w-auto object-contain transition-all duration-300 hover:scale-105"
            src={logo}
            alt="Logo"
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
        className="relative min-h-screen px-4 sm:px-6 lg:px-10 py-6 font-sans transition-colors duration-300"
        style={{ backgroundColor: colors.background }}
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
          {/* LEFT COLUMN */}
          <div className="top-6 self-start space-y-6">
            <div style={cardStyles} className="p-5 md:p-6">
              {error ? <Retry onClick={retry} /> : <NextPrayer
                translatedNextPrayerLabel={translatedText?.prayers?.nextLabel}
                staticSeconds={staticSeconds}
                nextPrayer={nextPrayer}
                leftSeconds={leftSecondsUntilNext}
              />}
            </div>

            <Qibla cardStyles={cardStyles} />
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-6">
            <div style={cardStyles} className="p-5 md:p-6">
              <PrayerList
                dir={dir}
                methodName={essentialMeta?.methodName}
                activePrayerKey={nextPrayer?.name}
                timezone={essentialMeta?.timezone}
                nextPrayerKey={nextPrayer?.name}
                prayers={prayeresTimings}
              />
            </div>

            <div
              className="flex flex-col gap-4 max-h-80 overflow-auto rounded-2xl p-4"
              style={{
                backgroundColor: isDark
                  ? `${colors.surface3}40`
                  : `${colors.surface3}60`,
                border: `1px solid ${colors.border3}`
              }}
            >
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
