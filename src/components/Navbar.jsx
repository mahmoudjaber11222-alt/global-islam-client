import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { IoMenu, IoClose, IoChevronDown } from "react-icons/io5";
import { HiOutlineGlobeAlt } from "react-icons/hi2";
import { FaRobot } from "react-icons/fa";
import { fireEvent } from "../service/events";
import { getUUID } from "../utils/uuid";
import useLocalStorage from "../hooks/useLocalStorage";
import useStaticText from "../hooks/useStaticText";
import { getLocationInfo } from "../service/location";
import useLanguage from "../hooks/useLanguage";

function Navbar({ logo, languageSelector, showLanguages = true }) {
  const { translatedText } = useStaticText();
  const { selectedLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const [desktopDropdown, setDesktopDropdown] = useState(null);
  const [generateUUID, setGenerateUUID] = useState(null);
  const [mobileDropdown, setMobileDropdown] = useState(null);

  const [storageItem, setStorageItem] = useLocalStorage(
    "session_id",
    generateUUID
  );

  useEffect(() => {
    setStorageItem(generateUUID);
  }, [setStorageItem, generateUUID]);

  useEffect(() => {
    setGenerateUUID(getUUID());
  }, []);

  async function handleClick(item) {
    async function postData() {
      const location = await getLocationInfo();
      const { ip, country } = location;

      await fireEvent("visit", storageItem, ip, {
        name: item.eventName,
        countryName: country
      });
    }

    if (item.eventName !== "Dashboard") {
      await postData();
    }
  }

  const isAI = (name) => name === "AI Assistant";

  const listItems = [
    {
      name: translatedText?.navbar?.routes?.home,
      value: "/home",
      eventName: "Home",
      color: "emerald",
      icon: null
    },
    {
      name: translatedText?.navbar?.routes?.prayers,
      value: "/prayers",
      eventName: "Prayers",
      color: "sky",
      icon: null
    },
    {
      name: translatedText?.navbar?.routes?.quran,
      value: "/quran",
      eventName: "Quran",
      color: "amber",
      icon: null
    },
    {
      name: translatedText?.navbar?.routes?.athkar,
      value: "/mentions",
      eventName: "Athkar",
      color: "rose",
      icon: null
    },
    {
      name: translatedText?.navbar?.routes?.articles,
      value: "/articles",
      eventName: "Articles",
      color: "violet",
      icon: null,
      nestedList: [
        {
          name: translatedText?.navbar?.routes?.articlesNested?.islamicHistory,
          value: "/article/article-islamic-history-001",
          eventName: "Islamic History",
          color: "violet"
        },
        {
          name: translatedText?.navbar?.routes?.articlesNested?.prayerInIslam,
          value: "/article/article-salat-how-to-pray-001",
          eventName: "Prayer in Islam",
          color: "violet"
        },
        {
          name: translatedText?.navbar?.routes?.articlesNested?.womenInIslam,
          value: "/article/article-woman-islam-001",
          eventName: "Women in Islam",
          color: "violet"
        },
        {
          name: translatedText?.navbar?.routes?.articlesNested?.purification,
          value: "/article/article-tahara-wudu-002",
          eventName: "Purification & Ablution",
          color: "violet"
        }
      ]
    },
    {
      name: translatedText?.navbar?.routes?.learn,
      value: "/learn",
      eventName: "Learn",
      color: "orange",
      icon: null,
      nestedList: [
        {
          name: translatedText?.navbar?.routes?.learnNested?.quranTajweed,
          value: "/learn/quran",
          eventName: "Learn Quran & Tajweed",
          color: "orange"
        },
        {
          name: translatedText?.navbar?.routes?.learnNested?.arabic,
          value: "/learn/arabic",
          eventName: "Learn Arabic",
          color: "orange"
        }
      ]
    },
    {
      name: translatedText?.navbar?.routes?.dashboard,
      value: "/signin",
      eventName: "Dashboard",
      color: "slate",
      icon: null
    },
    {
      name: translatedText?.compareRelg?.staticText?.navbar,
      value: "/religion-comparison",
      eventName: "Religion Comparison",
      color: "cyan",
      icon: null
    },
    {
      name: translatedText?.navbar?.routes?.aiAssistant,
      value: "/global-islam-ai",
      eventName: "AI Assistant",
      color: "ai",
      icon: <FaRobot size={16} />
    }
  ];

  const isAIItem = (item) => item.eventName === "AI Assistant";

  // Color mapping for consistent, accessible palette
  const colorMap = {
    emerald: {
      bg: "bg-emerald-50",
      bgHover: "hover:bg-emerald-100",
      text: "text-emerald-700",
      textHover: "hover:text-emerald-900",
      border: "border-emerald-200",
      activeBg: "bg-emerald-600",
      activeText: "text-white",
      dot: "bg-emerald-500",
      ring: "focus-visible:ring-emerald-500"
    },
    sky: {
      bg: "bg-sky-50",
      bgHover: "hover:bg-sky-100",
      text: "text-sky-700",
      textHover: "hover:text-sky-900",
      border: "border-sky-200",
      activeBg: "bg-sky-600",
      activeText: "text-white",
      dot: "bg-sky-500",
      ring: "focus-visible:ring-sky-500"
    },
    amber: {
      bg: "bg-amber-50",
      bgHover: "hover:bg-amber-100",
      text: "text-amber-700",
      textHover: "hover:text-amber-900",
      border: "border-amber-200",
      activeBg: "bg-amber-600",
      activeText: "text-white",
      dot: "bg-amber-500",
      ring: "focus-visible:ring-amber-500"
    },
    rose: {
      bg: "bg-rose-50",
      bgHover: "hover:bg-rose-100",
      text: "text-rose-700",
      textHover: "hover:text-rose-900",
      border: "border-rose-200",
      activeBg: "bg-rose-600",
      activeText: "text-white",
      dot: "bg-rose-500",
      ring: "focus-visible:ring-rose-500"
    },
    violet: {
      bg: "bg-violet-50",
      bgHover: "hover:bg-violet-100",
      text: "text-violet-700",
      textHover: "hover:text-violet-900",
      border: "border-violet-200",
      activeBg: "bg-violet-600",
      activeText: "text-white",
      dot: "bg-violet-500",
      ring: "focus-visible:ring-violet-500"
    },
    orange: {
      bg: "bg-orange-50",
      bgHover: "hover:bg-orange-100",
      text: "text-orange-700",
      textHover: "hover:text-orange-900",
      border: "border-orange-200",
      activeBg: "bg-orange-600",
      activeText: "text-white",
      dot: "bg-orange-500",
      ring: "focus-visible:ring-orange-500"
    },
    slate: {
      bg: "bg-slate-100",
      bgHover: "hover:bg-slate-200",
      text: "text-slate-700",
      textHover: "hover:text-slate-900",
      border: "border-slate-200",
      activeBg: "bg-slate-800",
      activeText: "text-white",
      dot: "bg-slate-500",
      ring: "focus-visible:ring-slate-500"
    },
    cyan: {
      bg: "bg-cyan-50",
      bgHover: "hover:bg-cyan-100",
      text: "text-cyan-700",
      textHover: "hover:text-cyan-900",
      border: "border-cyan-200",
      activeBg: "bg-cyan-600",
      activeText: "text-white",
      dot: "bg-cyan-500",
      ring: "focus-visible:ring-cyan-500"
    },
    ai: {
      bg: "bg-gradient-to-r from-violet-600 via-fuchsia-600 to-indigo-600",
      bgHover: "hover:shadow-[0_12px_35px_rgba(124,58,237,0.55)]",
      text: "text-white",
      textHover: "",
      border: "border-transparent",
      activeBg:
        "bg-gradient-to-r from-violet-600 via-fuchsia-600 to-indigo-600",
      activeText: "text-white",
      dot: "bg-white",
      ring: "focus-visible:ring-violet-500"
    }
  };

  const getColors = (colorKey) => colorMap[colorKey] || colorMap.slate;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur-xl shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* MAIN ROW */}
        <div className="grid grid-cols-[auto_1fr_auto] items-center h-18 sm:h-20 gap-4 sm:gap-6">
          {/* LOGO */}
          <div className="flex items-center shrink-0">
            {logo || (
              <NavLink
                to="/home"
                className="group flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-gray-900 to-black text-white font-extrabold text-xl sm:text-2xl tracking-tight shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 select-none"
              >
                <span className="relative">
                  GI
                  <span className="absolute -bottom-1 left-0 w-full h-[2.5px] bg-yellow-400 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                </span>
              </NavLink>
            )}
          </div>

          {/* DESKTOP NAV */}
          <nav className="hidden lg:flex items-center justify-center gap-1.5 flex-1 px-4">
            {listItems.map((item) => {
              const hasNested = item.nestedList?.length;
              const colors = getColors(item.color);

              if (hasNested) {
                return (
                  <div
                    onClick={async () => handleClick(item)}
                    key={item.eventName}
                    className="relative"
                    onMouseEnter={() => setDesktopDropdown(item.eventName)}
                    onMouseLeave={() => setDesktopDropdown(null)}
                  >
                    <button
                      className={`
                        flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5
                        text-[15px] font-semibold tracking-tight
                        transition-all duration-200
                        ${colors.bg} ${colors.bgHover} ${colors.text} ${colors.textHover}
                        ${desktopDropdown === item.eventName ? `${colors.activeBg} ${colors.activeText} shadow-md` : ""}
                        focus-visible:outline-none focus-visible:ring-2 ${colors.ring} focus-visible:ring-offset-2
                      `}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${colors.dot} shrink-0`}
                      />
                      {item.name}
                      <IoChevronDown
                        size={16}
                        className={`transition-transform duration-300 ${
                          desktopDropdown === item.eventName ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <div
                      className={`absolute left-0 top-[115%] w-80 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl transition-all duration-300 ${
                        desktopDropdown === item.eventName
                          ? "opacity-100 visible translate-y-0"
                          : "opacity-0 invisible -translate-y-2"
                      }`}
                    >
                      <div className="p-2">
                        {item.nestedList.map((nested) => {
                          const nestedColors = getColors(
                            nested.color || item.color
                          );
                          return (
                            <NavLink
                              onClick={async () => handleClick(nested)}
                              key={nested.value}
                              to={nested.value}
                              className={({ isActive }) =>
                                `flex items-center gap-3 rounded-xl px-4 py-3.5 text-[15px] font-medium transition-all duration-200 ${
                                  isActive
                                    ? `${nestedColors.activeBg} ${nestedColors.activeText} shadow-sm`
                                    : `${nestedColors.text} hover:${nestedColors.bgHover} hover:pl-5`
                                }`
                              }
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${nestedColors.dot} shrink-0`}
                              />
                              {nested.name}
                            </NavLink>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <NavLink
                  onClick={async () => handleClick(item)}
                  key={item.value}
                  to={item.value}
                  className={({ isActive }) =>
                    isAIItem(item)
                      ? `
                        flex items-center gap-2 rounded-2xl px-5 py-3 text-[15px] font-bold
                        text-white bg-gradient-to-r from-violet-600 via-fuchsia-600 to-indigo-600
                        bg-[length:200%_200%]
                        animate-[gradient_6s_ease_infinite]
                        shadow-[0_8px_25px_rgba(124,58,237,0.4)]
                        hover:shadow-[0_12px_35px_rgba(124,58,237,0.55)]
                        hover:scale-[1.04]
                        transition-all duration-300
                        relative overflow-hidden
                        before:absolute before:inset-0
                        before:bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.25),transparent)]
                        before:translate-x-[-150%]
                        hover:before:translate-x-[150%]
                        before:transition-transform before:duration-1000
                        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2
                      `
                      : `
                        flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5
                        text-[15px] font-semibold tracking-tight
                        transition-all duration-200
                        ${
                          isActive
                            ? `${colors.activeBg} ${colors.activeText} shadow-md`
                            : `${colors.bg} ${colors.bgHover} ${colors.text} ${colors.textHover}`
                        }
                        focus-visible:outline-none focus-visible:ring-2 ${colors.ring} focus-visible:ring-offset-2
                      `
                  }
                >
                  {!isAIItem(item) && (
                    <span
                      className={`w-2 h-2 rounded-full ${colors.dot} shrink-0`}
                    />
                  )}
                  {isAIItem(item) && <FaRobot size={16} />}
                  {item.name}
                </NavLink>
              );
            })}
          </nav>

          {/* RIGHT SIDE */}
          <div className="flex items-center justify-end gap-3">
            {showLanguages && (
              <div className="hidden lg:flex items-center gap-2.5 shrink-0 rounded-xl border border-gray-200 px-3 py-2 bg-gray-50/80">
                <HiOutlineGlobeAlt className="text-gray-700" size={20} />
                <span className="text-sm font-semibold text-gray-800">
                  {languageSelector}
                </span>
              </div>
            )}

            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden rounded-xl p-2.5 bg-gray-100 hover:bg-gray-200 transition active:scale-95"
              aria-label="Toggle menu"
            >
              {open ? (
                <IoClose size={26} className="text-gray-900" />
              ) : (
                <IoMenu size={26} className="text-gray-900" />
              )}
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        <div
          dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            open ? "max-h-[900px] pb-6" : "max-h-0"
          }`}
        >
          <div className="space-y-2 pt-4 border-t border-gray-100 mt-2">
            {showLanguages && (
              <div className="flex items-center gap-2.5 rounded-2xl border border-gray-200 px-4 py-3 bg-gray-50">
                <HiOutlineGlobeAlt className="text-gray-700" size={20} />
                <span className="text-sm font-semibold text-gray-800">
                  {languageSelector}
                </span>
              </div>
            )}

            {listItems.map((item) => {
              const hasNested = item.nestedList?.length;
              const colors = getColors(item.color);

              if (hasNested) {
                return (
                  <div
                    key={item.eventName}
                    className={`rounded-2xl border ${colors.border} bg-white shadow-sm overflow-hidden`}
                  >
                    <button
                      onClick={() =>
                        setMobileDropdown((prev) =>
                          prev === item.eventName ? null : item.eventName
                        )
                      }
                      className={`
                        flex w-full items-center justify-between px-5 py-4 text-left
                        text-[15px] font-bold
                        transition-all duration-200
                        ${mobileDropdown === item.eventName ? `${colors.bg} ${colors.text}` : `${colors.text} hover:${colors.bg}`}
                        focus-visible:outline-none focus-visible:ring-2 ${colors.ring} focus-visible:ring-inset
                      `}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`w-2.5 h-2.5 rounded-full ${colors.dot} shrink-0`}
                        />
                        {item.name}
                      </span>
                      <IoChevronDown
                        size={18}
                        className={`transition-transform duration-300 ${
                          mobileDropdown === item.eventName ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <div
                      className={`overflow-hidden transition-all duration-300 ease-in-out ${
                        mobileDropdown === item.eventName
                          ? "max-h-96 pb-3"
                          : "max-h-0"
                      }`}
                    >
                      <div className="space-y-1 px-3">
                        {item.nestedList.map((nested) => {
                          const nestedColors = getColors(
                            nested.color || item.color
                          );
                          return (
                            <NavLink
                              onClick={async () => handleClick(nested)}
                              key={nested.value}
                              to={nested.value}
                              onClickCapture={() => setOpen(false)}
                              className={({ isActive }) =>
                                `flex items-center gap-3 rounded-xl px-5 py-3.5 text-[15px] font-medium transition-all duration-200 ${
                                  isActive
                                    ? `${nestedColors.activeBg} ${nestedColors.activeText} shadow-sm`
                                    : `${nestedColors.text} hover:${nestedColors.bgHover} hover:pl-6`
                                }`
                              }
                            >
                              <span
                                className={`w-1.5 h-1.5 rounded-full ${nestedColors.dot} shrink-0`}
                              />
                              {nested.name}
                            </NavLink>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.value}
                  to={item.value}
                  onClick={async () => {
                    await handleClick(item);
                    setOpen(false);
                  }}
                  className={({ isActive }) =>
                    isAIItem(item)
                      ? `
                        flex items-center gap-2 rounded-2xl px-5 py-4 text-[15px] font-bold
                        text-white bg-gradient-to-r from-violet-600 via-fuchsia-600 to-indigo-600
                        shadow-lg
                        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2
                      `
                      : `
                        flex items-center gap-3 rounded-2xl px-5 py-4 text-[15px] font-bold tracking-tight
                        transition-all duration-200
                        ${
                          isActive
                            ? `${colors.activeBg} ${colors.activeText} shadow-md`
                            : `bg-white border ${colors.border} ${colors.text} hover:${colors.bgHover} hover:shadow-sm`
                        }
                        focus-visible:outline-none focus-visible:ring-2 ${colors.ring} focus-visible:ring-offset-2
                      `
                  }
                >
                  {!isAIItem(item) && (
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${colors.dot} shrink-0`}
                    />
                  )}
                  {isAIItem(item) && <FaRobot size={18} />}
                  {item.name}
                </NavLink>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
