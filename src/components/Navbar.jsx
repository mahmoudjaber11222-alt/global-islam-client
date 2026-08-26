import React, {
  useEffect,
  useState,
  useMemo,
  useCallback,
  useRef
} from "react";
import { NavLink } from "react-router-dom";
import { IoMenu, IoClose } from "react-icons/io5";
import { motion, AnimatePresence } from "framer-motion";
import { fireEvent } from "../service/events";
import { getUUID } from "../utils/uuid";
import useLocalStorage from "../hooks/useLocalStorage";
import useStaticText from "../hooks/useStaticText";
import { getLocationInfo } from "../service/location";
import useLanguage from "../hooks/useLanguage";
import { useTheme } from "../context/ThemeProvider";

import { generateColorMap } from "../constants/navConfig";
import AIButton from "./Navbar/AIButton";
import SimpleNavItem from "./Navbar/SimpleNavItem";
import DropdownNavItem from "./Navbar/DropdownNavItem";
import MobileMenuItem from "./Navbar/MobileMenuItem";
import LanguageSelector from "./Navbar/LanguageSelector";

export default function Navbar({ logo }) {
  const { colors, isDark } = useTheme();
  const { translatedText } = useStaticText();
  const { selectedLanguage } = useLanguage();

  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const [storageItem, setStorageItem] = useLocalStorage("session_id", null);

  const mobileMenuRef = useRef(null);

  // Close mobile on outside click
  useEffect(() => {
    if (!isMobileOpen) return;
    const handleClickOutside = (e) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target)) {
        setIsMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMobileOpen]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  // Initialize UUID
  useEffect(() => {
    if (!storageItem) setStorageItem(getUUID());
  }, [setStorageItem, storageItem]);

  // Memoized color map
  const colorMap = useMemo(
    () => generateColorMap(colors, isDark),
    [colors, isDark]
  );
  const getColors = useCallback(
    (key) => colorMap[key] || colorMap.slate,
    [colorMap]
  );

  // Build nav items
  const listItems = useMemo(() => {
    if (!translatedText?.navbar?.routes) return [];
    return [
      {
        name: translatedText.navbar.routes.home,
        value: "/home",
        eventName: "Home",
        color: "emerald"
      },
      {
        name: translatedText.navbar.routes.prayers,
        value: "/prayers",
        eventName: "Prayers",
        color: "sky"
      },
      {
        name: translatedText.navbar.routes.quran,
        value: "/quran",
        eventName: "Quran",
        color: "amber"
      },
      {
        name: translatedText.navbar.routes.athkar,
        value: "/mentions",
        eventName: "Athkar",
        color: "rose"
      },
      {
        name: translatedText.navbar.routes.articles,
        value: "/articles",
        eventName: "Articles",
        color: "violet",
        nestedList: [
          {
            name: translatedText.navbar.routes.articlesNested?.islamicHistory,
            value: "/article/article-islamic-history-001",
            eventName: "Islamic History"
          },
          {
            name: translatedText.navbar.routes.articlesNested?.prayerInIslam,
            value: "/article/article-salat-how-to-pray-001",
            eventName: "Prayer in Islam"
          },
          {
            name: translatedText.navbar.routes.articlesNested?.womenInIslam,
            value: "/article/article-woman-islam-001",
            eventName: "Women in Islam"
          },
          {
            name: translatedText.navbar.routes.articlesNested?.purification,
            value: "/article/article-tahara-wudu-002",
            eventName: "Purification & Ablution"
          }
        ]
      },
      {
        name: translatedText.navbar.routes.learn,
        value: "/learn",
        eventName: "Learn",
        color: "orange",
        nestedList: [
          {
            name: translatedText.navbar.routes.learnNested?.quranTajweed,
            value: "/learn/quran",
            eventName: "Learn Quran & Tajweed"
          },
          {
            name: translatedText.navbar.routes.learnNested?.arabic,
            value: "/learn/arabic",
            eventName: "Learn Arabic"
          }
        ]
      },
      {
        name: translatedText.navbar.routes.dashboard,
        value: "/signin",
        eventName: "Dashboard",
        color: "cyan"
      },
      {
        name: translatedText?.compareRelg?.staticText?.navbar,
        value: "/religion-comparison",
        eventName: "Religion Comparison",
        color: "cyan"
      },
      {
        name: translatedText.navbar.routes.aiAssistant,
        value: "/global-islam-ai",
        eventName: "AI Assistant",
        color: "ai"
      }
    ];
  }, [translatedText]);

  // Analytics
  const handleClick = useCallback(
    async (item) => {
      if (item.eventName === "Dashboard") return;
      try {
        const location = await getLocationInfo();
        await fireEvent("visit", storageItem, location.ip, {
          name: item.eventName,
          countryName: location.country
        });
      } catch (err) {
        console.error("Event tracking failed:", err);
      }
    },
    [storageItem]
  );

  const handleMobileClick = useCallback(
    async (item) => {
      await handleClick(item);
      setIsMobileOpen(false);
      setMobileDropdown(null);
    },
    [handleClick]
  );

  const isAIItem = useCallback((item) => item.eventName === "AI Assistant", []);

  return (
    <header
      className="sticky top-0 z-50 w-full backdrop-blur-xl transition-colors duration-300"
      style={{
        backgroundColor: `${colors.surface}`,
        // borderBottom: `1px solid ${colors.border}`,
        boxShadow: isDark
          ? `0 1px 3px ${colors.surface}50`
          : `0 1px 3px ${colors.quaternary}10`
      }}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 xl:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            {logo || (
              <NavLink
                to="/home"
                className="group flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl font-bold text-base sm:text-lg transition-all duration-300 hover:scale-105 hover:rotate-1"
                style={{
                  backgroundColor: isDark ? colors.surface2 : colors.primary,
                  color: isDark ? colors.primary : colors.surface,
                  boxShadow: `0 0 0 0 transparent`
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = `0 0 20px ${colors.primary}40`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = `0 0 0 0 transparent`;
                }}
              >
                <span className="relative">
                  GI
                  <span
                    className="absolute -bottom-0.5 left-0 w-full h-[2px] rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                    style={{ backgroundColor: colors.accent }}
                  />
                </span>
              </NavLink>
            )}
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {listItems.map((item) => {
              const c = getColors(item.color);
              if (item.nestedList) {
                return (
                  <DropdownNavItem
                    key={item.eventName}
                    item={item}
                    colorConfig={c}
                    isOpen={activeDropdown === item.eventName}
                    onToggle={setActiveDropdown}
                    onItemClick={handleClick}
                  />
                );
              }
              if (isAIItem(item)) {
                return (
                  <AIButton
                    key={item.eventName}
                    item={item}
                    onClick={() => handleClick(item)}
                  />
                );
              }
              return (
                <SimpleNavItem
                  key={item.eventName}
                  item={item}
                  colorConfig={c}
                  onClick={() => handleClick(item)}
                />
              );
            })}
          </nav>

          {/* Right Side: Language + Mobile Toggle */}
          <div className="flex items-center gap-2">
            {/* Desktop Language Selector */}
            <div className="hidden lg:block">
              <LanguageSelector variant="desktop" />
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden rounded-xl p-2.5 transition-all duration-200 active:scale-95 hover:opacity-80 cursor-pointer"
              style={{
                backgroundColor: colors.surface2,
                color: colors.primary
              }}
              aria-label="Toggle menu"
              aria-expanded={isMobileOpen}
            >
              <motion.div
                animate={{ rotate: isMobileOpen ? 90 : 0 }}
                transition={{ duration: 0.2 }}
              >
                {isMobileOpen ? <IoClose size={22} /> : <IoMenu size={22} />}
              </motion.div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileOpen && (
            <motion.div
              ref={mobileMenuRef}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="lg:hidden overflow-hidden"
              dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
            >
              <div
                className="space-y-1.5 py-3 mt-1"
                // style={{ borderTop: `1px solid ${colors.border}` }}
              >
                <div
                  className="pt-3 mt-2"
                  // style={{ borderTop: `1px solid ${colors.border}` }}
                >
                  <LanguageSelector variant="mobile" />
                </div>
                {listItems.map((item) => (
                  <MobileMenuItem
                    key={item.eventName}
                    item={item}
                    colorConfig={getColors(item.color)}
                    isOpen={mobileDropdown === item.eventName}
                    onToggle={setMobileDropdown}
                    onClick={handleMobileClick}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
