import { useTheme } from "../../context/ThemeProvider";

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
 * - Built-in theme system (auto, dark, light, muted, custom)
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
 * @param {"auto"|"dark"|"light"|"muted"|"custom"} theme
 * Visual theme of the component.
 * - auto → follows system theme (uses your Colors object)
 * - dark → forces dark colors
 * - light → forces light colors
 * - muted → soft neutral tones
 * - custom → fully user-defined styling via `custom`
 *
 * Default: "auto"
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
 * />
 */

function SectionTitle({
  title = "",
  subtitle = "",
  align = "left",
  theme = "auto",
  custom = { title: "", subtitle: "" },
}) {
  const { colors, isDark } = useTheme();

  const ALIGN = {
    left: "items-start text-left",
    center: "items-center text-center",
    right: "items-end text-right",
  };

  // Resolve colors based on theme prop
  const getColors = () => {
    switch (theme) {
      case "dark":
        return {
          title: colors.primary,
          subtitle: colors.tertiary,
        };
      case "light":
        return {
          title: isDark ? colors.primary : "#0c0c12",
          subtitle: isDark ? colors.tertiary : "#6a6a78",
        };
      case "muted":
        return {
          title: colors.secondary,
          subtitle: colors.quaternary,
        };
      case "custom":
        return null; // handled below
      case "auto":
      default:
        return {
          title: colors.primary,
          subtitle: colors.tertiary,
        };
    }
  };

  const resolvedColors = getColors();
  const isCustom = theme === "custom";

  return (
    <div className={`w-full flex flex-col gap-2 ${ALIGN[align]}`}>
      {/* Title */}
      {title && (
        <h2
          className={`
            font-semibold tracking-tight leading-tight
            ${!custom?.title ? "text-2xl sm:text-3xl md:text-4xl lg:text-5xl" : custom.title}
            ${isCustom ? custom.title : ""}
          `}
          style={
            !isCustom && resolvedColors
              ? { color: resolvedColors.title }
              : undefined
          }
        >
          {title}
        </h2>
      )}

      {/* Subtitle */}
      {subtitle && (
        <p
          className={`
            leading-relaxed max-w-2xl
            ${!custom?.subtitle ? "text-sm sm:text-base md:text-lg" : ""}
            ${isCustom ? custom.subtitle : ""}
          `}
          style={
            !isCustom && resolvedColors
              ? { color: resolvedColors.subtitle }
              : undefined
          }
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionTitle;
