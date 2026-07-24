import { Outlet } from "react-router";
import Nav from "../../components/Mentions/Nav";
import SectionTitle from "../../components/common/SectionTitle";
import useLanguage from "../../hooks/useLanguage";
import Navbar from "../../components/Navbar";
import SelectInput from "../../components/common/Input/SelectInput";
import useInput from "../../hooks/useInput";
import logo from "../../assets/logo.svg";
import useStaticText from "../../hooks/useStaticText";
import BaseFooter from "../Footer";
// import { useTheme } from "../../constants/theme"; // adjust path as needed
import { useTheme } from "../../context/ThemeProvider";
import { useEffect } from "react";
function Mentions() {
  const { languages, handleLanguage, selectedLanguage } = useLanguage();
  const [value, handleChange] = useInput("");
  const { translatedText } = useStaticText();
  const { colors, isDark } = useTheme();
  useEffect(() => {
    window.scroll(0, 0);
  }, []);
  function handleLanguageChange(e) {
    handleChange(e);
    handleLanguage(e.target.value);
  }

  // Glassmorphism colors derived from theme
  const glassBg = isDark
    ? `${colors.surface}80` // 50% opacity
    : `${colors.surface}90`; // slightly more opaque in light

  const glassBorder = isDark
    ? `${colors.primary}15` // ~8% opacity white
    : `${colors.primary}10`; // ~6% opacity black

  const glassHoverBorder = isDark
    ? `${colors.accent}40` // accent at 25% opacity
    : `${colors.accent}30`; // accent at 19% opacity

  const glowColor = colors.accent;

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

      <div
        dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
        className="relative min-h-screen"
        style={{ backgroundColor: colors.background }}
      >
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Header */}
          <div className="mb-10">
            <SectionTitle
              theme={isDark ? "dark" : "light"}
              align="center"
              title={translatedText?.athkar?.title}
              subtitle={translatedText?.athkar?.subtitle}
            />
          </div>

          {/* Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Sidebar */}
            <aside className="lg:col-span-4 xl:col-span-3 relative">
              <div
                className="sticky top-6 overflow-hidden rounded-3xl backdrop-blur-2xl transition-all duration-500"
                style={{
                  backgroundColor: glassBg,
                  border: `1px solid ${glassBorder}`,
                  boxShadow: isDark
                    ? "0 8px 40px rgba(0,0,0,0.35)"
                    : "0 8px 40px rgba(0,0,0,0.12)"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = glassHoverBorder;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = glassBorder;
                }}
              >
                {/* top glow */}
                <div
                  className="absolute inset-x-0 top-0 h-[2px]"
                  style={{
                    background: `linear-gradient(to right, transparent, ${glowColor}, transparent)`
                  }}
                />

                <div
                  className="h-[70vh] overflow-y-auto px-3 py-4"
                  style={{
                    scrollbarWidth: "thin",
                    scrollbarColor: `${colors.accent}66 transparent`
                  }}
                >
                  <Nav />
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <main
              className="lg:col-span-8 xl:col-span-9 relative overflow-hidden rounded-3xl backdrop-blur-2xl p-5 sm:p-8 min-h-[70vh]"
              style={{
                backgroundColor: glassBg,
                border: `1px solid ${glassBorder}`,
                boxShadow: isDark
                  ? "0 8px 40px rgba(0,0,0,0.35)"
                  : "0 8px 40px rgba(0,0,0,0.12)"
              }}
            >
              <div className="relative z-10">
                <Outlet />
              </div>
            </main>
          </div>
        </div>
        <BaseFooter />
      </div>
    </>
  );
}

export default Mentions;
