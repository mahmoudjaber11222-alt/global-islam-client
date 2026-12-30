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
  const [cached, setCached] = useState(null);
  const { colors } = useTheme();
  const translatedData = cached?.language === selectedLanguage && cached.source === card
    ? cached : card;

  useEffect(() => {
    if (!needTr || selectedLanguage === "en") return;
    let ignore = false;
    const translate = text => translateText(text, { from: "en", to: selectedLanguage });
    Promise.all([translate(card.title), translate(card.content)]).then(([title, content]) => {
      if (!ignore) setCached({ language: selectedLanguage, source: card, title, content });
    });
    return () => { ignore = true; };
  }, [selectedLanguage, card, needTr]);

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
