import { useTheme } from "../../context/ThemeProvider";
function ResourcesBox({ title = "المصادر", children, dir = "rtl" }) {
  const { colors, isDark } = useTheme();

  return (
    <section
      dir={dir}
      className="w-full mx-auto px-4 sm:px-2 lg:px-0 mt-10 overflow-auto"
    >
      <div
        className="
          backdrop-blur-sm
          rounded-2xl
          p-5 sm:p-6 md:p-8
          shadow-sm
          transition-all duration-300
        "
        style={{
          backgroundColor: isDark
            ? `${colors.surface}70`
            : `${colors.surface2}90`,
          border: `1px solid ${colors.border}`
        }}
      >
        {/* Header */}
        {title && (
          <h3
            className="text-lg font-semibold mb-4"
            style={{ color: colors.primary }}
          >
            {title}
          </h3>
        )}

        {/* Content: clean vertical list */}
        <div className="gap-3 overflow-auto">{children}</div>
      </div>
    </section>
  );
}

export default ResourcesBox;
