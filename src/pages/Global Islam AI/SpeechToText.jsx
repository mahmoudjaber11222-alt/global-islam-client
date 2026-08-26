import { useEffect, useRef, useState } from "react";
import { useTheme } from "../../context/ThemeProvider";
import { FaMicrophone, FaPause } from "react-icons/fa";
import useLanguage from "../../hooks/useLanguage";
const speechLocaleMap = {
  en: "en-US",
  ar: "ar-SA",
  fr: "fr-FR",
  es: "es-ES",
  de: "de-DE",
  it: "it-IT",
  pt: "pt-PT",
  ru: "ru-RU",
  zh: "zh-CN", // Simplified
  ja: "ja-JP",
  ko: "ko-KR",
  hi: "hi-IN",
  tr: "tr-TR",
  nl: "nl-NL",
  pl: "pl-PL",
  sv: "sv-SE",
  da: "da-DK",
  fi: "fi-FI",
  no: "nb-NO", // Norwegian Bokmål
  el: "el-GR",
  he: "he-IL",
  id: "id-ID",
  ms: "ms-MY",
  th: "th-TH",
  vi: "vi-VN",
  uk: "uk-UA",
  cs: "cs-CZ",
  ro: "ro-RO",
  hu: "hu-HU",
  sk: "sk-SK",
  bg: "bg-BG",
  hr: "hr-HR",
  sr: "sr-RS",
  sl: "sl-SI",
  et: "et-EE",
  lv: "lv-LV",
  lt: "lt-LT"
};
function SpeechToText({ setText, setError }) {
  const [interim, setInterim] = useState("");
  const [listening, setListening] = useState(false);
  const [supported, setSupported] = useState(true);
  const { selectedLanguage } = useLanguage();
  const recognizeLanguage = speechLocaleMap[selectedLanguage];
  // const [error, setError] = useState(null);
  const { colors } = useTheme();
  // const colors = Colors[theme];
  const recognitionRef = useRef(null);
  const errorTimerRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition =
      window?.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setSupported(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = recognizeLanguage;

    recognition.onstart = () => {
      setListening(true);
      setError(null);
    };

    recognition.onresult = (event) => {
      let finalText = "";
      let interimText = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalText += transcript;
        } else {
          interimText += transcript;
        }
      }

      if (finalText) {
        setText((prev) => prev + finalText);
      }
      setInterim(interimText);
    };

    recognition.onerror = (event) => {
      setListening(false);

      const errorMessages = {
        "no-speech": "No speech detected. Try speaking louder.",
        "audio-capture": "No microphone found or microphone error.",
        "not-allowed": "Microphone permission denied. Check browser settings.",
        network: "Network error. Check your connection.",
        aborted: "Recording aborted."
      };
      setError(errorMessages[event.error] || `Error: ${event.error}`);

      if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
      errorTimerRef.current = setTimeout(() => setError(null), 5000);
    };

    recognition.onend = () => {
      setListening(false);
      setInterim("");
    };

    recognitionRef.current = recognition;

    return () => {
      try {
        recognition.stop();
      } catch {}
      if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
    };
  }, []);

  const startListening = () => {
    if (!recognitionRef.current) return;
    setError(null);
    setInterim("");

    try {
      recognitionRef.current.start();
    } catch (err) {
      if (err.name === "InvalidStateError") {
        recognitionRef.current.stop();
        setTimeout(() => {
          try {
            recognitionRef.current?.start();
          } catch {}
        }, 200);
      } else {
        setError("Could not start microphone: " + err.message);
      }
    }
  };

  const stopListening = () => {
    if (!recognitionRef.current) return;
    try {
      recognitionRef.current.stop();
    } catch (err) {
      console.error("Stop error:", err);
    }
    setInterim("");
  };

  if (!supported) {
    return (
      <div
        className="hidden sm:flex flex-col items-center justify-center rounded-lg px-4 py-2 text-xs"
        style={{
          backgroundColor: colors?.surface6,
          color: colors?.error,
          border: `1px solid ${colors?.border5}`
        }}
      >
        <span>🎤 Not supported</span>
      </div>
    );
  }

  return (
    <div className="relative flex flex-col items-center">
      <button
        onClick={listening ? stopListening : startListening}
        title={listening ? "Stop listening" : "Start voice input"}
        className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-all duration-300 ease-out hover:scale-105 active:scale-95"
        style={{
          boxShadow: listening
            ? `0 0 20px ${colors?.accentMuted}, inset 0 0 10px ${colors?.accentMuted}`
            : `0 2px 8px ${colors?.background}40`
        }}
      >
        {listening && (
          <>
            <span
              className="absolute inset-0 rounded-lg animate-ping opacity-40"
              style={{
                backgroundColor: colors?.accent,
                animationDuration: "2s"
              }}
            />
            <span
              className="absolute -inset-1 rounded-xl opacity-30"
              style={{
                boxShadow: `0 0 15px ${colors?.accent}`,
                animation: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite"
              }}
            />
          </>
        )}

        {listening ? (
          <FaPause size={16} color={colors?.accent} />
        ) : (
          <FaMicrophone size={18} color={colors?.accent} />
        )}

        {listening && (
          <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
            <span
              className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
              style={{ backgroundColor: colors?.error }}
            />
            <span
              className="relative inline-flex h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: colors?.error }}
            />
          </span>
        )}
      </button>

      {listening && interim && (
        <div
          className="absolute top-12 z-50 max-w-[200px] rounded-lg px-3 py-1.5 text-xs backdrop-blur-sm"
          style={{
            backgroundColor: colors?.surface3,
            color: colors?.secondary,
            border: `1px solid ${colors?.border3}`
          }}
        >
          {interim}
        </div>
      )}
    </div>
  );
}

export default SpeechToText;
