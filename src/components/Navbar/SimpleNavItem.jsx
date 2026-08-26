import React from "react";
import { NavLink } from "react-router-dom";
import { useTheme } from "../../context/ThemeProvider";
import NavIcon from "./NavIcon";

const SimpleNavItem = React.memo(({ item, colorConfig, onClick }) => {
  const { colors } = useTheme();

  return (
    <NavLink
      to={item.value}
      onClick={onClick}
      className="group relative flex items-center gap-2 rounded-lg px-3 py-2 text-xs xl:text-sm font-medium transition-all duration-300 overflow-hidden"
      style={({ isActive }) => ({
        color: isActive ? undefined : colors.secondary,
        backgroundColor: isActive ? undefined : "transparent",
        boxShadow: isActive ? `0 4px 12px ${colorConfig.dot}25` : undefined
      })}
    >
      {({ isActive }) => (
        <>
          <span
            className={`absolute inset-0 rounded-lg transition-all duration-300 ${
              isActive
                ? `${colorConfig.activeBg} ${colorConfig.activeText} shadow-md ${colorConfig.glow}`
                : `${colorConfig.hoverBg} hover:shadow-sm`
            }`}
            style={{ zIndex: -1 }}
          />
          <NavIcon
            eventName={item.eventName}
            isActive={isActive}
            colorConfig={colorConfig}
          />
          <span className="relative">
            {item.name}
            <span
              className="absolute -bottom-0.5 left-0 w-0 h-[2px] rounded-full transition-all duration-300 group-hover:w-full"
              style={{ backgroundColor: colorConfig.dot }}
            />
          </span>
          <span
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"
            style={{
              background: `radial-gradient(circle at center, ${colorConfig.dot}15 0%, transparent 70%)`
            }}
          />
        </>
      )}
    </NavLink>
  );
});

export default SimpleNavItem;
