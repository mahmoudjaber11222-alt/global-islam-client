import { useMemo } from "react";
import { useTheme } from "../../context/ThemeProvider";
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

const THEMES = {
  emerald: {
    base: `
      bg-gradient-to-br from-emerald-50 via-white to-emerald-100/60
      border border-emerald-100 backdrop-blur-md shadow-sm
    `,
    item: `
      bg-white/70 border border-emerald-100
      hover:bg-emerald-50/80 hover:border-emerald-300
      hover:shadow-md hover:-translate-y-[1px]
      transition-all duration-200
    `,
    active: `
      bg-gradient-to-br from-emerald-500 to-emerald-600
      text-white border-emerald-500
      shadow-md shadow-emerald-500/20
      scale-[1.02]
    `,
    radio: `border-emerald-500 ring-emerald-400/40`,
    dot: `bg-white`
  },

  slate: {
    base: `
      bg-gradient-to-br from-slate-100 via-white to-slate-200/60
      border border-slate-200 backdrop-blur-sm
    `,
    item: `
      bg-white/80 border border-slate-200
      hover:bg-slate-100/80 hover:border-slate-400
      hover:shadow-sm hover:-translate-y-[1px]
      transition-all duration-200
    `,
    active: `
      bg-gradient-to-br from-slate-700 to-slate-800
      text-white border-slate-700
      shadow-md shadow-slate-800/20
    `,
    radio: `border-slate-700 ring-slate-500/30`,
    dot: `bg-white`
  },

  ocean: {
    base: `
      bg-gradient-to-br from-blue-50 via-white to-cyan-100/60
      border border-blue-100 backdrop-blur-md
    `,
    item: `
      bg-white/70 border border-blue-100
      hover:bg-blue-50/80 hover:border-blue-400
      hover:shadow-md hover:-translate-y-[1px]
      transition-all duration-200
    `,
    active: `
      bg-gradient-to-br from-blue-500 to-cyan-500
      text-white border-blue-500
      shadow-md shadow-blue-500/20
    `,
    radio: `border-blue-500 ring-blue-400/40`,
    dot: `bg-white`
  },

  // ✨ NEW THEMES

  sunset: {
    base: `
      bg-gradient-to-br from-orange-50 via-white to-red-100/60
      border border-orange-100 backdrop-blur-md
    `,
    item: `
      bg-white/70 border border-orange-100
      hover:bg-orange-50/80 hover:border-orange-400
      hover:shadow-md hover:-translate-y-[1px]
      transition-all duration-200
    `,
    active: `
      bg-gradient-to-br from-orange-500 to-red-500
      text-white border-orange-500
      shadow-md shadow-orange-500/20
    `,
    radio: `border-orange-500 ring-orange-400/40`,
    dot: `bg-white`
  },

  indigo: {
    base: `
      bg-gradient-to-br from-indigo-50 via-white to-indigo-100/60
      border border-indigo-100 backdrop-blur-md
    `,
    item: `
      bg-white/70 border border-indigo-100
      hover:bg-indigo-50/80 hover:border-indigo-400
      hover:shadow-md hover:-translate-y-[1px]
      transition-all duration-200
    `,
    active: `
      bg-gradient-to-br from-indigo-500 to-indigo-600
      text-white border-indigo-500
      shadow-md shadow-indigo-500/20
    `,
    radio: `border-indigo-500 ring-indigo-400/40`,
    dot: `bg-white`
  },

  violet: {
    base: `
      bg-gradient-to-br from-violet-50 via-white to-purple-100/60
      border border-violet-100 backdrop-blur-md
    `,
    item: `
      bg-white/70 border border-violet-100
      hover:bg-violet-50/80 hover:border-violet-400
      transition-all duration-200
    `,
    active: `
      bg-gradient-to-br from-violet-500 to-purple-600
      text-white border-violet-500
      shadow-md shadow-violet-500/20
    `,
    radio: `border-violet-500 ring-violet-400/40`,
    dot: `bg-white`
  },

  teal: {
    base: `
      bg-gradient-to-br from-teal-50 via-white to-cyan-100/60
      border border-teal-100 backdrop-blur-md
    `,
    item: `
      bg-white/70 border border-teal-100
      hover:bg-teal-50/80 hover:border-teal-400
      transition-all duration-200
    `,
    active: `
      bg-gradient-to-br from-teal-500 to-cyan-500
      text-white border-teal-500
      shadow-md shadow-teal-500/20
    `,
    radio: `border-teal-500 ring-teal-400/40`,
    dot: `bg-white`
  },

  amber: {
    base: `
      bg-gradient-to-br from-amber-50 via-white to-yellow-100/60
      border border-amber-100 backdrop-blur-md
    `,
    item: `
      bg-white/70 border border-amber-100
      hover:bg-amber-50/80 hover:border-amber-400
      transition-all duration-200
    `,
    active: `
      bg-gradient-to-br from-amber-500 to-yellow-500
      text-white border-amber-500
      shadow-md shadow-amber-500/20
    `,
    radio: `border-amber-500 ring-amber-400/40`,
    dot: `bg-white`
  },

  midnight: {
    base: `
      bg-gradient-to-br from-gray-900 via-gray-800 to-black
      border border-gray-700 backdrop-blur-md
    `,
    item: `
      bg-gray-800/80 border border-gray-700 text-gray-100
      hover:bg-gray-700 hover:border-gray-500
      transition-all duration-200
    `,
    active: `
      bg-gradient-to-br from-gray-700 to-black
      text-white border-black
      shadow-md shadow-black/30
    `,
    radio: `border-gray-300 ring-gray-400/30`,
    dot: `bg-white`
  }
};
export default function CategoryItem({
  isAllActive = false,
  _key,
  isActive,
  handleSelect,
  theme: themeKey,
  label,
  Icon
}) {
  const { colors, isDark } = useTheme();
  const themes = useMemo(
    () => generateThemes(colors, isDark),
    [colors, isDark]
  );
  const th = themes[themeKey] || themes.emerald;
  const active = isActive || isAllActive;

  return (
    <button
      key={_key}
      onClick={() => handleSelect(_key)}
      className="cursor-pointer flex items-center gap-2 px-3 py-2 rounded-full border transition-all duration-200 shrink-0 text-sm font-medium focus:outline-none focus:ring-2"
      style={{
        ...(active ? th.active : th.item),
        focusRing: th.dot
      }}
      onMouseEnter={(e) => {
        if (!active) {
          Object.assign(e.currentTarget.style, th.itemHover);
        }
      }}
      onMouseLeave={(e) => {
        if (!active) {
          Object.assign(e.currentTarget.style, th.item);
        }
      }}
    >
      {Icon && (
        <Icon
          className="w-4 h-4"
          style={{ color: active ? undefined : th.dot }}
        />
      )}
      {label}

      <div className="ml-1 flex items-center justify-center">
        <div
          className="w-3.5 h-3.5 rounded-full border flex items-center justify-center"
          style={{
            borderColor: active
              ? isDark
                ? colors.primary
                : colors.surface
              : colors.border
          }}
        >
          {active && (
            <div
              className="w-2 h-2 rounded-full"
              style={{
                backgroundColor: isDark ? colors.primary : colors.surface
              }}
            />
          )}
        </div>
      </div>
    </button>
  );
}
