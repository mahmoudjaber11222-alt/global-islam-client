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

function Navbar({ logo, languageSelector, showLanguages = true }) {
  const { translatedText } = useStaticText();

  const [open, setOpen] = useState(false);
  const [desktopDropdown, setDesktopDropdown] = useState(null);
  const [generateUUID, setGenerateUUID] = useState(null);
  const [mobileDropdown, setMobileDropdown] = useState(null);

  const [storageItem, setStorageItem] = useLocalStorage(
    "session_id",
    generateUUID,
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
        countryName: country,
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
    },
    {
      name: translatedText?.navbar?.routes?.prayers,
      value: "/prayers",
      eventName: "Prayers",
    },
    {
      name: translatedText?.navbar?.routes?.quran,
      value: "/quran",
      eventName: "Quran",
    },
    {
      name: translatedText?.navbar?.routes?.athkar,
      value: "/mentions",
      eventName: "Athkar",
    },

    {
      name: translatedText?.navbar?.routes?.articles,
      value: "/articles",
      eventName: "Articles",
      nestedList: [
        {
          name: translatedText?.navbar?.routes?.articlesNested?.islamicHistory,
          value: "/article/article-islamic-history-001",
          eventName: "Islamic History",
        },
        {
          name: translatedText?.navbar?.routes?.articlesNested?.prayerInIslam,
          value: "/article/article-salat-how-to-pray-001",
          eventName: "Prayer in Islam",
        },
        {
          name: translatedText?.navbar?.routes?.articlesNested?.womenInIslam,
          value: "/article/article-woman-islam-001",
          eventName: "Women in Islam",
        },
        {
          name: translatedText?.navbar?.routes?.articlesNested?.purification,
          value: "/article/article-tahara-wudu-002",
          eventName: "Purification & Ablution",
        },
      ],
    },

    {
      name: translatedText?.navbar?.routes?.learn,
      value: "/learn",
      eventName: "Learn",
      nestedList: [
        {
          name: translatedText?.navbar?.routes?.learnNested?.quranTajweed,
          value: "/learn/quran",
          eventName: "Learn Quran & Tajweed",
        },
        {
          name: translatedText?.navbar?.routes?.learnNested?.arabic,
          value: "/learn/arabic",
          eventName: "Learn Arabic",
        },
      ],
    },

    {
      name: translatedText?.navbar?.routes?.dashboard,
      value: "/signin",
      eventName: "Dashboard",
    },
    {
      name: translatedText?.compareRelg?.staticText?.navbar,
      value: "/religion-comparison",
      eventName: "Religion Comparison",
    },
    {
      name: translatedText?.navbar?.routes?.aiAssistant,
      value: "/global-islam-ai",
      eventName: "AI Assistant",
    },
  ];

  const isAIItem = (item) => item.eventName === "AI Assistant";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* MAIN ROW */}
        <div className="grid grid-cols-[auto_1fr_auto] items-center h-16 gap-6">
          {/* LOGO */}
          <div className="flex items-center shrink-0">
            {logo || (
              <NavLink
                to="/home"
                className="group flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-br from-gray-900 to-black text-white font-extrabold text-lg tracking-tight shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300 select-none"
              >
                <span className="relative">
                  GI
                  <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-white/40 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                </span>
              </NavLink>
            )}
          </div>

          {/* DESKTOP NAV */}
          <nav className="hidden lg:flex items-center justify-center gap-1 flex-1 px-4">
            {listItems.map((item) => {
              const hasNested = item.nestedList?.length;

              if (hasNested) {
                return (
                  <div
                    onClick={async () => handleClick(item)}
                    key={item.eventName}
                    className="relative"
                    onMouseEnter={() => setDesktopDropdown(item.eventName)}
                    onMouseLeave={() => setDesktopDropdown(null)}
                  >
                    <button className="flex items-center gap-1 whitespace-nowrap rounded-xl px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 transition">
                      {item.name}
                      <IoChevronDown
                        size={14}
                        className={`transition-transform duration-300 ${
                          desktopDropdown === item.eventName ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <div
                      className={`absolute left-0 top-[115%] w-72 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl transition-all duration-300 ${
                        desktopDropdown === item.eventName
                          ? "opacity-100 visible translate-y-0"
                          : "opacity-0 invisible -translate-y-2"
                      }`}
                    >
                      <div className="p-2">
                        {item.nestedList.map((nested) => (
                          <NavLink
                            onClick={async () => handleClick(nested)}
                            key={nested.value}
                            to={nested.value}
                            className={({ isActive }) =>
                              `block rounded-xl px-4 py-3 text-sm transition-all duration-200 ${
                                isActive
                                  ? "bg-green-600 text-white"
                                  : "text-gray-700 hover:bg-gray-100"
                              }`
                            }
                          >
                            {nested.name}
                          </NavLink>
                        ))}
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
                      flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold
                      text-white bg-gradient-to-r from-violet-600 via-fuchsia-600 to-indigo-600
                      bg-[length:200%_200%]
                      animate-[gradient_6s_ease_infinite]
                      shadow-[0_10px_30px_rgba(124,58,237,0.35)]
                      hover:shadow-[0_14px_40px_rgba(124,58,237,0.5)]
                      hover:scale-[1.03]
                      transition-all duration-300
                      relative overflow-hidden
                      before:absolute before:inset-0
                      before:bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.22),transparent)]
                      before:translate-x-[-150%]
                      hover:before:translate-x-[150%]
                      before:transition-transform before:duration-1000
                    `
                      : `
                      whitespace-nowrap rounded-xl px-3 py-2 text-sm font-medium
                      transition-all duration-200
                      ${
                        isActive
                          ? "bg-green-600 text-white"
                          : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                      }
                    `
                  }
                >
                  {isAIItem(item) && <FaRobot size={14} />}
                  {item.name}
                </NavLink>
              );
            })}
          </nav>

          {/* RIGHT SIDE */}
          <div className="flex items-center justify-end gap-3">
            {showLanguages && (
              <div className="hidden lg:flex items-center gap-2 shrink-0">
                <HiOutlineGlobeAlt className="text-gray-600" size={18} />
                {languageSelector}
              </div>
            )}

            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden rounded-xl p-2 hover:bg-gray-100 transition"
            >
              {open ? <IoClose size={22} /> : <IoMenu size={22} />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            open ? "max-h-[900px] pb-5" : "max-h-0"
          }`}
        >
          <div className="space-y-2 pt-3">
            {showLanguages && (
              <div className="mt-3 flex items-center gap-2 rounded-2xl border border-gray-200 px-4 py-3">
                <HiOutlineGlobeAlt className="text-gray-600" size={18} />
                {languageSelector}
              </div>
            )}
            {listItems.map((item) => {
              const hasNested = item.nestedList?.length;

              if (hasNested) {
                return (
                  <div key={item.eventName} className="rounded-2xl bg-gray-50">
                    <button
                      onClick={() =>
                        setMobileDropdown((prev) =>
                          prev === item.eventName ? null : item.eventName,
                        )
                      }
                      className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-gray-800"
                    >
                      {item.name}
                      <IoChevronDown
                        className={`transition-transform duration-300 ${
                          mobileDropdown === item.eventName ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        mobileDropdown === item.eventName
                          ? "max-h-96 pb-3"
                          : "max-h-0"
                      }`}
                    >
                      <div className="space-y-1 px-2">
                        {item.nestedList.map((nested) => (
                          <NavLink
                            onClick={async () => handleClick(nested)}
                            key={nested.value}
                            to={nested.value}
                            onClickCapture={() => setOpen(false)}
                            className={({ isActive }) =>
                              `block rounded-xl px-4 py-3 text-sm transition-all duration-200 ${
                                isActive
                                  ? "bg-green-600 text-white"
                                  : "text-gray-700 hover:bg-white"
                              }`
                            }
                          >
                            {nested.name}
                          </NavLink>
                        ))}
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
                      flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold
                      text-white bg-gradient-to-r from-violet-600 via-fuchsia-600 to-indigo-600
                      `
                      : `
                      block rounded-2xl px-4 py-3 text-sm font-medium
                      transition-all duration-200
                      ${
                        isActive
                          ? "bg-green-600 text-white"
                          : "bg-gray-50 text-gray-700 hover:bg-gray-100"
                      }
                    `
                  }
                >
                  {isAIItem(item) && <FaRobot size={14} />}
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
