function SectionTitle({
  title = "",
  subtitle = "",
  align = "left", // "left" | "center" | "right"
  theme = "white", // "white" | "dark" | "muted" | "custom"
  custom = { title: "", subtitle: "" }
}) {
  const THEMES = {
    white: {
      title: "text-gray-900",
      subtitle: "text-gray-500"
    },
    dark: {
      title: "text-gray-100",
      subtitle: "text-gray-400"
    },
    muted: {
      title: "text-gray-800",
      subtitle: "text-gray-600"
    },
    custom: {
      title: custom.title,
      subtitle: custom.subtitle
    }
  };

  const ALIGN = {
    left: "items-start text-left",
    center: "items-center text-center",
    right: "items-end text-right"
  };

  const t = THEMES[theme];

  return (
    <div
      className={`
        w-full flex flex-col gap-2
        ${ALIGN[align]}
    `}
    >
      {/* 🔥 BIG TITLE */}
      {title && (
        <h2
          className={`
            
            font-semibold tracking-tight
            leading-tight
          ${!custom?.title ? "text-2xl sm:text-3xl  md:text-4xl lg:text-5xl" : custom.title}  
            ${t.title}
          `}
        >
          {title}
        </h2>
      )}

      {/* Subtitle */}
      {subtitle && (
        <p
          className={`
            leading-relaxed
          ${!custom?.subtitle ? "text-sm sm:text-base md:text-lg" : ""}
            max-w-2xl
            ${t.subtitle}
          `}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionTitle;
/**
 * SectionTitle Component
 * ----------------------
 * A responsive, theme-aware section header component used to display
 * large titles with optional subtitles. Designed for dashboards,
 * article sections, and RAG-style UI systems.
 *
 * Features:
 * - Large responsive typography for strong visual hierarchy
 * - Optional subtitle for contextual description
 * - Alignment control (left, center, right)
 * - Built-in theme system (white, dark, muted, custom)
 * - Fully customizable colors via `custom` prop
 * - Eye-friendly spacing and typography scaling
 *
 * Props:
 *
 * @param {string} title
 * Main section title displayed prominently.
 *
 * @param {string} subtitle
 * Optional descriptive text shown below the title.
 *
 * @param {"left"|"center"|"right"} align
 * Text alignment of the entire section.
 * - left → default reading layout
 * - center → centered headers (landing pages)
 * - right → RTL-friendly layouts
 *
 * Default: "left"
 *
 * @param {"white"|"dark"|"muted"|"custom"} theme
 * Visual theme of the component.
 * - white → clean light UI
 * - dark → dark mode UI
 * - muted → soft neutral tones
 * - custom → fully user-defined styling via `custom`
 *
 * Default: "white"
 *
 * @param {Object} custom
 * Custom theme overrides (used only when theme="custom").
 *
 * @param {string} custom.title
 * Custom Tailwind classes for title color.
 *
 * @param {string} custom.subtitle
 * Custom Tailwind classes for subtitle color.
 *
 * Typography Behavior:
 * - Title scales from 2xl → 5xl across screen sizes
 * - Subtitle scales from sm → lg
 * - Line heights optimized for readability
 *
 * Layout Behavior:
 * - Vertical flex layout
 * - Consistent spacing between title and subtitle
 * - Full width container with alignment control
 *
 * Example:
 *
 * <SectionTitle
 *   title="Hadith Collection"
 *   subtitle="Browse authentic narrations with structured metadata"
 *   align="left"
 *   theme="dark"
 * />
 */
