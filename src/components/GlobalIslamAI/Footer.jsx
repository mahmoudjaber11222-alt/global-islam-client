import { Info } from "lucide-react";

export default function Footer({ ar, note }) {
  return (
    <footer className="gia-note">
      <Info size={16} />
      <span>{ar ? "قد يخطئ المساعد. راجع المصادر واستشر أهل العلم في المسائل الشخصية." : note}</span>
    </footer>
  );
}
