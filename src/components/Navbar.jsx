import React, {
  useEffect,
  useState,
  useMemo,
  useCallback,
  useRef
} from "react";
import { NavLink } from "react-router-dom";
import { IoMenu, IoClose, IoChevronDown } from "react-icons/io5";
import { FaRobot } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { fireEvent } from "../service/events";
import { getUUID } from "../utils/uuid";
import useLocalStorage from "../hooks/useLocalStorage";
import useStaticText from "../hooks/useStaticText";
import { getLocationInfo } from "../service/location";
import useLanguage from "../hooks/useLanguage";
import { useTheme } from "../context/ThemeProvider";

// ── Theme-aware color generator ───────────────────────────

const generateColorMap = (colors, isDark) => ({
  emerald: {
    activeBg: isDark ? "bg-emerald-700" : "bg-emerald-600",
    activeText: "text-white",
    text: isDark ? `text-[${colors.secondary}]` : `text-[${colors.secondary}]`,
    hoverBg: isDark ? `hover:bg-[${colors.surface2}]` : `hover:bg-emerald-50`,
    dot: isDark ? colors.success : "#10b981",
    border: isDark ? colors.border : "#d1fae5"
  },
  sky: {
    activeBg: isDark ? "bg-sky-700" : "bg-sky-600",
    activeText: "text-white",
    text: isDark ? `text-[${colors.secondary}]` : `text-[${colors.secondary}]`,
    hoverBg: isDark ? `hover:bg-[${colors.surface2}]` : `hover:bg-sky-50`,
    dot: isDark ? colors.accent : "#0ea5e9",
    border: isDark ? colors.border : "#e0f2fe"
  },
  amber: {
    activeBg: isDark ? "bg-amber-700" : "bg-amber-600",
    activeText: "text-white",
    text: isDark ? `text-[${colors.secondary}]` : `text-[${colors.secondary}]`,
    hoverBg: isDark ? `hover:bg-[${colors.surface2}]` : `hover:bg-amber-50`,
    dot: isDark ? colors.accent : "#f59e0b",
    border: isDark ? colors.border : "#fef3c7"
  },
  rose: {
    activeBg: isDark ? "bg-rose-700" : "bg-rose-600",
    activeText: "text-white",
    text: isDark ? `text-[${colors.secondary}]` : `text-[${colors.secondary}]`,
    hoverBg: isDark ? `hover:bg-[${colors.surface2}]` : `hover:bg-rose-50`,
    dot: isDark ? colors.error : "#f43f5e",
    border: isDark ? colors.border : "#ffe4e6"
  },
  violet: {
    activeBg: isDark ? "bg-violet-700" : "bg-violet-600",
    activeText: "text-white",
    text: isDark ? `text-[${colors.secondary}]` : `text-[${colors.secondary}]`,
    hoverBg: isDark ? `hover:bg-[${colors.surface2}]` : `hover:bg-violet-50`,
    dot: isDark ? colors.accent : "#8b5cf6",
    border: isDark ? colors.border : "#ede9fe"
  },
  orange: {
    activeBg: isDark ? "bg-orange-700" : "bg-orange-600",
    activeText: "text-white",
    text: isDark ? `text-[${colors.secondary}]` : `text-[${colors.secondary}]`,
    hoverBg: isDark ? `hover:bg-[${colors.surface2}]` : `hover:bg-orange-50`,
    dot: isDark ? colors.accent : "#f97316",
    border: isDark ? colors.border : "#ffedd5"
  },
  slate: {
    activeBg: isDark ? `bg-[${colors.surface2}]` : "bg-slate-700",
    activeText: isDark ? `text-[${colors.primary}]` : "text-white",
    text: isDark ? `text-[${colors.secondary}]` : `text-[${colors.secondary}]`,
    hoverBg: isDark ? `hover:bg-[${colors.surface2}]` : `hover:bg-slate-100`,
    dot: isDark ? colors.quaternary : "#64748b",
    border: isDark ? colors.border : "#e2e8f0"
  },
  cyan: {
    activeBg: isDark ? "bg-cyan-700" : "bg-cyan-600",
    activeText: "text-white",
    text: isDark ? `text-[${colors.secondary}]` : `text-[${colors.secondary}]`,
    hoverBg: isDark ? `hover:bg-[${colors.surface2}]` : `hover:bg-cyan-50`,
    dot: isDark ? colors.accent : "#06b6d4",
    border: isDark ? colors.border : "#cffafe"
  },
  ai: {
    activeBg: "bg-gradient-to-r from-violet-600 to-indigo-600",
    activeText: "text-white",
    text: "text-white",
    hoverBg: "",
    dot: "#ffffff",
    border: "transparent"
  }
});

