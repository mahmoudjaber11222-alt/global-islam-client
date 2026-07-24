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
  LuBookText,
} from "react-icons/lu";
import {
  FaMoon,
  FaPrayingHands,
  FaBookOpen,
  FaKaaba,
  FaMosque,
  FaQuran,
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
  35: LuStar,
};

function AthkarContainer() {
  const { colors, isDark } = useTheme();
  const { selectedLanguage } = useLanguage();
  const navigate = useNavigate();
  const [data, loading] = useMention(
    selectedLanguage,
    "category",
    "categories_translations",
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
      isDark ? "#c0a060" : "#a08040", // amber-ish
    ];
    const accent = accents[index % accents.length];

    return {
      backgroundColor: isDark ? `${colors.surface}90` : `${colors.surface}80`,
      borderColor: `${accent}30`,
      borderWidth: "1px",
      borderStyle: "solid",
    };
  };

  const getHoverStyles = (index) => {
    const accents = [
      colors.accent,
      isDark ? "#7aba7a" : "#2e7d32",
      isDark ? "#6a9ec0" : "#4a7ab8",
      isDark ? "#c080c0" : "#8a5a8a",
      isDark ? "#c0a060" : "#a08040",
    ];
    return accents[index % accents.length];
  };

  return (
    <LanguageContext>
      <div className="w-full px-4 py-6">
        {/* Mobile Horizontal Scroll */}
        <div className="flex gap-3 overflow-x-auto pb-2 md:hidden scrollbar-hide">
          {sliced.map((item, i) => (
            <button
              key={item.id}
              className="rounded-2xl p-4 flex flex-col items-center gap-3 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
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
              <MentionCategory
                sliceText={false}
                onClick={() => handleCategoryClick(item)}
                theme={isDark ? "dark" : "light"}
                accentColor={getHoverStyles(i)}
                name={item[`name_${selectedLanguage}`] || item["content"]}
                icon={categoryIconMap[item.id]}
              />
            </button>
          ))}
        </div>

        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-3 gap-4">
          {sliced.map((item, i) => (
            <button
              key={item.id}
              className="rounded-2xl p-5 flex flex-col items-center gap-3 text-center transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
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
              <MentionCategory
                sliceText={false}
                onClick={() => handleCategoryClick(item)}
                theme={isDark ? "dark" : "light"}
                accentColor={getHoverStyles(i)}
                name={item[`name_${selectedLanguage}`] || item["content"]}
                icon={categoryIconMap[item.id]}
              />
            </button>
          ))}
        </div>
      </div>
    </LanguageContext>
  );
}

export default AthkarContainer;
