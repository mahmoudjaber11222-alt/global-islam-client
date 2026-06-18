import { Badge } from "lucide-react";
import { Link } from "react-router";
import { translateText } from "../../service/translation";
import { useEffect, useState } from "react";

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
      className="group flex flex-col overflow-hidden rounded-lg border bg-white shadow-sm transition hover:shadow-md hover:-translate-y-1 md:w-80 w-full"
    >
      {/* Image */}
      <div className="h-40 w-full overflow-hidden bg-gray-100">
        <img
          src={card?.thumbnail || card?.img_url || placeholder}
          alt={card?.title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col p-4 flex-1">
        <h3 className="text-lg font-semibold text-gray-900">
          {needTr ? translatedData?.title : card?.title}
        </h3>

        <p className="text-sm text-gray-600 mt-1 flex-1">
          {needTr ? translatedData?.content : card?.content}
        </p>

        {/* <div className="mt-4">
          <Badge value={card?.type || card?.level} label="Level" />
        </div> */}
      </div>
    </Link>
  );
}
