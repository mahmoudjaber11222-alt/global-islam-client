import React from "react";
import { NavLink } from "react-router-dom";
import { FaRobot } from "react-icons/fa";
import { useTheme } from "../../context/ThemeProvider";

const AIButton = React.memo(({ item, onClick }) => {
  const { colors } = useTheme();

  return (
    <NavLink
      to={item.value}
      onClick={onClick}
      className="group relative flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-300 overflow-hidden shrink-0 border"
      style={({ isActive }) => ({
        color: isActive ? colors.primary : "#d4a853",
        backgroundColor: isActive ? "rgba(212,168,83,0.15)" : "transparent",
        borderColor: isActive ? "#d4a853" : "#2a2a35",
        boxShadow: isActive
          ? "0 0 24px rgba(212,168,83,0.25), 0 0 0 1px rgba(212,168,83,0.4)"
          : "0 0 0 0 rgba(212,168,83,0)"
      })}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "#d4a853";
        e.currentTarget.style.boxShadow =
          "0 0 24px rgba(212,168,83,0.2), 0 0 0 1px rgba(212,168,83,0.35)";
        e.currentTarget.style.backgroundColor = "rgba(212,168,83,0.08)";
      }}
      onMouseLeave={(e) => {
        const isActive =
          e.currentTarget.getAttribute("aria-current") === "page";
        e.currentTarget.style.borderColor = isActive ? "#d4a853" : "#2a2a35";
        e.currentTarget.style.boxShadow = isActive
          ? "0 0 24px rgba(212,168,83,0.25), 0 0 0 1px rgba(212,168,83,0.4)"
          : "0 0 0 0 rgba(212,168,83,0)";
        e.currentTarget.style.backgroundColor = isActive
          ? "rgba(212,168,83,0.15)"
          : "transparent";
      }}
    >
      {/* Animated ping dot */}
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
        size={14}
        className="transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110 shrink-0"
      />
      <span className="tracking-wide whitespace-nowrap">{item.name}</span>

      {/* Shimmer effect */}
      <span className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </NavLink>
  );
});

export default AIButton;
