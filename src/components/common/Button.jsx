/**
 * @typedef {Object} ButtonProps
 *
 * @property {React.ReactNode} children
 * Content rendered inside the button (text, icons, etc.).
 *
 * @property {() => void} [onClick]
 * Click handler executed when the button is pressed.
 *
 * @property {"primary"|"secondary"|"success"|"danger"|"warning"|"info"|"white"|"dark"|"muted"|"outline"|"ghost"|"soft"|"glass"|"link"|"custom"} [theme="dark"]
 * Visual theme of the button.
 *
 * Available themes:
 * - primary → main brand action (blue)
 * - secondary → secondary brand action (indigo)
 * - success → success state (green)
 * - danger → destructive action (red)
 * - warning → warning state (amber)
 * - info → informational action (sky blue)
 * - white → light UI button (bordered white)
 * - dark → dark filled button
 * - muted → neutral soft button
 * - outline → bordered transparent button
 * - ghost → minimal hover-only button
 * - soft → light background neutral button
 * - glass → blurred glassmorphism button
 * - link → text-only hyperlink style button
 * - custom → fully controlled via `customClass`
 *
 * @property {"sm"|"md"|"lg"} [size="md"]
 * Button size controlling padding and text size:
 * - sm → small compact button
 * - md → default size
 * - lg → large prominent button
 *
 * @property {boolean} [fullWidth=false]
 * If true, button stretches to fill its container width.
 *
 * @property {boolean} [disabled=false]
 * Disables interaction and applies visual disabled state.
 *
 * @property {string} [customClass=""]
 * Extra Tailwind classes appended when using `custom` theme
 * or for overriding default styles.
 */

/**
 * Button Component
 *
 * A highly reusable, theme-driven button component designed for:
 * - dashboards
 * - forms
 * - navigation actions
 * - CTA systems
 *
 * Features:
 * - 15+ design system themes
 * - 3 size variants (sm, md, lg)
 * - full-width support
 * - disabled state handling
 * - extensible custom styling
 *
 * @param {ButtonProps} props
 *
 * @example
 * <Button theme="primary" onClick={handleClick}>
 *   Save Changes
 * </Button>
 *
 * @example
 * <Button theme="ghost" size="sm">
 *   Cancel
 * </Button>
 *
 * @example
 * <Button theme="danger" fullWidth>
 *   Delete Account
 * </Button>
 */ function Button({
  children,
  onClick,
  theme = "dark",
  size = "md",
  fullWidth = false,
  disabled = false,
  customClass = ""
}) {
  const THEMES = {
    primary:
      "bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 shadow-sm hover:shadow-md",

    secondary:
      "bg-indigo-600 text-white hover:bg-indigo-700 active:bg-indigo-800 shadow-sm hover:shadow-md",

    success:
      "bg-emerald-600 text-white hover:bg-emerald-700 active:bg-emerald-800 shadow-sm hover:shadow-md",

    danger:
      "bg-red-600 text-white hover:bg-red-700 active:bg-red-800 shadow-sm hover:shadow-md",

    warning:
      "bg-amber-500 text-white hover:bg-amber-600 active:bg-amber-700 shadow-sm hover:shadow-md",

    info: "bg-sky-500 text-white hover:bg-sky-600 active:bg-sky-700 shadow-sm hover:shadow-md",

    white:
      "bg-white text-gray-800 border border-gray-300 hover:bg-gray-50 active:bg-gray-100",

    dark: "bg-gray-900 text-white hover:bg-gray-800 active:bg-gray-700",

    muted: "bg-gray-100 text-gray-700 hover:bg-gray-200 active:bg-gray-300",

    outline:
      "border border-gray-300 text-gray-700 hover:bg-gray-100 active:bg-gray-200",

    ghost: "text-gray-700 hover:bg-gray-100 active:bg-gray-200",

    soft: "bg-gray-50 text-gray-700 hover:bg-gray-100 active:bg-gray-200",

    glass:
      "bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20",

    link: "text-blue-600 hover:underline active:text-blue-800",

    custom: customClass
  };
  const SIZES = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-5 py-3 text-base"
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        inline-flex items-center justify-center
        rounded-xl font-medium
        transition-all duration-200
        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500/90 

        ${SIZES[size]}
        ${THEMES[theme]}
        ${fullWidth ? "w-full" : "sm:w-fit w-full"}

        ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
      `}
    >
      {children}
    </button>
  );
}

export default Button;
