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
import { WiSunrise, WiDaySunny, WiSunset } from "react-icons/wi";
import { IoSparkles } from "react-icons/io5";
import { MdWork, MdFavorite } from "react-icons/md";
import { CiBookmark } from "react-icons/ci";

import useMention from "../../hooks/useMention";
import { useNavigate } from "react-router";
import useLanguage from "../../hooks/useLanguage";
import MentionCategory from "../Mentions/MentionCategory";

const THEMES = {
  rose: {
    item: `
      bg-white/70 border border-rose-100
      hover:bg-rose-50 hover:border-rose-300
      hover:shadow-md hover:-translate-y-1
    `
  },

  amber: {
    item: `
      bg-white/70 border border-amber-100
      hover:bg-amber-50 hover:border-amber-300
      hover:shadow-md hover:-translate-y-1
    `
  },

  violet: {
    item: `
      bg-white/70 border border-violet-100
      hover:bg-violet-50 hover:border-violet-300
      hover:shadow-md hover:-translate-y-1
    `
  },

  teal: {
    item: `
      bg-white/70 border border-teal-100
      hover:bg-teal-50 hover:border-teal-300
      hover:shadow-md hover:-translate-y-1
    `
  },

  indigo: {
    item: `
      bg-white/70 border border-indigo-100
      hover:bg-indigo-50 hover:border-indigo-300
      hover:shadow-md hover:-translate-y-1
    `
  },

  lime: {
    item: `
      bg-white/70 border border-lime-100
      hover:bg-lime-50 hover:border-lime-300
      hover:shadow-md hover:-translate-y-1
    `
  },

  sunset: {
    item: `
      bg-white/70 border border-orange-100
      hover:bg-orange-50 hover:border-orange-300
      hover:shadow-md hover:-translate-y-1
    `
  },

  midnight: {
    item: `
      bg-gray-900 border border-gray-700 text-white
      hover:bg-gray-800 hover:border-gray-500
      hover:shadow-md hover:-translate-y-1
    `
  },

  slate: {
    item: `
      bg-slate-100 border border-slate-200
      hover:bg-slate-200 hover:border-slate-300
      hover:shadow-md hover:-translate-y-1
    `
  },

  ocean: {
    item: `
      bg-cyan-50 border border-cyan-100
      hover:bg-cyan-100 hover:border-cyan-300
      hover:shadow-md hover:-translate-y-1
    `
  },

  emerald: {
    item: `
      bg-emerald-50 border border-emerald-100
      hover:bg-emerald-100 hover:border-emerald-300
      hover:shadow-md hover:-translate-y-1
    `
  }
};
const categoryIconMap = {
  100: LuSunset, // Evening Adhkar
  101: LuSunrise, // Morning Adhkar

  1: LuSunrise, // Waking up
  2: LuMoon, // Turning in sleep
  3: LuBed, // Before sleep
  4: LuDoorOpen, // Entering bathroom
  5: LuDoorOpen, // Leaving bathroom
  6: LuClock, // Before wudu
  7: LuSparkles, // After wudu dhikr
  8: GiMonclerJacket, // (fallback idea → not in list, so using neutral) use LuUserCheck if needed
  9: GiMonclerJacket, // Removing clothes
  10: LuDoorOpen, // Entering home
  11: LuDoorOpen, // Leaving home

  12: LuUtensils, // Before eating
  13: LuUtensils, // Forgot bismillah
  14: LuUtensils, // After eating
  15: LuCar, // Vehicle dhikr

  16: FaMosque, // Entering mosque
  17: FaMosque, // Leaving mosque
  18: LuUtensils, // Drinking water

  19: LuSmile, // Sneezing (person)
  20: LuUserCheck, // Response (listener)

  21: LuHeart, // Salam spreading
  22: LuHeart, // Reply salam

  23: LuFlame, // Anger
  24: LuShield, // Fear
  25: LuShieldCheck, // Distress
  26: LuCloud, // Sadness

  27: LuSparkles, // Something pleasing
  28: LuCloud, // (not in your list → fallback use LuBrain or LuSmile)
  29: FaMosque, // Adhan hearing
  30: FaMosque, // After adhan

  31: LuCloud, // Rain
  32: LuCloud, // Thunder

  33: LuBrain, // Istighfar
  34: FaQuran, // Salawat on Prophet
  35: LuStar // Tasbeeh / dhikr general
};
// const athkar = [
//   {
//     name_ar: "دعاء الاستيقاظ",
//     name_en: "Supplication Upon Waking",
//     theme: "sunset",
//     icon: MdWbSunny
//   },

