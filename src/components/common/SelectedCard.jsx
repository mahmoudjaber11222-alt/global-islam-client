import Card from "./Card/Card";

function SelectedCard({ title, item, theme = "white", dir = "ltr" }) {
  const THEMES = {
    white: {
      glow: "from-blue-100 via-transparent to-purple-100",
      ring: "ring-blue-300/40",
    },
    dark: {
      glow: "from-blue-900/30 via-transparent to-purple-900/30",
      ring: "ring-blue-500/30",
    },
    custom: {
      glow: "",
      ring: "",
    },
  };

  const t = THEMES[theme];

  return (
    <div className="w-full flex justify-center">
      {/* Wrapper for highlight + animation */}
      <div
        className={`
          relative w-full
          transition-all duration-300
          animate-soft
        `}
      >
        {/* Glow background */}
        <div
          className={`
            absolute inset-0 -z-10
            rounded-3xl blur-2xl opacity-60
            bg-gradient-to-br ${t.glow}
            animate-pulse
          `}
        />

        {/* Highlight ring */}
        <div
          className={`
            rounded-2xl ring-2 ${t.ring}
            transition-all duration-300
            hover:scale-[1.01]
          `}
        >
          <Card
            title={title}
            dir={dir}
            theme={theme}
            headerMeta={item?.headerMeta}
            headerData={item?.headerData}
            footerData={item?.footerData}
          >
            <div className="w-full px-5 py-4 text-sm leading-relaxed">
              {item?.content}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default SelectedCard;
/**
 * SelectedCard Component
 * -----------------------
 * A highlighted, visually emphasized wrapper around the base Card component.
 * Used to display a selected or focused item (e.g., active search result,
 * opened article, or highlighted RAG response).
 *
 * Features:
 * - Wraps the reusable Card component
 * - Adds visual emphasis (glow + ring effect)
 * - Theme-aware styling (white | dark | custom)
 * - Smooth animations for selection feedback
 * - Supports RTL/LTR layout direction
 *
 * Props:
 *
 * @param {string} title
 * Main title displayed inside the CardHeader.
 *
 * @param {Object} item
 * Data object used to populate the Card:
 * - headerMeta
 * - headerData
 * - content
 * - footerData
 *
 * @param {"white"|"dark"|"custom"} theme
 * Visual theme for the selected card.
 * - white → light glow + soft blue highlight
 * - dark → dark glow + stronger blue highlight
 * - custom → fully controlled externally
 *
 * Default: "white"
 *
 * @param {"ltr"|"rtl"} dir
 * Text direction of the card content.
 * Used for supporting Arabic / English layouts.
 *
 * Default: "ltr"
 *
 * Visual Behavior:
 * - Applies animated gradient glow behind the card
 * - Adds a colored ring to indicate selection
 * - Slight hover scale for interactivity
 * - Smooth entrance animation (soft fade/slide)
 *
 * Composition:
 * - Uses <Card /> internally for consistent structure
 * - Passes title, metadata, content, and footer to Card
 *
 * Example:
 *
 * <SelectedCard
 *   title="Actions Are Judged by Intentions"
 *   item={hadith}
 *   theme="dark"
 *   dir="rtl"
 * />
 */
