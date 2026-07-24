import { useTheme } from "../../context/ThemeProvider";
function ResourcesItem({ url, dir = "rtl" }) {
  const { colors, isDark } = useTheme();

  // Extract a readable label from the URL
  const getTitle = (link) => {
    try {
      const clean = new URL(link).hostname.replace("www.", "");
      return clean;
    } catch {
      return link;
    }
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      dir={dir}
      className="block max-w-3xl mx-auto px-4 sm:px-6 lg:px-0 mt-3 group"
    >
      <div
        className="
          flex items-center justify-between gap-3
          backdrop-blur-sm
          rounded-lg
          px-4 py-3
          shadow-sm
          transition-all duration-300
          hover:shadow-md hover:-translate-y-0.5
        "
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
        {/* Left icon */}
        <span className="text-lg" style={{ color: colors.accent }}>
          🔗
        </span>

        {/* Middle text */}
        <p
          className={`
            ${dir === "rtl" ? "font-sub" : "font-en"}
            text-sm sm:text-base md:text-lg
            font-medium
            truncate
            flex-1
          `}
          style={{ color: colors.primary }}
        >
          {url}
        </p>

        {/* Right arrow */}
        <span
          className="transition-colors duration-300"
          style={{ color: colors.quaternary }}
        >
          →
        </span>
      </div>
    </a>
  );
}

export default ResourcesItem;
