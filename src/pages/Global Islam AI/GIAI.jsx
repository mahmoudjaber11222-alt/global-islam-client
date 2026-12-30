import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import {
  ArrowRight, ArrowUpRight, BookOpen, ChevronDown, Clock3, Compass,
  Heart, Info, LoaderCircle, Moon, PenLine, Sparkles, Square, Sun
} from "lucide-react";
import Footer from "../../components/GlobalIslamAI/Footer";
import AnswerBox from "../../components/GlobalIslamAI/AnswerBox";
import Resources from "../../components/GlobalIslamAI/Resources";
import study from "../../components/GlobalIslamAI/study.svg";
import logo from "../../assets/logo.svg";
import AdultAccess from "../../components/AdultAccess";
import { aiRequest, aiMessage } from "../../service/ai";
import useLanguage from "../../hooks/useLanguage";
import useStaticText from "../../hooks/useStaticText";
import Navbar from "../../components/Navbar";
import SpeechToText from "./SpeechToText";
import "./assistant.css";

const icons = [Moon, Heart, BookOpen, Sun, Compass, Sparkles, PenLine];
const starters = {
  en: [
    "How can I focus during prayer?",
    "How does Islam teach kindness to parents?",
    "What is the difference between Hadith and Sunnah?",
    "What does gratitude mean in Islam?"
  ],
  ar: [
    "كيف أزيد خشوعي في الصلاة؟",
    "كيف يحث الإسلام على بر الوالدين؟",
    "ما الفرق بين الحديث والسنة؟",
    "ما معنى الشكر في الإسلام؟"
  ]
};

export default function GIAI({ onThemeToggle }) {
  const { selectedLanguage: lang } = useLanguage();
  const { translatedText: { ai } } = useStaticText();
  const ar = lang === "ar";
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="gia-page">
      <Navbar compactUntilXL onThemeToggle={onThemeToggle} logo={<img className="h-14 w-auto" alt="Global Islam" src={logo} />} />
      <main className="hs-section gia" lang={lang} dir={["ar", "he", "fa", "ur"].includes(lang) ? "rtl" : "ltr"}>
        <div className="hs-panel">
          <header className="hs-heading">
            <img className="hs-sky" alt="" src={study} />
            <div className="hs-brand"><Sparkles size={17} />{ar ? "جلوبال إسلام" : "Global Islam"}</div>
            <h1>{ar ? "المساعد الذكي" : lang === "en" ? "AI Assistant" : (ai?.header?.title || "AI Assistant")}</h1>
            <p>{ar ? "اسأل عن الإسلام واستكشف المصادر." : lang === "en" ? "Ask about Islam and explore the sources." : (ai?.header?.subtitle || "Ask about Islam and explore the sources.")}</p>
          </header>
          <div className="hs-body">
            <AdultAccess><Assistant key={lang} lang={lang} ai={ai} /></AdultAccess>
          </div>
        </div>
        <Footer ar={ar} note={ai?.footer?.note} />
      </main>
    </div>
  );
}

