import Retry from "../common/Retry";
import React from "react";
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

import { WiSunrise, WiDaySunny, WiSunset } from "react-icons/wi";
import { IoSparkles } from "react-icons/io5";
import { MdWork, MdFavorite } from "react-icons/md";
import { CiBookmark } from "react-icons/ci";

import { useNavigate } from "react-router";

import { GiMonclerJacket } from "react-icons/gi";

import MentionCategory from "./MentionCategory.jsx";
import CategoryContainer from "./CategoryContainer";
import useLanguage from "../../hooks/useLanguage.js";
import useMention from "../../hooks/useMention.js";
import Loader from "../common/Loader.jsx";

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

const Nav = React.memo(function Nav() {
  const navigate = useNavigate();

  const { selectedLanguage } = useLanguage();
  const [data, loading, failed, retry] = useMention(
    selectedLanguage,
    "category",
    "categories_translations"
  );

  function handleCategoryClick(item) {
    navigate(`/mentions/${item.id}`);
  }
  return (
    <div className="w-full h-full">
      {failed ? <Retry onClick={retry} /> : loading ? (
        <Loader />
      ) : (
        <CategoryContainer>
          {data.map((item, i) => (
            <div key={item.id} className="w-full max-w-fit lg:max-w-full">
              <MentionCategory
                onClick={() => handleCategoryClick(item)}
                theme={Object.keys(themes)[i % Object.keys(themes).length]}
                name={item[`name_${selectedLanguage}`] || item["content"]}
                icon={categoryIconMap[item.id]}
              />
            </div>
          ))}
        </CategoryContainer>
      )}
    </div>
  );
});
export default Nav;
