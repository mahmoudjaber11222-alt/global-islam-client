import React from "react";

/**
 * @typedef {Object} CustomTheme
 * @property {string} title
 * @property {string} content
 * @property {string} container
 */
/**
 * @typedef {Object} FilterProps
 * @property {"white"|"dark"|"muted"|"custom"} [theme]
 * @property {string} [title]
 * @property {CustomTheme} [customTheme]
 * @property {React.ReactNode} [children]
 */

/**
 * Filter Component
 * @param {FilterProps} props
 */
function Filter({ theme = "white", title = "", customTheme, children }) {
  const THEMES = {
    white: {
      container: "bg-white border border-gray-200 shadow-sm",
      title: "text-gray-900",
      content: "text-gray-700"
    },
    dark: {
      container: "bg-gray-900 border border-gray-800 shadow-md",
      title: "text-gray-100",
      content: "text-gray-300"
    },
    muted: {
      container: "bg-gray-50 border border-gray-200",
      title: "text-gray-800",
      content: "text-gray-600"
    },
    custom: {
      container: customTheme?.container,
      title: customTheme?.title,
      content: customTheme?.content
    }
  };

  const t = THEMES[theme];

  return (
    <div
      className={`
        w-full p-4 sm:p-5
        transition-all duration-300
        ${t.container}
      `}
    >
      {/* Title */}
      {title && (
        <div className="mb-4 flex items-center gap-3">
          {/* Accent line (visual anchor) */}
          <div
            className={`
        w-1.5 h-6 sm:h-7 rounded-full
        bg-gradient-to-b
        ${
          theme === "dark"
            ? "from-blue-400 to-blue-600"
            : "from-gray-400 to-gray-600"
        }
      `}
          />

          {/* Title */}
          <h3
            className={`
        font-semibold tracking-tight
        text-base sm:text-lg md:text-xl
        leading-snug

        ${theme === "dark" ? "text-gray-100" : "text-gray-900"}
      `}
          >
            {title}
          </h3>
        </div>
      )}

      {/* Grid Content */}
      <div
        className={`
          grid grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          xl:grid-cols-4
          gap-3 sm:gap-4
          ${t.content}
        `}
      >
        {children}
      </div>
    </div>
  );
}

export default Filter;
