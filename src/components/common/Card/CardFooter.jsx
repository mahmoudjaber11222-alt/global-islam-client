import Badge from "../Badge";

/**
 * @typedef {Object} FooterMeta
 * @property {string} [key]
 * @property {string} [value]
 */

/**
 * @typedef {Object} CardFooterData
 * @property {string} [author]
 * @property {string} [date]
 * @property {string} [description]
 * @property {string[]} [tags]
 * @property {Object.<string, string|number>} [extra]
 */

/**
 * @typedef {"white"|"dark"|"soft"|"glass"|"islamic"|"royal"|"minimal"|"midnight"|"contrast"|"custom"} Theme
 */

/**
 * CardFooter Component
 *
 * Displays:
 * - Author & date
 * - Description
 * - Tags
 * - Extra metadata
 *
 * Features:
 * - Theme-aware styling
 * - Badge-based metadata rendering
 * - Flexible structure (supports dynamic fields)
 * - RTL/LTR support
 *
 * @typedef {Object} CardFooterProps
 * @property {CardFooterData} [data]
 * @property {"ltr"|"rtl"} [dir]
 * @property {FooterMeta} [footerMeta]
 * @property {Theme} [theme]
 */

/**
 * @param {CardFooterProps} props
 */
function CardFooter({
  data = {},
  dir = "ltr",
  footerMeta = { key: "", value: "" },
  theme = "white",
}) {
  const { author, date, description, tags, ...rest } = data;
  const extraEntries = Object.entries(rest || {});

  /**
   * Theme System (aligned with Card + Badge)
   */
  const THEMES = {
    white: {
      container: "border-t border-gray-200",
      textPrimary: "text-gray-800",
      textSecondary: "text-gray-500",
      description: "text-gray-600",
      pill: "bg-gray-100 text-gray-600",
    },

    dark: {
      container: "border-t border-gray-700",
      textPrimary: "text-gray-200",
      textSecondary: "text-gray-400",
      description: "text-gray-400",
      pill: "bg-gray-800 text-gray-300",
    },

    soft: {
      container: "border-t border-gray-200",
      textPrimary: "text-gray-800",
      textSecondary: "text-gray-500",
      description: "text-gray-600",
      pill: "bg-gray-100 text-gray-600",
    },

    glass: {
      container: "border-t border-white/20",
      textPrimary: "text-white",
      textSecondary: "text-white/70",
      description: "text-white/80",
      pill: "bg-white/10 text-white",
    },

    islamic: {
      container: "border-t border-emerald-200",
      textPrimary: "text-emerald-900",
      textSecondary: "text-emerald-600",
      description: "text-emerald-700",
      pill: "bg-emerald-100 text-emerald-700",
    },

    royal: {
      container: "border-t border-purple-200",
      textPrimary: "text-purple-900",
      textSecondary: "text-purple-600",
      description: "text-purple-700",
      pill: "bg-purple-100 text-purple-700",
    },

    minimal: {
      container: "border-t border-transparent",
      textPrimary: "text-gray-900",
      textSecondary: "text-gray-400",
      description: "text-gray-500",
      pill: "bg-transparent text-gray-500",
    },

    midnight: {
      container: "border-t border-gray-800",
      textPrimary: "text-gray-100",
      textSecondary: "text-gray-500",
      description: "text-gray-400",
      pill: "bg-gray-800 text-gray-300",
    },

    contrast: {
      container: "border-t border-black",
      textPrimary: "text-black font-semibold",
      textSecondary: "text-gray-700",
      description: "text-gray-800",
      pill: "bg-black text-white",
    },

    custom: {
      container: "",
      textPrimary: "",
      textSecondary: "",
      description: "",
      pill: "",
    },
  };

  const t = THEMES[theme] || THEMES.white;

  return (
    <div dir={dir} className={`w-full px-4 py-3 ${t.container}`}>
      <div className="flex flex-col gap-2 text-sm">
        {/* Author + Date */}
        <div
          className={`flex items-center justify-between text-xs ${t.textSecondary}`}
        >
          <div className="flex items-center gap-2">
            {author && <Badge theme={theme} label="author" value={author} />}
          </div>

          {date && <Badge theme={theme} label="date" value={date} />}
        </div>

        {/* Description */}
        {description && (
          <p
            className={`${t.description} text-sm leading-relaxed line-clamp-2`}
          >
            {description}
          </p>
        )}

        {/* Optional meta */}
        {footerMeta?.key && (
          <div className="text-xs">
            <Badge
              theme={theme}
              label={footerMeta.key}
              value={footerMeta.value}
            />
          </div>
        )}

        {/* Tags */}
        {Array.isArray(tags) && (
          <div className="flex flex-wrap gap-2 pt-1">
            {tags.map((tag, i) => (
              <span
                key={i}
                className={`text-xs px-2 py-1 rounded-md ${t.pill}`}
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Extra metadata */}
        {extraEntries.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {extraEntries.map(([key, value]) => (
              <span
                key={key}
                className={`text-xs px-2 py-1 rounded-md ${t.pill}`}
              >
                {key}: {value}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default CardFooter;
