import { useTheme } from "../../context/ThemeProvider";

function MentionCategory({
  name,
  icon: Icon,
  theme = "dark",
  accentColor,
  onClick,
}) {
  const { colors, isDark } = useTheme();

  const actualAccent = accentColor || colors.accent;

  return (
    <div
      onClick={onClick}
      className="cursor-pointer group relative w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 rounded-2xl backdrop-blur-md overflow-hidden transition-colors duration-200 shadow-lg active:opacity-90"
      style={{
        backgroundColor: isDark ? `${colors.surface}60` : `${colors.surface}90`,
        borderColor: `${actualAccent}20`,
        borderWidth: "1px",
        borderStyle: "solid",
      }}
    >
      {/* SOFT HOVER OVERLAY */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
        style={{ backgroundColor: `${actualAccent}08` }}
      />

      {/* TOP LIGHT BORDER */}
      <div
        className="absolute top-0 left-0 right-0 h-px transition-colors duration-200"
        style={{
          backgroundColor: "transparent",
        }}
      />

      {/* CONTENT */}
      <div className="relative z-10 flex items-center gap-4 w-full min-w-0">
        {/* ICON */}
        <div
          className="flex items-center justify-center w-12 h-12 rounded-2xl shadow-inner flex-shrink-0 transition-colors duration-200 group-hover:brightness-110"
          style={{
            backgroundColor: `${actualAccent}15`,
            borderColor: `${actualAccent}20`,
            borderWidth: "1px",
            borderStyle: "solid",
          }}
        >
          <Icon
            className="text-2xl sm:text-3xl transition-opacity duration-200 group-hover:opacity-90"
            style={{ color: actualAccent }}
          />
        </div>

        {/* TEXT */}
        <div className="flex flex-col min-w-0 flex-1">
          <span
            className="text-sm sm:text-base lg:text-[15px] font-semibold tracking-wide whitespace-normal break-words transition-opacity duration-200 group-hover:opacity-95"
            style={{ color: colors.primary }}
          >
            {name}
          </span>

          {/* HOVER LINE */}
          <div
            className="mt-1 h-[2px] w-10 group-hover:w-16 rounded-full transition-all duration-200"
            style={{
              backgroundColor: `${actualAccent}50`,
            }}
          />
        </div>
      </div>

      {/* STATUS DOT */}
      <div
        className="relative z-10 w-2.5 h-2.5 rounded-full transition-colors duration-200 flex-shrink-0"
        style={{
          backgroundColor: `${actualAccent}70`,
        }}
      />
    </div>
  );
}

export default MentionCategory;
