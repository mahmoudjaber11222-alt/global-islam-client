import useLanguage from "../../../hooks/useLanguage";

/**
 * @typedef {Object} SearchInputProps
 *
 * @property {string} [value=""]
 * Controlled input value.
 *
 * @property {(e: React.ChangeEvent<HTMLInputElement>) => void|null} [onChange]
 * Change handler.
 *
 * @property {string} [placeholder="Search..."]
 *
 * @property {"white"|"dark"|"soft"|"glass"|"islamic"|"royal"|"minimal"|"midnight"|"contrast"|"custom"} [theme="white"]
 * Visual theme (shared across entire UI system).
 *
 * @property {React.ComponentType<{ size?: number, className?: string }>|null} [Icon]
 * Optional icon component.
 *
 * @property {number} [iconSize=16]
 */ function SearchInput({
  value = "",
  onChange = null,
  placeholder = "Search...",
  theme = "white",
  Icon = null, // 👈 injected component
  iconSize = 16,
  disabled = false
}) {
  const { selectedLanguage } = useLanguage();
  const THEMES = {
    light: {
      page: "bg-white text-gray-900",
      surface: "bg-white border border-gray-200",
      border: "border-gray-200",
      text: "text-gray-900",
      mutedText: "text-gray-500",
      icon: "text-gray-400",
      focus: "focus-within:ring-gray-300 focus-within:border-gray-300"
    },

    dark: {
      page: "bg-gray-950 text-gray-100",
      surface: "bg-gray-900 border border-gray-700",
      border: "border-gray-700",
      text: "text-gray-100",
      mutedText: "text-gray-400",
      icon: "text-gray-500",
      focus: "focus-within:ring-gray-600 focus-within:border-gray-600"
    },

    soft: {
      page: "bg-gray-50 text-gray-900",
      surface: "bg-white/70 border border-gray-200",
      border: "border-gray-200",
      text: "text-gray-800",
      mutedText: "text-gray-500",
      icon: "text-gray-400",
      focus: "focus-within:ring-gray-300 focus-within:border-gray-300"
    },

    glass: {
      page: "bg-gradient-to-b from-gray-900 to-black text-white",
      surface: "bg-white/10 backdrop-blur-md border border-white/20",
      border: "border-white/20",
      text: "text-white",
      mutedText: "text-white/70",
      icon: "text-white/70",
      focus: "focus-within:ring-white/30 focus-within:border-white/40"
    },

    emerald: {
      page: "bg-emerald-50 text-emerald-900",
      surface: "bg-white border border-emerald-200",
      border: "border-emerald-200",
      text: "text-emerald-900",
      mutedText: "text-emerald-700",
      icon: "text-emerald-600",
      focus: "focus-within:ring-emerald-300 focus-within:border-emerald-300"
    },

    royal: {
      page: "bg-purple-50 text-purple-900",
      surface: "bg-white border border-purple-200",
      border: "border-purple-200",
      text: "text-purple-900",
      mutedText: "text-purple-700",
      icon: "text-purple-600",
      focus: "focus-within:ring-purple-300 focus-within:border-purple-300"
    },

    minimal: {
      page: "bg-white text-gray-900",
      surface: "bg-transparent border border-transparent",
      border: "border-transparent",
      text: "text-gray-900",
      mutedText: "text-gray-500",
      icon: "text-gray-400",
      focus: "focus-within:ring-0 focus-within:border-transparent"
    },

    midnight: {
      page: "bg-black text-gray-200",
      surface: "bg-gray-950 border border-gray-800",
      border: "border-gray-800",
      text: "text-gray-200",
      mutedText: "text-gray-500",
      icon: "text-gray-500",
      focus: "focus-within:ring-gray-700 focus-within:border-gray-700"
    },

    disabled: {
      page: "bg-transparent text-gray-400",
      surface: "bg-gray-200/40",
      border: "border-transparent",
      text: "text-gray-400",
      mutedText: "text-gray-300",
      icon: "text-gray-300",
      focus: "pointer-events-none"
    }
  };

  const t = THEMES[disabled ? "disabled" : theme];

  return (
    <div
      dir={selectedLanguage === "ar" ? "rtl" : "ltr"}
      className={`
        h-full
        flex items-center gap-2 w-full px-3 py-2
        border rounded-lg transition-all duration-200
        ${t.container}
        ${t.focus}
      `}
    >
      {/* Optional Icon */}
      {Icon && <Icon size={iconSize} className={`shrink-0 ${t.icon}`} />}

      {/* Input */}
      <input
        disabled={disabled}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-transparent outline-none text-sm placeholder-gray-400 px-8"
      />
    </div>
  );
}

export default SearchInput;
/**
 * SearchInput Component
 * ----------------------
 * A reusable, theme-aware search input with optional injected icon support.
 * Designed for dashboards, filters, article search, and RAG systems.
 *
 * Features:
 * - Controlled input (value + onChange)
 * - Optional custom icon injection
 * - Theme support: "white" | "dark" | "custom"
 * - Clean focus states using Tailwind
 * - Fully reusable across UI systems
 *
 * Props:
 *
 * @param {string} value
 * Controlled input value.
 *
 * @param {Function|null} onChange
 * Change handler for input.
 * Receives native input event.
 *
 * @param {string} placeholder
 * Placeholder text shown when input is empty.
 * Default: "Search..."
 *
 * @param {"white"|"dark"|"custom"} theme
 * Visual theme of the input.
 * - white → light UI (default)
 * - dark → dark UI
 * - custom → fully controlled via external styling
 *
 * Default: "white"
 *
 * @param {React.Component|null} Icon
 * Optional injected icon component.
 * Must accept:
 * - size (number)
 * - className (string)
 *
 * Example: Lucide, Heroicons, or custom SVG components.
 *
 * @param {number} iconSize
 * Size of the injected icon.
 * Default: 16
 *
 * Styling:
 * - Flex layout with spacing between icon and input
 * - Rounded border with transition effects
 * - Focus ring applied to container (not input)
 * - Theme-based colors for background, border, and icon
 *
 * Example:
 *
 * import { Search } from "lucide-react";
 *
 * <SearchInput
 *   value={query}
 *   onChange={(e) => setQuery(e.target.value)}
 *   placeholder="Search articles..."
 *   theme="dark"
 *   Icon={Search}
 * />
 */
