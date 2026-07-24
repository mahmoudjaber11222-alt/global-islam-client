import { useTheme } from "../../context/ThemeProvider";
function SummaryContainer({ children, title = "الخلاصة", dir = "rtl" }) {
  const { colors, isDark } = useTheme();

  return (
    <section dir={dir} className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-0 mt-10">
      <div
        className="
          relative
          rounded-2xl
          p-5 sm:p-6 md:p-8
          shadow-sm
          transition-all duration-300
          hover:shadow-md
        "
        style={{
          background: isDark
            ? `linear-gradient(to bottom right, ${colors.surface4}, ${colors.surface}, ${colors.surface6})`
            : `linear-gradient(to bottom right, ${colors.surface5}, ${colors.surface}, ${colors.surface3})`,
          border: `1px solid ${isDark ? colors.border4 : colors.border3}`
        }}
      >
        {/* Accent bar */}
        <span
          className="absolute top-0 h-full w-1.5 rounded-full"
          style={{
            right: dir === "rtl" ? "0" : "auto",
            left: dir === "rtl" ? "auto" : "0",
            background: `linear-gradient(to bottom, ${colors.accent}, ${colors.accentMuted})`
          }}
        />

        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold"
            style={{
              background: `linear-gradient(to bottom right, ${colors.accent}, ${colors.accentMuted})`,
              color: isDark ? colors.background : "#ffffff"
            }}
          >
            ✓
          </div>

          <h3
            className={`
              ${dir === "rtl" ? "font-sub" : "font-en"}
              text-lg sm:text-xl md:text-2xl
              font-bold
            `}
            style={{ color: colors.primary }}
          >
            {title}
          </h3>
        </div>

        {/* Content */}
        <div
          className={`
            ${dir === "rtl" ? "font-sub" : "font-en"}
            text-[15px] sm:text-base md:text-lg
            leading-loose
          `}
          style={{ color: colors.secondary }}
        >
          {children}
        </div>
      </div>
    </section>
  );
}

export default SummaryContainer;