const dropdownVariants = {
  hidden: { opacity: 0, y: -4, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1 }
};

// ── Sub-components ────────────────────────────────────────

const AIButton = React.memo(({ item, onClick }) => {
  const { colors } = useTheme();
  return (
    <NavLink
      to={item.value}
      onClick={onClick}
      className="group relative flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-300 overflow-hidden shrink-0"
      style={({ isActive }) => ({
        color: colors.primary,
        backgroundColor: isActive ? "#d4a853" : undefined
      })}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "#d4a853";
        e.currentTarget.style.boxShadow =
          "0 0 20px rgba(212,168,83,0.15), 0 0 0 1px rgba(212,168,83,0.3)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "#2a2a35";
        e.currentTarget.style.boxShadow = "0 0 0 0 rgba(212,168,83,0)";
      }}
    >
      <span className="relative flex h-1.5 w-1.5">
        <span
          className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
          style={{ backgroundColor: "#d4a853" }}
        />
        <span
          className="relative inline-flex rounded-full h-1.5 w-1.5"
          style={{ backgroundColor: "#d4a853" }}
        />
      </span>
      <FaRobot
        size={13}
        className="transition-transform duration-300 group-hover:rotate-12 shrink-0"
        style={({ isActive }) => ({
          color: isActive ? colors.primary : "#d4a853"
        })}
      />
      <span className="tracking-wide whitespace-nowrap">{item.name}</span>
    </NavLink>
  );
});

const SimpleNavItem = React.memo(({ item, colorConfig, onClick }) => {
  const { colors } = useTheme();

  return (
    <NavLink
      to={item.value}
      onClick={onClick}
      className={({ isActive }) =>
        `flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs xl:text-sm font-medium transition-all duration-200 whitespace-nowrap ${
          isActive
            ? `${colorConfig.activeBg} ${colorConfig.activeText} shadow-sm`
            : `hover:${colorConfig.hoverBg}`
        }`
      }
      style={({ isActive }) => ({
        color: isActive ? undefined : colors.secondary
      })}
    >
      <span className="w-1.5 h-1.5 rounded-full shrink-0" />
      {item.name}
    </NavLink>
  );
});

