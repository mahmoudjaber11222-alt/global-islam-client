import { useTheme } from "../../context/ThemeProvider";
function Resources({ resources = [] }) {
  const { colors, isDark } = useTheme();

  return (
    <div className="w-full animate-in fade-in duration-300">
      <div
        className="w-full max-w-3xl mx-auto rounded-[28px] border shadow-sm overflow-hidden"
        style={{
          backgroundColor: colors.surface,
          borderColor: colors.border
        }}
      >
        {/* HEADER */}
        <div
          className="flex items-center justify-between px-6 sm:px-8 py-5 border-b"
          style={{ borderColor: colors.surface2 }}
        >
          <div className="flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: colors.success }}
            />

            <h3
              className="text-sm font-semibold tracking-tight"
              style={{ color: colors.primary }}
            >
              Sources
            </h3>
          </div>

          <span
            className="text-xs tracking-tight"
            style={{ color: colors.quaternary }}
          >
            References
          </span>
        </div>

        {/* CONTENT */}
        <div className="px-3 sm:px-4 py-3">
          {resources?.length > 0 ? (
            <div
              className="max-h-[260px] overflow-y-auto pr-1"
              style={{
                scrollbarWidth: "thin",
                scrollbarColor: `${colors.border} transparent`
              }}
            >
              {resources.map((item, index) => (
                <a
                  key={index}
                  href={item}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-3 sm:px-4 py-3 rounded-xl transition-colors duration-200 group"
                  style={{
                    borderBottom:
                      index < resources.length - 1
                        ? `1px solid ${colors.surface2}`
                        : "none"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = isDark
                      ? colors.surface4
                      : colors.surface2;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                  }}
                >
                  {/* LEFT */}
                  <div className="min-w-0">
                    <p
                      className="text-sm truncate"
                      style={{ color: colors.secondary }}
                    >
                      {item}
                    </p>

                    <p
                      className="text-xs mt-0.5"
                      style={{ color: colors.quaternary }}
                    >
                      External reference
                    </p>
                  </div>

                  {/* ICON */}
                  <span
                    className="text-xs ml-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    style={{ color: colors.quaternary }}
                  >
                    ↗
                  </span>
                </a>
              ))}
            </div>
          ) : (
            <div className="py-10 text-center">
              <p className="text-sm" style={{ color: colors.quaternary }}>
                No sources available for this response
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Resources;
