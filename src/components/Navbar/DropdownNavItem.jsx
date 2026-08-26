import React, { useRef, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { IoChevronDown } from "react-icons/io5";
import { useTheme } from "../../context/ThemeProvider";
import { dropdownVariants } from "../../constants/navConfig";
import NavIcon from "./NavIcon";

const itemVariants = {
  hidden: { opacity: 0, x: -8 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.04, duration: 0.2 }
  })
};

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
          className={`group flex items-center gap-2 sm:rounded-lg px-3 py-2 text-xs xl:text-sm font-medium transition-all duration-300 whitespace-nowrap ${
            isOpen
              ? `${colorConfig.activeBg} ${colorConfig.activeText} shadow-md`
              : `${colorConfig.hoverBg}`
          }`}
          style={{ color: isOpen ? undefined : colors.secondary }}
          aria-expanded={isOpen}
          aria-haspopup="true"
        >
          <NavIcon
            eventName={item.eventName}
            isActive={isOpen}
            colorConfig={colorConfig}
          />
          <span className="relative">
            {item.name}
            <span
              className="absolute -bottom-0.5 left-0 w-0 h-[2px] rounded-full transition-all duration-300 group-hover:w-full"
              style={{
                backgroundColor: isOpen ? "currentColor" : colorConfig.dot,
                opacity: isOpen ? 1 : 0.6
              }}
            />
          </span>
          <IoChevronDown
            size={13}
            className={`transition-transform duration-300 shrink-0 ${
              isOpen ? "rotate-180" : "group-hover:translate-y-0.5"
            }`}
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
              transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
              className="absolute left-0 top-full mt-2 w-60 rounded-xl shadow-2xl overflow-hidden z-50 backdrop-blur-lg"
              style={{
                backgroundColor: `${colors.surface}f0`,
                border: `1px solid ${colors.border}`,
                boxShadow: `0 20px 25px -5px ${colors.surface}80, 0 8px 10px -6px ${colors.surface}60`
              }}
            >
              <div
                className="h-0.5 w-full"
                style={{
                  background: `linear-gradient(to right, ${colorConfig.dot}, transparent)`
                }}
              />
              <div className="p-1.5 space-y-0.5">
                {item.nestedList.map((nested, index) => (
                  <motion.div
                    key={nested.value}
                    custom={index}
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    <NavLink
                      to={nested.value}
                      onClick={() => onItemClick(nested)}
                      className="group/item flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-xs xl:text-sm transition-all duration-200"
                      style={({ isActive }) => ({
                        backgroundColor: isActive
                          ? `${colorConfig.dot}15`
                          : "transparent",
                        color: isActive ? colors.primary : colors.secondary,
                        fontWeight: isActive ? 600 : 500
                      })}
                    >
                      {({ isActive }) => (
                        <>
                          <span
                            className="w-1.5 h-1.5 rounded-full transition-all duration-300 group-hover/item:scale-125 shrink-0"
                            style={{
                              backgroundColor: isActive
                                ? colorConfig.dot
                                : colors.tertiary
                            }}
                          />
                          <span className="relative">
                            {nested.name}
                            <span
                              className="absolute -bottom-0.5 left-0 w-0 h-[1.5px] rounded-full transition-all duration-300 group-hover/item:w-full"
                              style={{ backgroundColor: colorConfig.dot }}
                            />
                          </span>
                        </>
                      )}
                    </NavLink>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }
);

export default DropdownNavItem;