function Assistant({ lang, ai }) {
  const ar = lang === "ar";
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState(null);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [voiceError, setVoiceError] = useState("");
  const request = useRef(null);
  const field = useRef(null);
  const limited = error?.code === "AI_DAILY_LIMIT";
  const samples = [...(starters[lang] || []), ...(ai?.suggestions || [])];

  useEffect(() => () => {
    request.current?.abort();
    request.current = null;
  }, []);

  function edit(text) {
    setQuestion(text.slice(0, 2500));
    setVoiceError("");
    setAnswer(null);
    if (!limited) setError(null);
  }

  function choose(text) {
    edit(text);
    field.current.focus();
  }

  function cancel() {
    request.current?.abort();
    request.current = null;
    setBusy(false);
  }

  async function ask() {
    const query = question.trim();
    if (!query || request.current || limited) return;
    const controller = new AbortController();
    request.current = controller;
    setBusy(true);
    setError(null);
    setVoiceError("");
    setAnswer(null);
    try {
      const data = await aiRequest("/fatwa/", { query, language: lang }, controller.signal);
      if (controller.signal.aborted) return;
      if (typeof data.text !== "string" || !data.text.trim()) {
        throw new Error("No answer was returned. Please try again.");
      }
      setAnswer(data);
    } catch (err) {
      if (!controller.signal.aborted) setError({ code: err.code, message: aiMessage(err, lang) });
    } finally {
      if (request.current === controller) {
        request.current = null;
        setBusy(false);
      }
    }
  }

  return (
    <>
      <form className="gia-compose" onSubmit={event => { event.preventDefault(); ask(); }}>
        <label htmlFor="gia-question">{ar ? "سؤالك" : "Your question"}</label>
        <textarea id="gia-question" ref={field} rows={3} maxLength={2500} disabled={busy} dir={question ? "auto" : undefined}
          placeholder={ai?.input?.placeholder || "Ask a question about Islam…"} value={question} onChange={event => edit(event.target.value)}
          onKeyDown={event => {
            if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
              event.preventDefault();
              ask();
            }
          }} />
        <div className="gia-tools">
          {!busy && !limited && <SpeechToText lang={lang} onText={phrase => edit([field.current.value.trimEnd(), phrase].filter(Boolean).join(" "))} onError={setVoiceError} />}
          <span className="gia-count" dir="ltr">{question.length} / 2500</span>
          {busy ? <button key="stop" type="button" className="hs-action" onClick={cancel}>
            <Square size={14} />{ar ? "إيقاف" : "Stop"}
          </button> : <button key="ask" type="submit" className="hs-submit" disabled={!question.trim() || limited}>
            {ar ? "اسأل المساعد" : "Ask AI"}<ArrowRight className="hs-arrow" size={18} />
          </button>}
        </div>
      </form>
      {voiceError && <p role="alert" className="gia-voice-error">{voiceError}</p>}
      {busy && <div className="gia-loading" role="status">
        <LoaderCircle className="hs-spin" size={21} />
        {ar ? "جارٍ البحث في المصادر وإعداد الإجابة…" : "Searching sources and preparing your answer…"}
      </div>}
      {error && <div className="hs-notice" role="alert">
        <span className="hs-icon">{limited ? <Clock3 size={22} /> : <Info size={22} />}</span>
        <div>
          <h3>{limited ? (ar ? "نفدت حصة اليوم" : "Daily AI limit reached") :
            (ar ? "تعذر عرض الإجابة" : "Answer unavailable")}</h3>
          <p>{error.message}</p>
        </div>
        {limited && <Link className="hs-action" to="/home?mode=normal">
          {ar ? "البحث العادي في الأحاديث" : "Search Hadith without AI"}<ArrowRight className="hs-arrow" size={16} />
        </Link>}
      </div>}
      {!busy && !answer && !error && (
        <div className="gia-starters">
          <div className="hs-topic-heading">
            <h2>{ar ? "أسئلة مقترحة" : "Suggested questions"}</h2>
            {samples.length > 4 && <button type="button" aria-expanded={expanded} aria-controls="gia-samples"
              onClick={() => setExpanded(!expanded)}>
              {expanded ? (ar ? "عرض أقل" : "Show less") : (ar ? "عرض الكل" : "View all")}
              <ChevronDown size={15} />
            </button>}
          </div>
          <div id="gia-samples">
            {samples.slice(0, expanded ? samples.length : 4).map((text, i) => {
              const Icon = icons[i % icons.length];
              return <button key={text} type="button" onClick={() => choose(text)}>
                <Icon size={18} /><span>{text}</span><ArrowUpRight className="hs-arrow" size={16} />
              </button>;
            })}
          </div>
        </div>
      )}
      {answer && <section className="gia-response" aria-live="polite">
        <AnswerBox answer={answer.text} ar={ar} />
        <Resources resources={answer.resources} ar={ar} />
        <button className="hs-action hs-more" type="button" onClick={() => choose("")}>
          <PenLine size={16} />{ar ? "سؤال جديد" : "New question"}
        </button>
      </section>}
    </>
  );
}
