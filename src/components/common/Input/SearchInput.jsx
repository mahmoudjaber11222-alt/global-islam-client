import useLanguage from "../../../hooks/useLanguage";
import { useTheme } from "../../../context/ThemeProvider";
import { useMemo } from "react";

function SearchInput({
  value = "",
  onChange = null,
  placeholder = "Search...",
  theme = "light",
  Icon = null,
  iconSize = 16,
  disabled = false
}) {
  const { selectedLanguage } = useLanguage();
  const { colors, isDark } = useTheme();
  const isRTL = selectedLanguage === "ar";

  const t = useMemo(() => {
    const base = {
      container: {
        backgroundColor: "transparent",
        borderColor: colors.border
      },
      focus: {
        boxShadow: `0 0 0 2px ${colors.accent}40`,
        borderColor: colors.accent
      },
      icon: { color: colors.quaternary },
      text: { color: colors.primary },
      placeholder: { color: colors.tertiary }
    };

    if (theme === "dark" || (theme === "auto" && isDark)) {
      return {
        ...base,
        container: {
          backgroundColor: colors.surface2,
          borderColor: colors.border
        }
      };
    }
    if (theme === "glass") {
      return {
        ...base,
        container: {
          backgroundColor: `${colors.surface}20`,
          borderColor: `${colors.border}40`
        }
      };
    }
    return base;
  }, [colors, isDark, theme]);

  return (
    <div
      dir={isRTL ? "rtl" : "ltr"}
      className="h-full flex items-center gap-2 w-full px-3 py-2 border rounded-lg transition-all duration-200"
      style={t.container}
      onFocus={(e) => {
        if (!disabled) Object.assign(e.currentTarget.style, t.focus);
      }}
      onBlur={(e) => {
        if (!disabled) Object.assign(e.currentTarget.style, t.container);
      }}
    >
      {Icon && <Icon size={iconSize} className="shrink-0" style={t.icon} />}
      <input
        disabled={disabled}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-transparent outline-none text-sm px-2"
        style={{
          ...t.text,
          "::placeholder": t.placeholder
        }}
      />
    </div>
  );
}

export default SearchInput;
