import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ShieldCheck } from "lucide-react";
import { Link } from "react-router";
import useLanguage from "../hooks/useLanguage";
import { useTheme } from "../context/ThemeProvider";
import { aiMessage, declareAdult, hasAccess, subscribeAccess } from "../service/ai";

export default function AdultAccess({ children, compact = false }) {
  const allowed = useSyncExternalStore(subscribeAccess, hasAccess);
  const { selectedLanguage } = useLanguage();
  const { colors } = useTheme();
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
    <section dir={arabic ? "rtl" : "ltr"} className="px-5 py-16 flex items-center justify-center"
      style={{ background: colors.background, color: colors.primary }}>
      <div className="max-w-lg rounded-3xl border p-8 text-center shadow-sm"
        style={{ background: colors.surface, borderColor: colors.border }}>
        <h2 className="text-2xl font-semibold">{arabic ? "للأشخاص بعمر ١٨ عامًا فأكثر" : "For adults aged 18 and over"}</h2>
        <p className="my-5 leading-7" style={{ color: colors.secondary }}>
          {arabic ? "المساعد والبحث المتقدم مخصصان للبالغين. يتطلب المتابعة تأكيد عمرك لمدة قصيرة. لا نطلب تاريخ ميلادك."
            : "The assistant and advanced search require a short-lived adult confirmation. You do not need to provide your date of birth."}
        </p>
        {error && <p role="alert" className="mb-4" style={{ color: colors.error }}>{error}</p>}
        <button type="button" disabled={busy} onClick={confirm}
          className="rounded-xl bg-indigo-700 text-white px-5 py-3 disabled:opacity-60">
          {busy ? (arabic ? "جارٍ التأكيد…" : "Confirming…") : (arabic ? "أؤكد أن عمري ١٨ عامًا أو أكثر" : "I confirm I am 18 or older")}
        </button>
        <Link className="block mt-5 underline" to="/home?mode=normal">
          {arabic ? "العودة إلى البحث العادي" : "Use normal search instead"}
        </Link>
      </div>
    </section>
  );
}
