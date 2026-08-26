import React from "react";
import { getNavIcon } from "../../constants/navConfig";

const NavIcon = React.memo(
  ({ eventName, isActive, colorConfig, size = 15 }) => {
    const Icon = getNavIcon(eventName);
    if (!Icon)
      return (
        <span
          className="w-1.5 h-1.5 rounded-full shrink-0"
          style={{ backgroundColor: colorConfig.dot }}
        />
      );

    return (
      <span className="relative flex items-center justify-center shrink-0">
        <Icon
          size={size}
          className={`transition-all duration-300 ${
            isActive
              ? "scale-110"
              : "group-hover:scale-110 group-hover:rotate-3"
          }`}
          style={{
            color: isActive ? "currentColor" : colorConfig.dot,
            filter: isActive ? "drop-shadow(0 0 4px currentColor)" : "none"
          }}
        />
        {isActive && (
          <span
            className="absolute inset-0 rounded-full opacity-20 animate-pulse"
            style={{ backgroundColor: colorConfig.dot }}
          />
        )}
      </span>
    );
  }
);

export default NavIcon;
