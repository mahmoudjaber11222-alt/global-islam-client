import { BookOpen } from "lucide-react";
import useStaticText from "../../hooks/useStaticText";
import skyline from "./skyline.svg";

export default function Header({ language }) {
  const { translatedText } = useStaticText();
  return (
    <header className="hs-heading">
      <img className="hs-sky" alt="" src={skyline} />
      <div className="hs-brand"><BookOpen size={17} />{language === "ar" ? "جلوبال إسلام" : "Global Islam"}</div>
      <h2 id="hadith-heading">
        {language === "ar" ? "البحث في الأحاديث" : language === "en" ? "Hadith Search" : translatedText.explore.header.title}
      </h2>
    </header>
  );
}
