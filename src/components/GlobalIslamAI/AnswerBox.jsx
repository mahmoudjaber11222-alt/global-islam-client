import { useState } from "react";
import { Check, Copy, Sparkles } from "lucide-react";

// Keep retrieved excerpts verbatim. Unknown response formats remain plain text.
export default function AnswerBox({ answer, ar }) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const parts = /^(?:AI-generated explanation|شرح مولّد بالذكاء الاصطناعي)\n([\s\S]+?)\n\n(?:Retrieved source excerpts|مقتطفات من المصادر المسترجعة)\n([\s\S]+)$/.exec(answer);
  async function copy() {
    try {
      await navigator.clipboard.writeText(answer);
      setCopied(true);
      setFailed(false);
    } catch {
      setCopied(false);
      setFailed(true);
    }
  }
  return (
    <>
      <div className="gia-row">
        <h2><Sparkles size={18} />{ar ? "شرح المساعد" : "AI explanation"}</h2>
        <button type="button" onClick={copy}>
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied ? (ar ? "تم النسخ" : "Copied") : (ar ? "نسخ" : "Copy")}
        </button>
      </div>
      {failed && <p role="alert">{ar ? "حدّد النص وانسخه يدويًا." : "Select the answer to copy it manually."}</p>}
      <p className="gia-text" dir="auto">{parts ? parts[1] : answer}</p>
      {parts && <details className="gia-excerpts">
        <summary>{ar ? "مقتطفات من المصادر" : "Source excerpts"}</summary>
        <div className="gia-text" dir="auto">{parts[2]}</div>
      </details>}
    </>
  );
}
