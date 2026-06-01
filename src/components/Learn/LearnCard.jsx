import { Badge } from "lucide-react";
import { Link } from "react-router";

export default function LearnCard({ card, selectedLanguage = "en" }) {
  return (
    <Link
      to={`https://www.youtube.com/watch?v=${card.videoId}&cc_load_policy=1&cc_lang_pref=${selectedLanguage}`}
      key={card.id}
      className="group flex flex-col overflow-hidden rounded-lg border bg-white shadow-sm transition hover:shadow-md hover:-translate-y-1 md:w-80 w-full"
    >
      {/* Image */}
      <div className="h-40 w-full overflow-hidden bg-gray-100">
        <img
          src={card.thumbnail || "/placeholder.jpg"}
          alt={card.title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col p-4 flex-1">
        <h3 className="text-lg font-semibold text-gray-900">{card.title}</h3>

        {/* <p className="text-sm text-gray-600 mt-1 flex-1">{card.subtitle}</p> */}

        <div className="mt-4">
          <Badge value={card?.level} label="Level" />
        </div>
      </div>
    </Link>
  );
}
