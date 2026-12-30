import { useEffect, useRef, useState } from "react";
import { Mic, Square } from "lucide-react";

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

export default function SpeechToText({ lang, onText, onError }) {
  const [listening, setListening] = useState(false);
  const current = useRef(null);
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const ar = lang === "ar";

  useEffect(() => () => {
    const session = current.current;
    current.current = null;
    session?.abort();
  }, []);

  if (!Recognition) return null;
  function toggle() {
    if (current.current) {
      current.current.stop();
      return;
    }
    onError("");
    try {
      const session = new Recognition();
      current.current = session;
      session.lang = speechLocaleMap[lang] || lang;
      session.onresult = event => {
        if (current.current !== session) return;
        const phrase = event.results[0][0].transcript;
        onText(phrase.trim());
      };
      session.onend = () => {
        if (current.current !== session) return;
        current.current = null;
        setListening(false);
      };
      session.onerror = () => {
        if (current.current !== session) return;
        onError(ar ? "تعذر سماعك. تحقق من الميكروفون أو اكتب سؤالك." :
          "Voice input failed. Check microphone access or type your question.");
        session.onend();
      };
      session.start();
      setListening(true);
    } catch {
      current.current = null;
      setListening(false);
      onError(ar ? "تعذر تشغيل الميكروفون." : "Could not start the microphone.");
    }
  }
  const label = listening ? (ar ? "إيقاف التسجيل" : "Stop voice input") : (ar ? "تحدث الآن" : "Start voice input");
  return (
    <button className="gia-mic" type="button" aria-label={label} title={label} aria-pressed={listening} onClick={toggle}>
      {listening ? <Square size={15} /> : <Mic size={18} />}
    </button>
  );
}
