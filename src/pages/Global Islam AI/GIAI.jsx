import { useEffect, useState } from "react";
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
import SelectInput from "../../components/common/Input/SelectInput";

function GIAI() {
  const { selectedLanguage, languages, handleLanguage } = useLanguage();

  const [loading, setLoading] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [resources, setResources] = useState([]);
  const [ip, setIp] = useState(null);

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

      <div className="min-h-screen bg-zinc-50 text-zinc-900 flex flex-col">
        {/* MAIN */}
        <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 pt-24 pb-40 flex flex-col">
          {/* HEADER */}
          <div className="w-full max-w-2xl mx-auto text-center mb-14">
            <div
              className="
                inline-flex
                items-center
                gap-2
                px-3
                py-1.5
                rounded-full
                border
                border-zinc-200
                bg-white
                text-zinc-600
                text-xs
                font-medium
                mb-5
              "
            >
              <PiSparkleFill className="text-zinc-500" size={14} />

              <span>AI Assistant</span>
            </div>

            <h1
              className="
                text-3xl
                sm:text-4xl
                font-semibold
                tracking-tight
                text-zinc-900
              "
            >
              {translatedText?.ai?.header.title}
            </h1>

            {!answer && (
              <p
                className="
                  mt-4
                  text-sm
                  sm:text-base
                  leading-relaxed
                  text-zinc-500
                  max-w-xl
                  mx-auto
                "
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
                  className="
                    w-full
                    max-w-2xl
                    rounded-3xl
                    border
                    border-zinc-200
                    bg-white
                    px-6
                    py-8
                    shadow-sm
                  "
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 rounded-full bg-zinc-400 animate-bounce" />
                      <span className="w-2 h-2 rounded-full bg-zinc-400 animate-bounce [animation-delay:120ms]" />
                      <span className="w-2 h-2 rounded-full bg-zinc-400 animate-bounce [animation-delay:240ms]" />
                    </div>

                    <span className="text-sm text-zinc-500">
                      {translatedText?.ai?.loading.label}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="h-4 rounded-full bg-zinc-100 w-full animate-pulse" />
                    <div className="h-4 rounded-full bg-zinc-100 w-[92%] animate-pulse" />
                    <div className="h-4 rounded-full bg-zinc-100 w-[85%] animate-pulse" />
                    <div className="h-4 rounded-full bg-zinc-100 w-[70%] animate-pulse" />
                  </div>
                </div>
              </div>
            ) : error ? (
              <div className="w-full max-w-2xl mx-auto">
                <div
                  className="
                    rounded-2xl
                    border
                    border-red-200
                    bg-red-50
                    p-4
                  "
                >
                  <Toast
                    theme="error"
                    title={translatedText?.ai?.error.title}
                    msg={error}
                  />
                </div>
              </div>
            ) : answer ? (
              <div
                className="
                  w-full
                  max-w-3xl
                  mx-auto
                  space-y-6
                  animate-in
                  fade-in
                  duration-300
                "
              >
                {/* ANSWER */}
                <div
                  className="
                    rounded-[28px]
                    border
                    border-zinc-200
                    bg-white
                    shadow-sm
                    overflow-hidden
                  "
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
                    className="
                      rounded-[28px]
                      border
                      border-zinc-200
                      bg-white
                      shadow-sm
                      overflow-hidden
                    "
                  >
                    <div
                      className="
                        px-6
                        py-5
                        border-b
                        border-zinc-100
                      "
                    >
                      <h2
                        className="
                          text-sm
                          font-semibold
                          tracking-tight
                          text-zinc-900
                        "
                      >
                        Sources
                      </h2>

                      <p className="mt-1 text-xs text-zinc-500">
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
              <div
                className="
                  flex
                  flex-wrap
                  justify-center
                  gap-3
                  max-w-3xl
                  mx-auto
                "
              >
                {translatedText?.ai?.suggestions.map((item, i) => (
                  <button
                    key={i}
                    onClick={() => handleSuggestionClick(item)}
                    className="
                      px-4
                      py-2.5
                      rounded-full
                      border
                      border-zinc-200
                      bg-white
                      text-sm
                      text-zinc-700
                      transition-colors
                      duration-200
                      hover:bg-zinc-100
                      hover:border-zinc-300
                    "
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
          className="
            fixed
            bottom-0
            left-0
            right-0
            z-50
            px-4
            sm:px-6
            pb-4
            bg-gradient-to-t
            from-zinc-50
            via-zinc-50
            to-transparent
          "
        >
          <div className="max-w-3xl mx-auto">
            <div
              className="
                flex
                items-end
                gap-3
                rounded-[28px]
                border
                border-zinc-200
                bg-white
                px-4
                py-3
                shadow-sm
                transition-colors
                duration-200
                focus-within:border-zinc-300
              "
            >
              {/* ICON */}
              <div
                className="
                  hidden
                  sm:flex
                  h-10
                  w-10
                  shrink-0
                  items-center
                  justify-center
                  rounded-2xl
                  bg-zinc-100
                  text-zinc-600
                "
              >
                <PiSparkleFill size={18} />
              </div>

              {/* INPUT */}
              <input
                dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                placeholder={translatedText?.ai?.input.placeholder}
                className="
                  flex-1
                  bg-transparent
                  outline-none
                  border-0
                  text-[15px]
                  sm:text-base
                  leading-relaxed
                  text-zinc-900
                  placeholder:text-zinc-400
                  py-2
                "
              />

              {/* SEND */}
              <button
                onClick={handleSubmit}
                disabled={disabled}
                className={`
                  h-11
                  w-11
                  shrink-0
                  flex
                  items-center
                  justify-center
                  rounded-2xl
                  transition-colors
                  duration-200
                  ${
                    disabled
                      ? "bg-zinc-100 text-zinc-400 cursor-not-allowed"
                      : "bg-zinc-900 text-white hover:bg-zinc-800"
                  }
                `}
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
