import React from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { IoChevronDown } from "react-icons/io5";
import { FaRobot } from "react-icons/fa";
import { useTheme } from "../../context/ThemeProvider";
import { mobileMenuVariants } from "../../constants/navConfig";
import NavIcon from "./NavIcon";

const MobileMenuItem = React.memo(
  ({ item, colorConfig, isOpen, onToggle, onClick }) => {
    const { colors } = useTheme();

    if (item.nestedList) {
      return (
        <div
          className="rounded-xl overflow-hidden transition-shadow duration-300"
          style={{
            backgroundColor: colors.surface,
            border: `1px solid ${colors.border}`,
            boxShadow: isOpen ? `0 4px 12px ${colors.surface}60` : "none"
          }}
        >
          <button
            onClick={() => onToggle(isOpen ? null : item.eventName)}
            className="flex w-full items-center justify-between px-4 py-3.5 text-left text-sm font-semibold transition-all duration-200 active:scale-[0.98] cursor-pointer"
            style={{
              color: isOpen ? colors.primary : colors.secondary,
              backgroundColor: isOpen ? `${colorConfig.dot}12` : "transparent"
            }}
            aria-expanded={isOpen}
          >
            <span className="flex items-center gap-3">
              <NavIcon
                eventName={item.eventName}
                isActive={isOpen}
                colorConfig={colorConfig}
                size={17}
              />
              {item.name}
            </span>
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
            >
              <IoChevronDown size={18} style={{ color: colors.tertiary }} />
            </motion.div>
          </button>

          <AnimatePresence>
            {isOpen && (
              <motion.div
                variants={mobileMenuVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div
                  className="space-y-1 px-2 pb-2 pt-1"
                  style={{ borderTop: `1px solid ${colors.border}` }}
                >
                  {item.nestedList.map((nested, idx) => (
                    <motion.div
                      key={nested.value}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05, duration: 0.2 }}
                    >
                      <NavLink
                        to={nested.value}
                        onClick={() => onClick(nested)}
                        className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm transition-all duration-200 active:scale-[0.98]"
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
                              className="w-1.5 h-1.5 rounded-full shrink-0"
                              style={{
                                backgroundColor: isActive
                                  ? colorConfig.dot
                                  : colors.tertiary
                              }}
                            />
                            {nested.name}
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

    if (item.eventName === "AI Assistant") {
      return (
        <NavLink
          to={item.value}
          onClick={() => onClick(item)}
          className="group flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-bold shadow-lg transition-all duration-300 active:scale-[0.98] hover:shadow-xl hover:brightness-110"
          style={{
            background: "linear-gradient(135deg, #7c3aed, #4f46e5, #db2777)",
            backgroundSize: "200% 200%",
            color: "#ffffff",
            boxShadow: "0 4px 20px rgba(124,58,237,0.3)"
          }}
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-white" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
          </span>
          <FaRobot
            size={17}
            className="transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
          />
          <span className="tracking-wide">{item.name}</span>
        </NavLink>
      );
    }

    return (
      <NavLink
        to={item.value}
        onClick={() => onClick(item)}
        className="group flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold transition-all duration-300 active:scale-[0.98]"
        style={({ isActive }) => ({
          backgroundColor: isActive ? undefined : colors.surface,
          border: isActive ? undefined : `1px solid ${colors.border}`,
          color: isActive ? undefined : colors.secondary,
          boxShadow: isActive ? `0 4px 12px ${colorConfig.dot}30` : undefined
        })}
      >
        {({ isActive }) => (
          <>
            <span
              className={`absolute inset-0 rounded-xl transition-all duration-300 ${
                isActive
                  ? `${colorConfig.activeBg} ${colorConfig.activeText}`
                  : ""
              }`}
              style={{ zIndex: -1 }}
            />
            <NavIcon
              eventName={item.eventName}
              isActive={isActive}
              colorConfig={colorConfig}
              size={17}
            />
            <span className="relative">
              {item.name}
              {!isActive && (
                <span
                  className="absolute -bottom-0.5 left-0 w-0 h-[2px] rounded-full transition-all duration-300 group-hover:w-full"
                  style={{ backgroundColor: colorConfig.dot }}
                />
              )}
            </span>
          </>
        )}
      </NavLink>
    );
  }
);

export default MobileMenuItem;