//   {
//     name_ar: "ذكر عند التقلب أثناء النوم",
//     name_en: "Dhikr When Turning During Sleep",
//     theme: "midnight",
//     icon: GiNightSleep
//   },

//   {
//     name_ar: "دعاء النوم",
//     name_en: "Supplication Before Sleep",
//     theme: "midnight",
//     icon: FaBed
//   },

//   {
//     name_ar: "أذكار الصباح",
//     name_en: "Morning Adhkar",
//     theme: "sunset",
//     icon: FaSun
//   },

//   {
//     name_ar: "أذكار المساء",
//     name_en: "Evening Adhkar",
//     theme: "indigo",
//     icon: FaMoon
//   },

//   {
//     name_ar: "دعاء دخول المنزل",
//     name_en: "Entering Home Supplication",
//     theme: "amber",
//     icon: GiHouse
//   },

//   {
//     name_ar: "دعاء الخروج من المنزل",
//     name_en: "Leaving Home Supplication",
//     theme: "ocean",
//     icon: GiExitDoor
//   },

//   {
//     name_ar: "دعاء دخول المسجد",
//     name_en: "Entering Mosque Supplication",
//     theme: "indigo",
//     icon: MdMosque
//   },

//   {
//     name_ar: "دعاء الخروج من المسجد",
//     name_en: "Leaving Mosque Supplication",
//     theme: "violet",
//     icon: MdMosque
//   },

//   {
//     name_ar: "دعاء دخول الخلاء",
//     name_en: "Entering Bathroom Supplication",
//     theme: "slate",
//     icon: MdOutlineDoorFront
//   },

//   {
//     name_ar: "دعاء الخروج من الخلاء",
//     name_en: "Leaving Bathroom Supplication",
//     theme: "slate",
//     icon: MdOutlineDoorBack
//   },

//   {
//     name_ar: "دعاء الوضوء",
//     name_en: "Ablution Supplication",
//     theme: "teal",
//     icon: GiWaterDrop
//   },

//   {
//     name_ar: "دعاء لبس الثوب",
//     name_en: "Wearing Clothes Supplication",
//     theme: "lime",
//     icon: MdOutlineCheckroom
//   },

//   {
//     name_ar: "دعاء الطعام",
//     name_en: "Food Supplication",
//     theme: "amber",
//     icon: FaUtensils
//   },

//   {
//     name_ar: "دعاء شرب الماء",
//     name_en: "Drinking Water Supplication",
//     theme: "teal",
//     icon: FaUtensils
//   },

//   {
//     name_ar: "دعاء ركوب المركبة",
//     name_en: "Vehicle Supplication",
//     theme: "ocean",
//     icon: FaCarSide
//   },

//   {
//     name_ar: "السلام وإفشاؤه",
//     name_en: "Greeting with Salam",
//     theme: "emerald",
//     icon: FaHandshake
//   },

//   {
//     name_ar: "الذكر عند الغضب",
//     name_en: "Dhikr When Angry",
//     theme: "teal",
//     icon: GiAngryEyes
//   },

//   {
//     name_ar: "الذكر عند الحزن",
//     name_en: "Dhikr When Sad",
//     theme: "slate",
//     icon: FaRegSadTear
//   },

//   {
//     name_ar: "الذكر عند رؤية ما يُعجب",
//     name_en: "Dhikr When Seeing Something Pleasing",
//     theme: "rose",
//     icon: FaRegSmile
//   },

//   {
//     name_ar: "الذكر عند سماع الأذان",
//     name_en: "Dhikr When Hearing Adhan",
//     theme: "indigo",
//     icon: GiPrayer
//   },

//   {
//     name_ar: "الذكر عند نزول المطر",
//     name_en: "Rain Dhikr",
//     theme: "ocean",
//     icon: GiEntryDoor
//   },

//   {
//     name_ar: "الذكر عند سماع الرعد",
//     name_en: "Thunder Dhikr",
//     theme: "slate",
//     icon: GiThunderStruck
//   }
// ];

