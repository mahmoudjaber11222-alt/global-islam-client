import { ArrowRight, BookOpen, ChevronDown, ChevronRight, Clock3, Info, LoaderCircle, SearchX } from "lucide-react";
import { Link } from "react-router";
import useStaticText from "../../hooks/useStaticText";

export default function Content({ data, busy, error, onClick, loadMore }) {
  const { translatedText } = useStaticText();
  const copy = translatedText.explore.content;
  const { selectedLanguage, hadithResult, firstSearch, next } = data;
  const ar = selectedLanguage === "ar";
  const limited = error?.code === "AI_DAILY_LIMIT";
  const NoticeIcon = limited ? Clock3 : Info;
  if (firstSearch) return null;

  return (
    <div className="hs-output" aria-live="polite" aria-busy={busy}>
      {error && (
        <div className="hs-notice" role="status">
          <span className="hs-icon"><NoticeIcon size={21} /></span>
          <div>
            <h3>{limited ? (ar ? "نفدت حصة اليوم" : "Daily AI limit reached") : copy.error.title}</h3>
            <p>{limited ? (ar ? "يتاح البحث المتقدم مجددًا الساعة 00:00 بتوقيت UTC. البحث العادي متاح الآن." :
              "Advanced search resets at 00:00 UTC. Keyword search is still available.") : error.message}</p>
          </div>
          <Link className="hs-action" to="/home?mode=normal" preventScrollReset>
            {ar ? "البحث العادي بدون ذكاء اصطناعي" : "Use normal search without AI"}
            <ArrowRight className="hs-arrow" size={17} />
          </Link>
        </div>
      )}
      {!busy && !error && hadithResult?.length === 0 && (
        <p className="hs-empty"><SearchX size={20} />{copy.empty.title}</p>
      )}
      {!!hadithResult?.length && (
        <div className="hs-results">
          {hadithResult.map(item => (
            <button type="button" key={item.headerData.ID} onClick={() => onClick(item.headerData.ID)}>
              <span className="hs-id"><BookOpen size={15} />{copy.card.reference} <bdi>#{item.headerData.ID}</bdi></span>
              <span className="hs-title" dir="auto">{item.content}</span>
              <span className="hs-read">{copy.card.readMore}<ChevronRight className="hs-arrow" size={15} /></span>
            </button>
          ))}
        </div>
      )}
      {busy ? <p className="hs-empty"><LoaderCircle size={20} className="hs-spin" />{copy.loading.label}</p> :
        next != null && !limited && <button className="hs-action hs-more" type="button" onClick={loadMore}>
          {ar ? "عرض المزيد" : "Show more results"}<ChevronDown size={17} />
        </button>}
    </div>
  );
}
