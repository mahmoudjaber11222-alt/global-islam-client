import { useTheme } from "../../context/ThemeProvider";
function Title({ dir = "rtl", title, subtitle }) {
  const { colors, isDark } = useTheme();

  return (
    <div dir={dir} className="max-w-3xl mx-auto px-4 py-8 text-center">
      {/* Title */}
      <h1
        className={`
          ${dir === "rtl" ? "font-sub" : "font-en"}
          text-3xl sm:text-4xl md:text-5xl
          font-extrabold
          leading-tight
          tracking-tight
          bg-clip-text text-transparent
          relative inline-block
        `}
        style={{
          backgroundImage: isDark
            ? `linear-gradient(to right, ${colors.primary}, ${colors.secondary}, ${colors.tertiary})`
            : `linear-gradient(to right, ${colors.primary}, ${colors.secondary}, ${colors.quaternary})`
        }}
      >
        {title}

        {/* Accent underline */}
        <span
          className={`
            absolute -bottom-2 h-1 w-16 rounded-full
            ${dir === "rtl" ? "right-1/2 translate-x-1/2" : "left-1/2 -translate-x-1/2"}
          `}
          style={{
            background: `linear-gradient(to right, ${colors.accent}, ${colors.accentMuted})`
          }}
        />
      </h1>

      {/* Subtitle */}
      {subtitle && (
        <p
          className={`
            mt-6
            text-sm sm:text-base md:text-lg
            leading-relaxed
            max-w-2xl mx-auto
            ${dir === "rtl" ? "font-sub" : "font-en"}
          `}
          style={{ color: colors.tertiary }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default Title;
