import { useTheme } from "../../context/ThemeProvider";

/**
 * @typedef {Object} ButtonProps
 * @property {React.ReactNode} children
 * @property {() => void} [onClick]
 * @property {"primary"|"secondary"|"success"|"danger"|"warning"|"info"|"accent"|"white"|"dark"|"muted"|"outline"|"ghost"|"soft"|"glass"|"link"|"custom"} [theme="dark"]
 * @property {"sm"|"md"|"lg"} [size="md"]
 * @property {boolean} [fullWidth=false]
 * @property {boolean} [disabled=false]
 * @property {string} [customClass=""]
 */

function Button({
  children,
  onClick,
  theme = "dark",
  size = "md",
  fullWidth = false,
  disabled = false,
  customClass = "",
}) {
  const { colors, isDark } = useTheme();

  const baseStyles =
    "inline-flex items-center justify-center rounded-xl font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2";

  const SIZES = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-5 py-3 text-base",
  };

  // Generate theme styles dynamically based on current mode
  const getThemeStyles = () => {
    switch (theme) {
      case "primary":
        return {
          backgroundColor: isDark ? "#4a7ab8" : "#3a6aa8",
          color: "#ffffff",
          boxShadow: isDark
            ? "0 2px 8px rgba(74,122,184,0.3)"
            : "0 2px 8px rgba(58,106,168,0.2)",
        };
      case "accent":
        return {
          backgroundColor: colors.accent,
          color: isDark ? "#0c0c0e" : "#ffffff",
          boxShadow: `0 2px 8px ${colors.accent}40`,
        };
      case "success":
        return {
          backgroundColor: colors.success,
          color: "#ffffff",
          boxShadow: `0 2px 8px ${colors.success}40`,
        };
      case "danger":
        return {
          backgroundColor: colors.error,
          color: "#ffffff",
          boxShadow: `0 2px 8px ${colors.error}40`,
        };
      case "warning":
        return {
          backgroundColor: isDark ? "#c0a060" : "#b89030",
          color: isDark ? "#0c0c0e" : "#ffffff",
        };
      case "white":
        return {
          backgroundColor: colors.surface,
          color: colors.primary,
          border: `1px solid ${colors.border}`,
        };
      case "dark":
        return {
          backgroundColor: colors.surface2,
          color: colors.primary,
        };
      case "muted":
        return {
          backgroundColor: colors.surface2,
          color: colors.secondary,
        };
      case "outline":
        return {
          backgroundColor: "transparent",
          color: colors.primary,
          border: `1px solid ${colors.border}`,
        };
      case "ghost":
        return {
          backgroundColor: "transparent",
          color: colors.secondary,
        };
      case "soft":
        return {
          backgroundColor: colors.surface3,
          color: colors.primary,
        };
      case "glass":
        return {
          backgroundColor: `${colors.surface}10`,
          color: colors.primary,
          border: `1px solid ${colors.border}20`,
          backdropFilter: "blur(12px)",
        };
      case "link":
        return {
          backgroundColor: "transparent",
          color: colors.accent,
          textDecoration: "none",
        };
      case "custom":
        return {};
      default:
        return {
          backgroundColor: colors.surface2,
          color: colors.primary,
        };
    }
  };

  const themeStyles = getThemeStyles();

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        ${baseStyles}
        ${SIZES[size]}
        ${fullWidth ? "w-full" : "sm:w-fit w-full"}
        ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer hover:brightness-110 active:brightness-90"}
        ${customClass}
      `}
      style={themeStyles}
    >
      {children}
    </button>
  );
}

export default Button;
