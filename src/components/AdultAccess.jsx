import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ShieldCheck } from "lucide-react";
import { Link } from "react-router";
import useLanguage from "../hooks/useLanguage";
import { aiMessage, declareAdult, hasAccess, subscribeAccess } from "../service/ai";

export default function AdultAccess({ children, compact = false }) {
  const allowed = useSyncExternalStore(subscribeAccess, hasAccess);
  const { selectedLanguage } = useLanguage();
  const arabic = selectedLanguage === "ar";
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const pending = useRef(null);
  useEffect(() => () => pending.current?.abort(), []);

  async function confirm() {
    if (pending.current) return;
    const controller = new AbortController();
    pending.current = controller;
    setBusy(true);
    setError("");
    try {
      await declareAdult(controller.signal);
    } catch (err) {
      if (!controller.signal.aborted) setError(aiMessage(err, selectedLanguage));
    } finally {
      pending.current = null;
      setBusy(false);
    }
  }

  if (allowed) return children;
  if (compact) return (
    <div className="hs-confirm">
      <span className="hs-icon"><ShieldCheck size={23} /></span>
      <div>
        <h3>{arabic ? "لمن بلغوا ١٨ عامًا فأكثر" : "For ages 18 and over"}</h3>
        <p>{arabic ? "أكّد عمرك لاستخدام البحث المتقدم لمدة خمس دقائق. لا نحتاج إلى تاريخ ميلادك."
          : "Confirm your age for five minutes of advanced search. No date of birth is required."}</p>
      </div>
      {error && <p role="alert">{error}</p>}
      <button type="button" className="hs-submit" disabled={busy} onClick={confirm}>
        {busy ? (arabic ? "جارٍ التأكيد…" : "Confirming…") : (arabic ? "أؤكد أن عمري ١٨ عامًا أو أكثر" : "I confirm I am 18 or older")}
      </button>
    </div>
  );
  return (
    <section className="gia-gate">
      <div className="gia-gate-info">
        <span className="hs-icon"><ShieldCheck size={23} /></span>
        <div>
          <h2>{arabic ? "لمن بلغوا ١٨ عامًا فأكثر" : "For ages 18 and over"}</h2>
          <p>{arabic ? "أكّد عمرك لاستخدام المساعد لمدة خمس دقائق. لا نطلب تاريخ ميلادك."
            : "Confirm your age to use the assistant for five minutes. No date of birth is required."}</p>
        </div>
      </div>
      {error && <p role="alert">{error}</p>}
      <button type="button" className="hs-submit" disabled={busy} onClick={confirm}>
        {busy ? (arabic ? "جارٍ التأكيد…" : "Confirming…") : (arabic ? "أؤكد أن عمري ١٨ عامًا أو أكثر" : "I confirm I am 18 or older")}
      </button>
      <Link to="/home?mode=normal">{arabic ? "البحث في الأحاديث بدون ذكاء اصطناعي" : "Search Hadith without AI"}</Link>
    </section>
  );
}
