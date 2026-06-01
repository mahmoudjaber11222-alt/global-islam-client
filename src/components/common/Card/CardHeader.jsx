import Badge from "../Badge";
/**
 * @typedef {Object} HeaderMeta
 * @property {string} [key]
 * @property {string} [value]
 */

/**
 * @typedef {Object.<string, string|number>} CardHeaderData
 */

/**
 * @typedef {"white"|"dark"|"soft"|"glass"|"islamic"|"royal"|"minimal"|"midnight"|"contrast"|"custom"} Theme
 */

/**
 * CardHeader Component
 *
 * @typedef {Object} CardHeaderProps
 * @property {CardHeaderData} [data] - Key/value pairs rendered as badges
 * @property {"ltr"|"rtl"} [dir] - Text direction
 * @property {HeaderMeta} [headerMeta] - Subtitle metadata
 * @property {Theme} [theme] - Visual theme
 * @property {string} [title] - Main heading
 */

/**
 * @param {CardHeaderProps} props
 */

function CardHeader({
  data = {},
  dir = "ltr",
  headerMeta = { key: "", value: "" },
  theme = "white",
  title = "",
}) {
  const entries = Object.entries(data || {});

  /**
   * Theme System
   * ------------
   * Controls:
   * - border
   * - title color
   * - subtitle color
   */
  const THEMES = {
    white: {
      container: "border-b border-gray-200",
      title: "text-gray-900",
      subtitle: "text-gray-500",
    },

    dark: {
      container: "border-b border-gray-700",
      title: "text-white",
      subtitle: "text-gray-400",
    },

    soft: {
      container: "border-b border-gray-200",
      title: "text-gray-800",
      subtitle: "text-gray-500",
    },

    glass: {
      container: "border-b border-white/20",
      title: "text-white",
      subtitle: "text-white/70",
    },

    islamic: {
      container: "border-b border-emerald-200",
      title: "text-emerald-900",
      subtitle: "text-emerald-600",
    },

    royal: {
      container: "border-b border-purple-200",
      title: "text-purple-900",
      subtitle: "text-purple-500",
    },

    minimal: {
      container: "border-b border-transparent",
      title: "text-gray-900",
      subtitle: "text-gray-400",
    },

    midnight: {
      container: "border-b border-gray-800",
      title: "text-gray-100",
      subtitle: "text-gray-500",
    },

    contrast: {
      container: "border-b border-black",
      title: "text-black font-extrabold",
      subtitle: "text-gray-700",
    },

    custom: {
      container: "",
      title: "",
      subtitle: "",
    },
  };

  const t = THEMES[theme] || THEMES.white;

  return (
    <div dir={dir} className={`w-full px-4 py-4 ${t.container}`}>
      {/* 🧩 Title Section */}
      {title && (
        <div className="mb-3">
          <h2
            className={`
              text-xl sm:text-2xl font-bold tracking-tight
              leading-snug
              ${t.title}
            `}
          >
            {title}
          </h2>

          {/* Subtitle */}
          {headerMeta?.value && (
            <p className={`text-xs mt-1 ${t.subtitle}`}>{headerMeta.value}</p>
          )}
        </div>
      )}

      {/* 🏷️ Metadata Badges */}
      {entries.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {entries.map(([key, value]) => (
            <Badge key={key} theme={theme} label={key} value={value} />
          ))}
        </div>
      )}
    </div>
  );
}

export default CardHeader;
