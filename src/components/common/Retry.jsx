import useLanguage from "../../hooks/useLanguage";

export default function Retry({ onClick, message }) {
  const { selectedLanguage } = useLanguage();
  const ar = selectedLanguage === "ar";
  return (
    <div role="alert" className="p-5 text-center" dir={ar ? "rtl" : "ltr"}>
      <p>{ar ? "تعذر تحميل المحتوى حالياً." : message || "Could not load this content."}</p>
      <button className="mt-2 underline font-medium" type="button" onClick={onClick}>
        {ar ? "إعادة المحاولة" : "Try again"}
      </button>
    </div>
  );
}
