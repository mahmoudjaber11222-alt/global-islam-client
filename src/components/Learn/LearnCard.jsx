import { Badge } from "lucide-react";
import { Link } from "react-router";
import { translateText } from "../../service/translation";
import { useEffect, useState } from "react";
import { useTheme } from "../../context/ThemeProvider";
export default function LearnCard({
  placeholder,
  card,
  needTr = false,
  selectedLanguage = "en"
}) {
  const [translatedData, setTranslatedData] = useState({
    title: "",
    content: ""
  });
  const { colors, isDark } = useTheme();

  useEffect(() => {
    async function seTr() {
      const title = await translateText(card.title, {
        from: "en",
        to: selectedLanguage
      });
      const content = await translateText(card.content, {
        from: "en",
        to: selectedLanguage
      });
      setTranslatedData({ title, content });
    }
    if (selectedLanguage !== "en" && needTr) {
      seTr();
    } else {
      setTranslatedData({ title: card?.title, content: card?.content });
    }
  }, [selectedLanguage, card.content, card.title, needTr]);

  return (
    <Link
      to={
        !card?.link
          ? `https://www.youtube.com/watch?v=${card.videoId}&cc_load_policy=1&cc_lang_pref=${selectedLanguage}`
          : card.link
      }
      key={card.id}
      className="group flex flex-col overflow-hidden rounded-lg border shadow-sm transition hover:shadow-md hover:-translate-y-1 md:w-80 w-full"
      style={{
        backgroundColor: colors.surface,
        borderColor: colors.border
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = colors.border2;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = colors.border;
      }}
    >
      {/* Image */}
      <div
        className="h-40 w-full overflow-hidden"
        style={{ backgroundColor: colors.surface2 }}
      >
        <img
          src={card?.thumbnail || card?.img_url || placeholder}
          alt={card?.title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col p-4 flex-1">
        <h3 className="text-lg font-semibold" style={{ color: colors.primary }}>
          {needTr ? translatedData?.title : card?.title}
        </h3>

        <p className="text-sm mt-1 flex-1" style={{ color: colors.tertiary }}>
          {needTr ? translatedData?.content : card?.content}
        </p>
      </div>
    </Link>
  );
}
