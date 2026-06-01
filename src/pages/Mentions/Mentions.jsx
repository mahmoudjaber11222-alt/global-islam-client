import { Outlet } from "react-router";
import StyledBackground from "../../components/StyledBackground";
import Nav from "../../components/Mentions/Nav";
import SectionTitle from "../../components/common/SectionTitle";
import useLanguage from "../../hooks/useLanguage";
import Navbar from "../../components/Navbar";
import SelectInput from "../../components/common/Input/SelectInput";
import useInput from "../../hooks/useInput";
import { useEffect } from "react";
import logo from "../../assets/logo.svg";
import useStaticText from "../../hooks/useStaticText";
import BaseFooter from "../Footer";

function Mentions() {
  const { languages, handleLanguage, selectedLanguage } = useLanguage();
  const [value, handleChange] = useInput("");
  const { translatedText } = useStaticText();

  function handleLanguageChange(e) {
    handleChange(e);
    handleLanguage(e.target.value);
  }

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
      >
        {/* Animated Background */}
        <div className="absolute inset-0 -z-20">
          <StyledBackground theme="knowledgeDeepBlue" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Header */}
          <div className="mb-10">
            <SectionTitle
              theme="dark"
              align="center"
              title={translatedText?.athkar?.title}
              subtitle={translatedText?.athkar?.subtitle}
            />
          </div>

          {/* Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Sidebar */}
            <aside
              className="
                lg:col-span-4
                xl:col-span-3
                relative
              "
            >
              <div
                className="
                  sticky top-6
                  overflow-hidden
                  rounded-3xl
                  border border-white/10
                  bg-white/10
                  backdrop-blur-2xl
                  shadow-[0_8px_40px_rgba(0,0,0,0.25)]
                  transition-all duration-500
                  hover:border-cyan-400/30
                "
              >
                {/* top glow */}
                <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />

                <div
                  className="
                    h-[70vh]
                    overflow-y-auto
                    px-3 py-4
                    scrollbar-thin
                    scrollbar-thumb-cyan-500/40
                    scrollbar-track-transparent
                  "
                >
                  <Nav />
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <main
              className="
                lg:col-span-8
                xl:col-span-9
                relative
                overflow-hidden
                rounded-3xl
                border border-white/10
                bg-white/10
                backdrop-blur-2xl
                shadow-[0_8px_40px_rgba(0,0,0,0.25)]
                p-5 sm:p-8
                min-h-[70vh]
              "
            >
              {/* gradient overlay */}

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
