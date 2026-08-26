import { useEffect, useRef, useState } from "react";
import { IoSend } from "react-icons/io5";
import { PiSparkleFill } from "react-icons/pi";

import Footer from "../../components/GlobalIslamAI/Footer";
import AnswerBox from "../../components/GlobalIslamAI/AnswerBox";
import Resources from "../../components/GlobalIslamAI/Resources";
import logo from "../../assets/logo.svg";
import { getLocationInfo } from "../../service/location";
import Loader from "../../components/common/Loader";
import Toast from "../../components/common/Toast";

import useLanguage from "../../hooks/useLanguage";
import { translateText } from "../../service/translation";

import useStaticText from "../../hooks/useStaticText";
import useInput from "../../hooks/useInput";

import Navbar from "../../components/Navbar";
import { FaMicrophone } from "react-icons/fa";

import SelectInput from "../../components/common/Input/SelectInput";
import { useTheme } from "../../context/ThemeProvider";
import TextToSpeech from "./SpeechToText";
import SpeechToText from "./SpeechToText";
function GIAI() {
  const { selectedLanguage, languages, handleLanguage } = useLanguage();
  const { colors, isDark } = useTheme();

  const [loading, setLoading] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [resources, setResources] = useState([]);
  const [ip, setIp] = useState(null);
  const recognitionRef = useRef(null);
  const { translatedText } = useStaticText();
  const [value, handleChange] = useInput("");

  const disabled = loading || !searchValue.trim();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    async function getUserLocation() {
      try {
        const data = await getLocationInfo();
        if (data?.ip) {
          setIp(data.ip);
        }
      } catch (err) {
        console.log(err);
      }
    }
    getUserLocation();
  }, []);

  useEffect(() => {
    if (!searchValue.trim()) {
      setError("");
      setAnswer("");
      setResources([]);
    }
  }, [searchValue]);

  function handleSuggestionClick(text) {
    setSearchValue(text);
  }

  async function handleSubmit() {
    if (!searchValue.trim()) return;

    try {
      setLoading(true);
      setError("");
      setAnswer("");
      setResources([]);

      let translatedValue = "";

      if (selectedLanguage !== "en") {
        translatedValue = await translateText(searchValue, {
          from: selectedLanguage,
          to: "en"
        });
      }

      const response = await fetch(
        "https://global-islam5-islam-g-5.hf.space/fatwa/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            query: `[${selectedLanguage}][${translatedValue || searchValue}]`,
            user_ip: ip
          })
        }
      );

      const result = await response.json();

      if (!response.ok) {
        setError(result?.detail || translatedText?.ai?.error.message);
        return;
      }

      const { data } = result;
      setAnswer(data?.text || "");

      if (data?.text?.length > 350) {
        setResources(data?.resources || []);
      }
    } catch {
      setError(translatedText?.ai?.error.message);
    } finally {
      setLoading(false);
    }
  }

  function handleLanguageChange(e) {
    handleChange(e);
    handleLanguage(e.target.value);
  }

  // Dynamic styles
  const pageBg = colors.background;
  const cardBg = colors.surface;
  const cardBorder = colors.border;
  const cardBorderHover = colors.border2;
  const textPrimary = colors.primary;
  const textSecondary = colors.secondary;
  const textMuted = colors.tertiary;
  const inputBg = colors.surface;
  const inputBorder = colors.border;
  const inputBorderFocus = colors.accent;
  const inputRingFocus = colors.accentMuted;
  const sendBtnBg = isDark ? colors.accent : colors.primary;
  const sendBtnText = isDark ? colors.background : colors.surface;
  const sendBtnHover = isDark ? colors.accent : colors.secondary;
  const disabledBg = colors.surface2;
  const disabledText = colors.quaternary;
  const errorBg = isDark ? colors.surface6 : "rgba(184,48,48,0.08)";
  const errorBorder = isDark ? colors.border5 : "rgba(184,48,48,0.20)";
  const suggestionBg = colors.surface;
  const suggestionBorder = colors.border;
  const suggestionHoverBg = colors.surface2;
  const suggestionHoverBorder = colors.border2;
  const skeletonBg = colors.surface2;
  const gradientFrom = colors.background;

  // if (true) {
  //   return (
  //     <div className="w-full h-full">
  //       <TextToSpeech />;
  //     </div>
  //   );
  // }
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
            data={languages.map((i) => ({
              key: i.code,
              label: i.name
            }))}
            value={value}
            theme="subtle"
            onChange={handleLanguageChange}
            placeholder={selectedLanguage}
          />
        }
      />

      <div
        className="min-h-screen flex flex-col"
        style={{ backgroundColor: pageBg, color: textPrimary }}
      >
        {/* MAIN */}
        <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 pt-24 pb-40 flex flex-col">
          {/* HEADER */}
          <div className="w-full max-w-2xl mx-auto text-center mb-14">
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium mb-5"
              style={{
                backgroundColor: cardBg,
                borderColor: cardBorder,
                color: textMuted
              }}
            >
              <PiSparkleFill style={{ color: textMuted }} size={14} />
              <span>AI Assistant</span>
            </div>

            <h1
              className="text-3xl sm:text-4xl font-semibold tracking-tight"
              style={{ color: textPrimary }}
            >
              {translatedText?.ai?.header.title}
            </h1>

            {!answer && (
              <p
                className="mt-4 text-sm sm:text-base leading-relaxed max-w-xl mx-auto"
                style={{ color: textMuted }}
              >
                {translatedText?.ai?.header.subtitle}
              </p>
            )}
          </div>

          {/* CONTENT */}
          <div className="flex-1 flex flex-col">
            {loading ? (
              <div className="flex-1 flex items-center justify-center">
                <div
                  className="w-full max-w-2xl rounded-3xl border px-6 py-8 shadow-sm"
                  style={{ backgroundColor: cardBg, borderColor: cardBorder }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex gap-1">
                      {[0, 120, 240].map((delay) => (
                        <span
                          key={delay}
                          className="w-2 h-2 rounded-full animate-bounce"
                          style={{
                            backgroundColor: textMuted,
                            animationDelay: `${delay}ms`
                          }}
                        />
                      ))}
                    </div>

                    <span className="text-sm" style={{ color: textMuted }}>
                      {translatedText?.ai?.loading.label}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {["100%", "92%", "85%", "70%"].map((width, i) => (
                      <div
                        key={i}
                        className="h-4 rounded-full animate-pulse"
                        style={{ backgroundColor: skeletonBg, width }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ) : error ? (
              <div className="w-full max-w-2xl mx-auto">
                <div
                  className="rounded-2xl border p-4"
                  style={{ backgroundColor: errorBg, borderColor: errorBorder }}
                >
                  <Toast
                    theme="error"
                    title={translatedText?.ai?.error.title}
                    msg={error}
                  />
                </div>
              </div>
            ) : answer ? (
              <div className="w-full max-w-3xl mx-auto space-y-6 animate-in fade-in duration-300">
                {/* ANSWER */}
                <div
                  className="rounded-[28px] border shadow-sm overflow-hidden"
                  style={{ backgroundColor: cardBg, borderColor: cardBorder }}
                >
                  <div className="px-6 sm:px-8 py-7">
                    <AnswerBox
                      dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
                      answer={answer}
                    />
                  </div>
                </div>

                {/* SOURCES */}
                {!!resources?.length && (
                  <div
                    className="rounded-[28px] border shadow-sm overflow-hidden"
                    style={{ backgroundColor: cardBg, borderColor: cardBorder }}
                  >
                    <div
                      className="px-6 py-5 border-b"
                      style={{ borderColor: colors.surface2 }}
                    >
                      <h2
                        className="text-sm font-semibold tracking-tight"
                        style={{ color: textPrimary }}
                      >
                        Sources
                      </h2>
                      <p className="mt-1 text-xs" style={{ color: textMuted }}>
                        Research & references used in this answer
                      </p>
                    </div>

                    <div className="p-3 sm:p-4">
                      <Resources resources={resources} />
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
                {translatedText?.ai?.suggestions.map((item, i) => (
                  <button
                    key={i}
                    onClick={() => handleSuggestionClick(item)}
                    className="px-4 py-2.5 rounded-full border text-sm transition-colors duration-200"
                    style={{
                      backgroundColor: suggestionBg,
                      borderColor: suggestionBorder,
                      color: textSecondary
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = suggestionHoverBg;
                      e.currentTarget.style.borderColor = suggestionHoverBorder;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = suggestionBg;
                      e.currentTarget.style.borderColor = suggestionBorder;
                    }}
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
          </div>
        </main>

        {/* INPUT */}
        <div
          className="fixed bottom-0 left-0 right-0 z-50 px-4 sm:px-6 pb-4"
          style={{
            background: `linear-gradient(to top, ${gradientFrom}, ${gradientFrom}, transparent)`
          }}
        >
          <div className="max-w-3xl mx-auto">
            <div
              className="flex items-center gap-3 rounded-[28px] border px-6 py-3 shadow-sm transition-colors duration-200"
              style={{
                backgroundColor: inputBg,
                borderColor: inputBorder
              }}
            >
              {/* ICON */}
              <div
                className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl"
                style={{
                  backgroundColor: colors.surface2,
                  color: textMuted
                }}
              >
                <PiSparkleFill size={18} />
              </div>
              <SpeechToText setError={setError} setText={setSearchValue} />

              {/* <div className="w-8 h-8 rounded-full bg-black"></div> */}
              {/* INPUT */}
              <input
                dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                placeholder={translatedText?.ai?.input.placeholder}
                className="flex-1 bg-transparent outline-none border-0 text-[15px] sm:text-base leading-relaxed py-2"
                style={{
                  color: textPrimary
                }}
                onFocus={(e) => {
                  e.currentTarget.parentElement.style.borderColor =
                    inputBorderFocus;
                  e.currentTarget.parentElement.style.boxShadow = `0 0 0 3px ${inputRingFocus}`;
                }}
                onBlur={(e) => {
                  e.currentTarget.parentElement.style.borderColor = inputBorder;
                  e.currentTarget.parentElement.style.boxShadow = "none";
                }}
              />

              {/* SEND */}
              <button
                onClick={handleSubmit}
                disabled={disabled}
                className="h-11 w-11 shrink-0 flex items-center justify-center rounded-2xl transition-colors duration-200"
                style={{
                  backgroundColor: disabled ? disabledBg : sendBtnBg,
                  color: disabled ? disabledText : sendBtnText,
                  cursor: disabled ? "not-allowed" : "pointer"
                }}
                onMouseEnter={(e) => {
                  if (!disabled) {
                    e.currentTarget.style.backgroundColor = sendBtnHover;
                  }
                }}
                onMouseLeave={(e) => {
                  if (!disabled) {
                    e.currentTarget.style.backgroundColor = sendBtnBg;
                  }
                }}
              >
                <IoSend size={18} />
              </button>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
}

export default GIAI;
