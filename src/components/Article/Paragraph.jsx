import { useTheme } from "../../context/ThemeProvider";
function Paragraph({ children, dir = "rtl" }) {
  const { colors, isDark } = useTheme();

  return (
    <p
      dir={dir}
      className={`
        ${dir === "rtl" ? "font-sub" : "font-en"}
        px-4 
        mt-5
        text-[15px] sm:text-base md:text-lg
        leading-loose
        tracking-wide
        backdrop-blur-sm
        rounded-lg
        shadow-sm
        transition-all duration-300
        hover:shadow-md
      `}
      style={{
        color: colors.secondary,
        backgroundColor: isDark ? `${colors.surface}99` : `${colors.surface}99`,
        border: `1px solid ${isDark ? colors.border : colors.border}`
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = colors.surface;
        e.currentTarget.style.borderColor = colors.border2;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = isDark
          ? `${colors.surface}99`
          : `${colors.surface}99`;
        e.currentTarget.style.borderColor = isDark
          ? colors.border
          : colors.border;
      }}
    >
      {children}
    </p>
  );
}

export default Paragraph;
