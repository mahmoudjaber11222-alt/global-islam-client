import { useTheme } from "../../context/ThemeProvider";
function UnorderedList({ items, dir = "rtl" }) {
  const { colors, isDark } = useTheme();

  return (
    <div dir={dir} className="px-4 sm:px-6 lg:px-0 mt-6">
      <ul className="space-y-4">
        {items.map((item, index) => (
          <li
            key={index}
            className="flex items-start gap-3 backdrop-blur-sm rounded-xl px-4 py-3 shadow-sm transition-all duration-300 hover:shadow-md"
            style={{
              backgroundColor: isDark
                ? `${colors.surface}80`
                : `${colors.surface}99`,
              border: `1px solid ${colors.border}`
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = colors.surface;
              e.currentTarget.style.borderColor = colors.border2;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = isDark
                ? `${colors.surface}80`
                : `${colors.surface}99`;
              e.currentTarget.style.borderColor = colors.border;
            }}
          >
            {/* Custom bullet */}
            <span
              className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full text-sm font-bold mt-1"
              style={{
                background: `linear-gradient(to bottom right, ${colors.success}, ${colors.successText})`,
                color: isDark ? colors.background : "#ffffff"
              }}
            >
              ✓
            </span>

            {/* Text */}
            <span
              className={`
                ${dir === "rtl" ? "font-sub" : "font-en"}
                text-[15px] sm:text-base md:text-lg
                leading-loose
              `}
              style={{ color: colors.secondary }}
            >
              {item}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UnorderedList;
