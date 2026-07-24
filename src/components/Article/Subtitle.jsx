import { useTheme } from "../../context/ThemeProvider";
function Subtitle({ children, dir = "rtl" }) {
  const { colors, isDark } = useTheme();

  return (
    <div dir={dir} className="px-4 sm:px-6 lg:px-0 mt-4">
      <p
        className="
          font-arabic
          text-sm sm:text-base md:text-lg
          leading-relaxed
          relative
          pl-4 pr-4
          before:absolute before:top-0 before:bottom-0 before:w-1 before:rounded-full
          before:left-0 rtl:before:right-0 rtl:before:left-auto
          backdrop-blur-sm
          rounded-lg
          shadow-sm
          py-3
          px-4
          transition-all duration-300
          hover:shadow-md
        "
        style={{
          color: colors.tertiary,
          backgroundColor: isDark
            ? `${colors.surface}70`
            : `${colors.surface2}90`,
          border: `1px solid ${colors.border}`
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = colors.surface;
          e.currentTarget.style.borderColor = colors.border2;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = isDark
            ? `${colors.surface}70`
            : `${colors.surface2}90`;
          e.currentTarget.style.borderColor = colors.border;
        }}
      >
        {/* Left accent line */}
        <span
          className="absolute top-0 bottom-0 w-1 rounded-full"
          style={{
            left: dir === "rtl" ? "auto" : "0",
            right: dir === "rtl" ? "0" : "auto",
            background: `linear-gradient(to bottom, ${colors.accent}, ${colors.accentMuted})`
          }}
        />
        {children}
      </p>
    </div>
  );
}

export default Subtitle;
