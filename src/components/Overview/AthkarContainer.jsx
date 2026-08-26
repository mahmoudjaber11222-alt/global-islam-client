import { useTheme } from "../../context/ThemeProvider";
import { LanguageContext } from "../../context/LanguageContext";
import {
  LuBrain,
  LuSmile,
  LuUserCheck,
  LuShieldCheck,
  LuHeart,
  LuSparkles,
  LuStar,
  LuShield,
  LuFlame,
  LuSun,
  LuCloud,
  LuWind,
  LuTreePine,
  LuLeaf,
  LuSunrise,
  LuSunset,
  LuMoon,
  LuCar,
  LuDoorOpen,
  LuBed,
  LuUtensils,
  LuClock,
  LuAlarmClock,
  LuBookOpen,
  LuScrollText,
  LuBookText
} from "react-icons/lu";
import {
  FaMoon,
  FaPrayingHands,
  FaBookOpen,
  FaKaaba,
  FaMosque,
  FaQuran
} from "react-icons/fa";
import { GiMonclerJacket } from "react-icons/gi";
import { IoSparkles } from "react-icons/io5";
import useMention from "../../hooks/useMention";
import { useNavigate } from "react-router";
import useLanguage from "../../hooks/useLanguage";
import MentionCategory from "../Mentions/MentionCategory";

const categoryIconMap = {
  100: LuSunset,
  101: LuSunrise,
  1: LuSunrise,
  2: LuMoon,
  3: LuBed,
  4: LuDoorOpen,
  5: LuDoorOpen,
  6: LuClock,
  7: LuSparkles,
  8: GiMonclerJacket,
  9: GiMonclerJacket,
  10: LuDoorOpen,
  11: LuDoorOpen,
  12: LuUtensils,
  13: LuUtensils,
  14: LuUtensils,
  15: LuCar,
  16: FaMosque,
  17: FaMosque,
  18: LuUtensils,
  19: LuSmile,
  20: LuUserCheck,
  21: LuHeart,
  22: LuHeart,
  23: LuFlame,
  24: LuShield,
  25: LuShieldCheck,
  26: LuCloud,
  27: LuSparkles,
  28: LuCloud,
  29: FaMosque,
  30: FaMosque,
  31: LuCloud,
  32: LuCloud,
  33: LuBrain,
  34: FaQuran,
  35: LuStar
};

function AthkarContainer() {
  const { colors, isDark } = useTheme();
  const { selectedLanguage } = useLanguage();
  const navigate = useNavigate();
  const [data, loading] = useMention(
    selectedLanguage,
    "category",
    "categories_translations"
  );
  const sliced = data.slice(0, 10);

  function handleCategoryClick(item) {
    navigate(`/mentions/${item.id}`);
  }

  // Theme-aware category item styles
  const getItemStyles = (index) => {
    const accents = [
      colors.accent, // gold
      isDark ? "#7aba7a" : "#2e7d32", // success
      isDark ? "#6a9ec0" : "#4a7ab8", // blue-ish
      isDark ? "#c080c0" : "#8a5a8a", // purple-ish
      isDark ? "#c0a060" : "#a08040" // amber-ish
    ];
    const accent = accents[index % accents.length];

    return {
      backgroundColor: isDark ? `${colors.surface}90` : `${colors.surface}80`,
      borderColor: `${accent}30`,
      borderWidth: "1px",
      borderStyle: "solid"
    };
  };

  const getHoverStyles = (index) => {
    const accents = [
      colors.accent,
      isDark ? "#7aba7a" : "#2e7d32",
      isDark ? "#6a9ec0" : "#4a7ab8",
      isDark ? "#c080c0" : "#8a5a8a",
      isDark ? "#c0a060" : "#a08040"
    ];
    return accents[index % accents.length];
  };

  return (
    <div className="w-full px-4 py-6">
      {/* Mobile Horizontal Scroll */}
      <div
        className="
    grid grid-cols-2 gap-3
  
    
    xl:grid-cols-5
  "
      >
        {sliced.map((item, i) => (
          <button
            key={item.id}
            type="button"
            className="
        group relative
        flex min-h-[150px] flex-col
        items-center justify-center
        gap-3
        overflow-hidden
        rounded-2xl
        border
        p-5
        text-center
        backdrop-blur-sm

        transition-all
        duration-300
        ease-out

        hover:-translate-y-1
        hover:shadow-xl

        active:translate-y-0
        focus:outline-none
        focus-visible:ring-2
        focus-visible:ring-offset-2
      "
            style={getItemStyles(i)}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = `${getHoverStyles(i)}60`;
              e.currentTarget.style.backgroundColor = isDark
                ? `${colors.surface2}90`
                : `${colors.surface2}80`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = `${getHoverStyles(i)}30`;
              e.currentTarget.style.backgroundColor = isDark
                ? `${colors.surface}90`
                : `${colors.surface}80`;
            }}
          >
            {/* Decorative glow */}
            <span
              className="
          pointer-events-none
          absolute
          -right-8
          -top-8
          h-24
          w-24
          rounded-full
          opacity-0
          blur-2xl
          transition-opacity
          duration-300
          group-hover:opacity-40
        "
              style={{
                backgroundColor: getHoverStyles(i)
              }}
            />

            {/* Content */}
            <div className="relative z-10 transition-transform duration-300 group-hover:scale-[1.03]">
              <MentionCategory
                sliceText={false}
                onClick={() => handleCategoryClick(item)}
                theme={isDark ? "dark" : "light"}
                accentColor={getHoverStyles(i)}
                name={item[`name_${selectedLanguage}`] || item["content"]}
                icon={categoryIconMap[item.id]}
              />
            </div>

            {/* Bottom accent */}
            <span
              className="
          pointer-events-none
          absolute
          bottom-0
          left-1/2
          h-[2px]
          w-0
          -translate-x-1/2
          rounded-full
          transition-all
          duration-300
          group-hover:w-1/2
        "
              style={{
                backgroundColor: getHoverStyles(i)
              }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export default AthkarContainer;
