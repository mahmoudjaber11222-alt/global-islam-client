import CategoryItem from "./CategoryItem";
import { useTheme } from "../../context/ThemeProvider";
import { useMemo } from "react";

// Theme-aware color generator
const generateThemes = (colors, isDark) => ({
  emerald: {
    item: {
      backgroundColor: isDark ? `${colors.surface}80` : `${colors.surface}90`,
      borderColor: isDark ? `${colors.success}30` : `${colors.success}20`,
      color: colors.primary
    },
    itemHover: {
      backgroundColor: isDark ? `${colors.success}15` : `${colors.success}10`,
      borderColor: isDark ? `${colors.success}50` : `${colors.success}40`
    },
    active: {
      background: `linear-gradient(135deg, ${colors.success}, ${colors.successText})`,
      color: isDark ? colors.background : colors.surface,
      borderColor: colors.success
    },
    dot: colors.success
  },
  slate: {
    item: {
      backgroundColor: isDark ? `${colors.surface}80` : `${colors.surface}90`,
      borderColor: colors.border,
      color: colors.primary
    },
    itemHover: {
      backgroundColor: colors.surface2,
      borderColor: colors.border2
    },
    active: {
      background: `linear-gradient(135deg, ${colors.surface2}, ${colors.surface})`,
      color: colors.primary,
      borderColor: colors.border2
    },
    dot: colors.quaternary
  },
  ocean: {
    item: {
      backgroundColor: isDark ? `${colors.surface}80` : `${colors.surface}90`,
      borderColor: isDark ? `${colors.accent}30` : `${colors.accent}20`,
      color: colors.primary
    },
    itemHover: {
      backgroundColor: isDark ? `${colors.accent}15` : `${colors.accent}10`,
      borderColor: isDark ? `${colors.accent}50` : `${colors.accent}40`
    },
    active: {
      background: `linear-gradient(135deg, ${colors.accent}, ${colors.accentMuted})`,
      color: isDark ? colors.background : colors.surface,
      borderColor: colors.accent
    },
    dot: colors.accent
  },
  sunset: {
    item: {
      backgroundColor: isDark ? `${colors.surface}80` : `${colors.surface}90`,
      borderColor: isDark ? `${colors.error}30` : `${colors.error}20`,
      color: colors.primary
    },
    itemHover: {
      backgroundColor: isDark ? `${colors.error}15` : `${colors.error}10`,
      borderColor: isDark ? `${colors.error}50` : `${colors.error}40`
    },
    active: {
      background: `linear-gradient(135deg, ${colors.error}, ${colors.errorMuted})`,
      color: isDark ? colors.background : colors.surface,
      borderColor: colors.error
    },
    dot: colors.error
  },
  indigo: {
    item: {
      backgroundColor: isDark ? `${colors.surface}80` : `${colors.surface}90`,
      borderColor: isDark ? "#6366f130" : "#6366f120",
      color: colors.primary
    },
    itemHover: {
      backgroundColor: isDark ? "#6366f115" : "#6366f110",
      borderColor: isDark ? "#6366f150" : "#6366f140"
    },
    active: {
      background: "linear-gradient(135deg, #6366f1, #818cf8)",
      color: "#ffffff",
      borderColor: "#6366f1"
    },
    dot: "#6366f1"
  },
  violet: {
    item: {
      backgroundColor: isDark ? `${colors.surface}80` : `${colors.surface}90`,
      borderColor: isDark ? "#8b5cf630" : "#8b5cf620",
      color: colors.primary
    },
    itemHover: {
      backgroundColor: isDark ? "#8b5cf615" : "#8b5cf610",
      borderColor: isDark ? "#8b5cf650" : "#8b5cf640"
    },
    active: {
      background: "linear-gradient(135deg, #8b5cf6, #a78bfa)",
      color: "#ffffff",
      borderColor: "#8b5cf6"
    },
    dot: "#8b5cf6"
  },
  teal: {
    item: {
      backgroundColor: isDark ? `${colors.surface}80` : `${colors.surface}90`,
      borderColor: isDark ? "#14b8a630" : "#14b8a620",
      color: colors.primary
    },
    itemHover: {
      backgroundColor: isDark ? "#14b8a615" : "#14b8a610",
      borderColor: isDark ? "#14b8a650" : "#14b8a640"
    },
    active: {
      background: "linear-gradient(135deg, #14b8a6, #2dd4bf)",
      color: "#ffffff",
      borderColor: "#14b8a6"
    },
    dot: "#14b8a6"
  },
  amber: {
    item: {
      backgroundColor: isDark ? `${colors.surface}80` : `${colors.surface}90`,
      borderColor: isDark ? `${colors.accent}30` : `${colors.accent}20`,
      color: colors.primary
    },
    itemHover: {
      backgroundColor: isDark ? `${colors.accent}15` : `${colors.accent}10`,
      borderColor: isDark ? `${colors.accent}50` : `${colors.accent}40`
    },
    active: {
      background: `linear-gradient(135deg, ${colors.accent}, ${colors.accentMuted})`,
      color: isDark ? colors.background : colors.surface,
      borderColor: colors.accent
    },
    dot: colors.accent
  },
  midnight: {
    item: {
      backgroundColor: colors.surface,
      borderColor: colors.border,
      color: colors.primary
    },
    itemHover: {
      backgroundColor: colors.surface2,
      borderColor: colors.border2
    },
    active: {
      background: `linear-gradient(135deg, ${colors.surface2}, ${colors.surface})`,
      color: colors.primary,
      borderColor: colors.border2
    },
    dot: colors.quaternary
  }
});

export default function CategorySelector({
  theme = "emerald",
  onChange,
  selected,
  data = []
}) {
  const { colors, isDark } = useTheme();
  const themes = useMemo(
    () => generateThemes(colors, isDark),
    [colors, isDark]
  );

  function handleSelect(key) {
    onChange?.(key);
  }

  return (
    <div className="w-full px-4 py-3">
      <div className="flex gap-4 flex-wrap">
        {data.map(({ label, key, icon }, i) => {
          const themeKey = Object.keys(themes)[i % Object.keys(themes).length];
          return (
            <CategoryItem
              key={key}
              handleSelect={handleSelect}
              isActive={selected === key}
              _key={key}
              label={label}
              theme={themeKey}
              Icon={icon}
            />
          );
        })}
      </div>
    </div>
  );
}

// ── CategoryItem ────────────────────────────────────────
