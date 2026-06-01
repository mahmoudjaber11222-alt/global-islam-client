/**
 * Badge Component
 *
 * @typedef {Object} BadgeProps
 * @property {string} [label] - Optional label (e.g. "source")
 * @property {string} value - Value (e.g. "Bukhari")
 * @property {"white"|"dark"|"soft"|"glass"|"islamic"|"royal"|"midnight"|"contrast"|"minimal"|"custom"} [theme]
 * @property {"sm"|"md"} [size]
 * @property {"default"|"outline"|"subtle"|"solid"} [variant]
 */

/**
 * @param {BadgeProps} props
 */
function Badge({
  label,
  value,
  theme = "white",
  size = "sm",
  variant = "default",
}) {
  /**
   * Theme System
   * ------------
   * Controls:
   * - text colors
   * - background
   * - borders
   */
  const THEMES = {
    white: {
      key: "text-gray-500",
      value: "text-gray-900",
      bg: "bg-gray-100",
      softBg: "bg-gray-50",
      border: "border-gray-200",
    },

    dark: {
      key: "text-gray-400",
      value: "text-white",
      bg: "bg-gray-800",
      softBg: "bg-gray-900",
      border: "border-gray-700",
    },

    soft: {
      key: "text-gray-500",
      value: "text-gray-800",
      bg: "bg-gray-100",
      softBg: "bg-gray-50",
      border: "border-gray-200",
    },

    glass: {
      key: "text-white/70",
      value: "text-white",
      bg: "bg-white/10 backdrop-blur-md",
      softBg: "bg-white/5",
      border: "border-white/20",
    },

    islamic: {
      key: "text-emerald-600",
      value: "text-emerald-900",
      bg: "bg-emerald-100",
      softBg: "bg-emerald-50",
      border: "border-emerald-200",
    },

    royal: {
      key: "text-purple-600",
      value: "text-purple-900",
      bg: "bg-purple-100",
      softBg: "bg-purple-50",
      border: "border-purple-200",
    },

    midnight: {
      key: "text-gray-400",
      value: "text-gray-100",
      bg: "bg-gray-800",
      softBg: "bg-gray-900",
      border: "border-gray-700",
    },

    contrast: {
      key: "text-black",
      value: "text-black font-semibold",
      bg: "bg-white",
      softBg: "bg-gray-100",
      border: "border-black",
    },

    minimal: {
      key: "text-gray-400",
      value: "text-gray-900",
      bg: "bg-transparent",
      softBg: "bg-transparent",
      border: "border-transparent",
    },

    custom: {
      key: "",
      value: "",
      bg: "",
      softBg: "",
      border: "",
    },
  };

  /**
   * Sizes
   */
  const SIZES = {
    sm: "text-xs px-2 py-1",
    md: "text-sm px-3 py-1.5",
  };

  const t = THEMES[theme] || THEMES.white;

  /**
   * Variants
   */
  const VARIANTS = {
    default: `${t.bg}`,
    outline: `border ${t.border} bg-transparent`,
    subtle: `${t.softBg}`,
    solid: `${t.bg} border ${t.border} shadow-sm`,
  };

  const baseStyle =
    "inline-flex items-center gap-1 rounded-md font-medium transition-all";

  return (
    <div className={`${baseStyle} ${SIZES[size]} ${VARIANTS[variant]}`}>
      {label && <span className={`${t.key} capitalize`}>{label}:</span>}
      <span className={t.value}>{value}</span>
    </div>
  );
}

export default Badge;
