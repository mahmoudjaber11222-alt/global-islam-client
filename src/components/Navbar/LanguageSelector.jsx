import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IoLanguage, IoChevronDown } from "react-icons/io5";
import { useTheme } from "../../context/ThemeProvider";
import useLanguage from "../../hooks/useLanguage";

const dropdownVariants = {
  hidden: { opacity: 0, y: -6, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1 }
};

const LanguageSelector = React.memo(({ variant = "desktop" }) => {
  const { colors } = useTheme();
  const { selectedLanguage, handleLanguage, languages } = useLanguage();

  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const current = languages?.find((l) => l.code === selectedLanguage) || {
    code: selectedLanguage,
    name: selectedLanguage?.toUpperCase(),
    flag: "🌐"
  };

  const isMobile = variant === "mobile";

  return (
    <div ref={ref} className={`relative ${isMobile ? "w-full" : ""}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-1.5 rounded-xl transition-all duration-300 active:scale-95 ${
          isMobile
            ? "w-full justify-between px-4 py-3.5 text-sm font-semibold"
            : "justify-center px-3 py-2 text-xs font-medium hover:shadow-sm"
        }`}
        style={{
          backgroundColor: isOpen ? `${colors.accent}10` : colors.surface2,
          color: isOpen ? colors.accent : colors.primary,
          border: `1px solid ${isOpen ? colors.accent + "40" : colors.border}`,
          boxShadow: isOpen ? `0 0 16px ${colors.accent}15` : "none"
        }}
        aria-expanded={isOpen}
        aria-label="Select language"
      >
        <span className="flex items-center gap-2">
          <IoLanguage
            size={isMobile ? 17 : 14}
            className={`transition-all duration-300 ${isOpen ? "scale-110" : ""}`}
          />
          <span className="uppercase tracking-wider">{current.code}</span>
        </span>
        <IoChevronDown
          size={14}
          className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          style={{ color: isOpen ? colors.accent : colors.tertiary }}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={dropdownVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
            className={`z-50 overflow-hidden rounded-xl shadow-2xl backdrop-blur-xl ${
              isMobile
                ? "relative mt-1.5 w-full"
                : "absolute right-0 top-full mt-2 w-48"
            }`}
            style={{
              backgroundColor: `${colors.surface}f2`,
              border: `1px solid ${colors.border}`,
              boxShadow: `0 20px 25px -5px ${colors.surface}90, 0 8px 10px -6px ${colors.surface}60`
            }}
          >
            {/* Accent top line */}
            <div
              className="h-0.5 w-full"
              style={{
                background: `linear-gradient(to right, ${colors.accent}, transparent)`
              }}
            />

            {/* Scrollable list */}
            <div
              className="p-1.5 space-y-0.5 max-h-64 overflow-y-auto overscroll-contain"
              style={{
                scrollbarWidth: "thin",
                scrollbarColor: `${colors.border} transparent`
              }}
            >
              {languages?.map((lang) => {
                const active = selectedLanguage === lang.code;
                return (
                  <button
                    key={lang.code}
                    onClick={() => {
                      handleLanguage(lang.code);
                      setIsOpen(false);
                    }}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-xs xl:text-sm transition-all duration-200 active:scale-[0.98] ${
                      active ? "font-semibold" : "font-medium"
                    }`}
                    style={{
                      backgroundColor: active
                        ? `${colors.accent}12`
                        : "transparent",
                      color: active ? colors.primary : colors.secondary
                    }}
                    onMouseEnter={(e) => {
                      if (!active) {
                        e.currentTarget.style.backgroundColor = `${colors.accent}08`;
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!active) {
                        e.currentTarget.style.backgroundColor = "transparent";
                      }
                    }}
                  >
                    <span className="text-base leading-none">{lang.flag}</span>
                    <span className="flex-1 text-left">{lang.name}</span>
                    {active && (
                      <span
                        className="h-2 w-2 rounded-full shadow-sm shrink-0"
                        style={{
                          backgroundColor: colors.accent,
                          boxShadow: `0 0 8px ${colors.accent}60`
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});

export default LanguageSelector;