const DropdownNavItem = React.memo(
  ({ item, colorConfig, isOpen, onToggle, onItemClick }) => {
    const { colors } = useTheme();
    const dropdownRef = useRef(null);

    useEffect(() => {
      if (!isOpen) return;
      const handleClickOutside = (e) => {
        if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
          onToggle(null);
        }
      };
      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }, [isOpen, onToggle]);

    return (
      <div ref={dropdownRef} className="relative">
        <button
          onClick={() => onToggle(isOpen ? null : item.eventName)}
          onMouseEnter={() => onToggle(item.eventName)}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs xl:text-sm font-medium transition-all duration-200 whitespace-nowrap ${
            isOpen
              ? `${colorConfig.activeBg} ${colorConfig.activeText}`
              : `hover:${colorConfig.hoverBg}`
          }`}
          style={{ color: isOpen ? undefined : colors.secondary }}
          aria-expanded={isOpen}
          aria-haspopup="true"
        >
          <span
            className="w-1.5 h-1.5 rounded-full shrink-0"
            style={{
              backgroundColor: isOpen ? "transparent" : colorConfig.dot
            }}
          />
          {item.name}
          <IoChevronDown
            size={13}
            className={`transition-transform duration-200 shrink-0 ${isOpen ? "rotate-180" : ""}`}
            style={{ color: isOpen ? undefined : colors.tertiary }}
          />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              variants={dropdownVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="absolute left-0 top-full mt-1.5 w-56 rounded-xl shadow-2xl overflow-hidden z-50"
              style={{
                backgroundColor: colors.surface,
                border: `1px solid ${colors.border}`
              }}
            >
              <div className="p-1">
                {item.nestedList.map((nested) => (
                  <NavLink
                    key={nested.value}
                    to={nested.value}
                    onClick={() => onItemClick(nested)}
                    className={({ isActive }) =>
                      `flex items-center gap-2 rounded-lg px-3 py-2 text-xs xl:text-sm transition-colors duration-150 ${
                        isActive ? "font-semibold" : ""
                      }`
                    }
                    style={({ isActive }) => ({
                      backgroundColor: isActive
                        ? colors.surface2
                        : "transparent",
                      color: isActive ? colors.primary : colors.secondary
                    })}
                  >
                    {nested.name}
                  </NavLink>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }
);

const MobileMenuItem = React.memo(
  ({ item, colorConfig, isOpen, onToggle, onClick }) => {
    const { colors } = useTheme();

    if (item.nestedList) {
      return (
        <div
          className="rounded-xl overflow-hidden"
          style={{
            backgroundColor: colors.surface,
            border: `1px solid ${colors.border}`
          }}
        >
          <button
            onClick={() => onToggle(isOpen ? null : item.eventName)}
            className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-semibold transition-colors"
            style={{
              color: isOpen ? colors.primary : colors.secondary,
              backgroundColor: isOpen ? colors.surface2 : "transparent"
            }}
            aria-expanded={isOpen}
          >
            <span className="flex items-center gap-2">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: colorConfig.dot }}
              />
              {item.name}
            </span>
            <IoChevronDown
              size={16}
              className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
              style={{ color: colors.tertiary }}
            />
          </button>
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="space-y-0.5 px-2 pb-2">
                  {item.nestedList.map((nested) => (
                    <NavLink
                      key={nested.value}
                      to={nested.value}
                      onClick={() => onClick(nested)}
                      className={({ isActive }) =>
                        `block rounded-lg px-4 py-2.5 text-sm transition-colors ${
                          isActive ? "font-medium" : ""
                        }`
                      }
                      style={({ isActive }) => ({
                        backgroundColor: isActive
                          ? colors.surface2
                          : "transparent",
                        color: isActive ? colors.primary : colors.secondary
                      })}
                    >
                      {nested.name}
                    </NavLink>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      );
    }

    if (item.eventName === "AI Assistant") {
      return (
        <NavLink
          to={item.value}
          onClick={() => onClick(item)}
          className="flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-bold shadow-lg"
          style={{
            background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
            color: "#ffffff"
          }}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-white" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
          </span>
          <FaRobot size={16} />
          {item.name}
        </NavLink>
      );
    }

    return (
      <NavLink
        to={item.value}
        onClick={() => onClick(item)}
        className={({ isActive }) =>
          `flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
            isActive
              ? `${colorConfig.activeBg} ${colorConfig.activeText} shadow-sm`
              : ""
          }`
        }
        style={({ isActive }) => ({
          backgroundColor: isActive ? undefined : colors.surface,
          border: isActive ? undefined : `1px solid ${colors.border}`,
          color: isActive ? undefined : colors.secondary
        })}
      >
        <span
          className="w-2 h-2 rounded-full shrink-0"
          style={{ backgroundColor: colorConfig.dot }}
        />
        {item.name}
      </NavLink>
    );
  }
);

// ── Main Component ────────────────────────────────────────

export default function Navbar({ logo }) {
  const { colors, isDark } = useTheme();
  const { translatedText } = useStaticText();
  const { selectedLanguage } = useLanguage();

  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const [storageItem, setStorageItem] = useLocalStorage("session_id", null);

  const mobileMenuRef = useRef(null);

  // Close on outside click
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

  // Initialize UUID once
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

  // Memoized list items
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

  // Fire-and-forget analytics
  const handleClick = useCallback(
    async (item) => {
      if (item.eventName === "Dashboard") return;
      try {
        console.log("fired");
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
        backgroundColor: `${colors.surface}f2`,
        borderBottom: `1px solid ${colors.border}`,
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
                className="group flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl font-bold text-base sm:text-lg transition-all duration-300 hover:scale-105"
                style={{
                  backgroundColor: isDark ? colors.surface2 : colors.primary,
                  color: isDark ? colors.primary : colors.surface
                }}
              >
                <span className="relative">
                  GI
                  <span
                    className="absolute -bottom-0.5 left-0 w-full h-[2px] rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300"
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

          {/* Right Side - Mobile Toggle Only */}
          <div className="flex items-center">
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden rounded-lg p-2 transition-all duration-200 active:scale-95 hover:opacity-80"
              style={{
                backgroundColor: colors.surface2,
                color: colors.primary
              }}
              aria-label="Toggle menu"
              aria-expanded={isMobileOpen}
            >
              {isMobileOpen ? <IoClose size={22} /> : <IoMenu size={22} />}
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
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="lg:hidden overflow-hidden"
              dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
            >
              <div
                className="space-y-1.5 py-3 mt-1"
                style={{ borderTop: `1px solid ${colors.border}` }}
              >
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