function AthkarContainer() {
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
  const themes = {
    blue: `
    bg-gradient-to-r from-blue-500 to-indigo-600
    text-white
    hover:from-blue-600 hover:to-indigo-700
    shadow-blue-500/20
  `,

    green: `
    bg-gradient-to-r from-emerald-500 to-teal-600
    text-white
    hover:from-emerald-600 hover:to-teal-700
    shadow-emerald-500/20
  `,

    purple: `
    bg-gradient-to-r from-purple-500 to-pink-500
    text-white
    hover:from-purple-600 hover:to-pink-600
    shadow-purple-500/20
  `,

    sunset: `
    bg-gradient-to-r from-orange-500 to-red-500
    text-white
    hover:from-orange-600 hover:to-red-600
    shadow-orange-500/20
  `,

    neon: `
    bg-gradient-to-r from-cyan-500 to-blue-600
    text-white
    hover:brightness-110
    shadow-cyan-400/30
  `,

    dark: `
    bg-gradient-to-r from-gray-800 to-black
    text-white
    hover:from-gray-700 hover:to-gray-900
    shadow-black/30
  `,

    pink: `
    bg-gradient-to-r from-pink-500 to-rose-500
    text-white
    hover:from-pink-600 hover:to-rose-600
    shadow-pink-500/20
  `,

    sky: `
    bg-gradient-to-r from-sky-400 to-blue-500
    text-white
    hover:from-sky-500 hover:to-blue-600
    shadow-sky-400/20
  `,

    ocean: `
    bg-gradient-to-r from-teal-400 to-cyan-500
    text-white
    hover:from-teal-500 hover:to-cyan-600
    shadow-teal-400/20
  `,

    lime: `
    bg-gradient-to-r from-lime-400 to-green-500
    text-black
    hover:from-lime-500 hover:to-green-600
    shadow-lime-400/20
  `,

    amber: `
    bg-gradient-to-r from-amber-400 to-orange-500
    text-black
    hover:from-amber-500 hover:to-orange-600
    shadow-amber-400/20
  `,

    rose: `
    bg-gradient-to-r from-rose-400 to-pink-600
    text-white
    hover:from-rose-500 hover:to-pink-700
    shadow-rose-400/20
  `,

    violet: `
    bg-gradient-to-r from-violet-500 to-purple-700
    text-white
    hover:from-violet-600 hover:to-purple-800
    shadow-violet-500/20
  `,

    indigo: `
    bg-gradient-to-r from-indigo-500 to-blue-700
    text-white
    hover:from-indigo-600 hover:to-blue-800
    shadow-indigo-500/20
  `,

    slate: `
    bg-gradient-to-r from-slate-700 to-gray-900
    text-white
    hover:from-slate-600 hover:to-gray-800
    shadow-slate-500/20
  `,

    graphite: `
    bg-gradient-to-r from-zinc-700 to-neutral-900
    text-white
    hover:from-zinc-600 hover:to-neutral-800
    shadow-zinc-500/20
  `,

    mint: `
    bg-gradient-to-r from-green-300 to-emerald-400
    text-black
    hover:from-green-400 hover:to-emerald-500
    shadow-green-300/20
  `,

    fire: `
    bg-gradient-to-r from-red-500 to-yellow-500
    text-black
    hover:from-red-600 hover:to-yellow-600
    shadow-red-400/20
  `,

    aurora: `
    bg-gradient-to-r from-green-400 via-cyan-500 to-blue-600
    text-white
    hover:brightness-110
    shadow-cyan-500/30
    `
  };

  return (
    <LanguageContext>
      <div className="w-full px-4 py-6">
        {/* Mobile Horizontal Scroll */}
        <div className="flex gap-3 overflow-x-auto pb-2 md:hidden scrollbar-hide">
          {sliced.map((item, i) => {
            const Icon = categoryIconMap[item?.id];

            return (
              <button
                key={item.id}
                className={`
                
                rounded-2xl
                p-4
                flex flex-col items-center
                gap-3
                text-center
                transition-all duration-200
                ${THEMES[item.theme]?.item}
                `}
              >
                <MentionCategory
                  sliceText={false}
                  onClick={() => handleCategoryClick(item)}
                  theme={Object.keys(themes)[i % Object.keys(themes).length]}
                  name={item[`name_${selectedLanguage}`] || item["content"]}
                  icon={categoryIconMap[item.id]}
                />
              </button>
            );
          })}
        </div>

        {/* Desktop Grid */}
        <div
          className="
          hidden md:grid
          grid-cols-3
          gap-4
          "
        >
          {sliced.map((item, i) => {
            const Icon = categoryIconMap[item?.id];

            return (
              <button
                key={item.id}
                className={` 
                rounded-2xl
                p-5
                flex flex-col items-center
                gap-3
                text-center
                transition-all duration-200
                ${THEMES[item.theme]?.item}
                `}
              >
                <MentionCategory
                  sliceText={false}
                  onClick={() => handleCategoryClick(item)}
                  theme={Object.keys(themes)[i % Object.keys(themes).length]}
                  name={item[`name_${selectedLanguage}`] || item["content"]}
                  icon={categoryIconMap[item.id]}
                />
              </button>
            );
          })}
        </div>
      </div>
    </LanguageContext>
  );
}

export default AthkarContainer;
