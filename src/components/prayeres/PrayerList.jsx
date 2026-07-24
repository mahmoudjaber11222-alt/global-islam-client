import { useTheme } from "../../context/ThemeProvider";
import { useMemo } from "react";

function PrayerList({
  prayers = [],
  className = "",
  nextPrayerKey = "fajr",
  timezone,
  methodName
}) {
  const { colors, isDark } = useTheme();

  // Theme-aware styles
  const containerStyle = useMemo(
    () => ({
      backgroundColor: isDark ? `${colors.surface}60` : `${colors.surface}80`,
      border: isDark ? `${colors.border}30` : `${colors.border}50`,
      backdropFilter: "blur(24px)",
      boxShadow: isDark
        ? `0 2px 10px ${colors.surface}20`
        : `0 2px 10px ${colors.quaternary}08`
    }),
    [colors, isDark]
  );

  const getItemStyle = (isNext) => ({
    backgroundColor: isNext
      ? isDark
        ? `${colors.success}15`
        : `${colors.success}10`
      : isDark
        ? `${colors.surface}40`
        : `${colors.surface}60`,
    border: `1px solid ${
      isNext
        ? isDark
          ? `${colors.success}40`
          : `${colors.success}30`
        : isDark
          ? `${colors.border}30`
          : `${colors.border}50`
    }`
  });

  const getItemHoverStyle = (isNext) => ({
    backgroundColor: isNext
      ? isDark
        ? `${colors.success}20`
        : `${colors.success}15`
      : isDark
        ? `${colors.surface2}60`
        : `${colors.surface2}80`,
    boxShadow: `0 2px 8px ${colors.surface}20`,
    transform: "translateY(-2px)"
  });

  const getTimeBadgeStyle = (isNext) => ({
    backgroundColor: isNext
      ? colors.success
      : isDark
        ? colors.surface2
        : colors.surface2,
    color: isNext
      ? isDark
        ? colors.background
        : colors.surface
      : colors.secondary
  });

  const metaContainerStyle = {
    backgroundColor: isDark ? `${colors.surface}40` : `${colors.surface}60`,
    border: isDark ? `${colors.border}30` : `${colors.border}50`,
    backdropFilter: "blur(24px)"
  };

  const methodBadgeStyle = {
    backgroundColor: isDark ? `${colors.surface2}60` : `${colors.surface2}80`,
    color: colors.secondary
  };

  const timezoneBadgeStyle = {
    backgroundColor: isDark ? `${colors.accent}15` : `${colors.accent}10`,
    color: colors.accent
  };

  return (
    <section
      className={`w-full rounded-3xl p-4 sm:p-6 ${className}`}
      style={containerStyle}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          {(timezone || methodName) && (
            <div className="flex flex-wrap gap-2 mt-3"></div>
          )}
        </div>
      </div>

      {/* List */}
      <div className="space-y-3">
        {prayers.map((prayer, index) => {
          const isNext =
            prayer?.name?.toLowerCase() === nextPrayerKey?.toLowerCase();

          return (
            <div
              key={index}
              className="group relative flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300"
              style={getItemStyle(isNext)}
              onMouseEnter={(e) => {
                Object.assign(e.currentTarget.style, getItemHoverStyle(isNext));
              }}
              onMouseLeave={(e) => {
                Object.assign(e.currentTarget.style, getItemStyle(isNext));
              }}
            >
              {/* Left */}
              <div className="flex items-center gap-3 min-w-0">
                <div className="min-w-0">
                  <h3
                    className="tracking-wide truncate font-medium"
                    style={{
                      color: isNext ? colors.successText : colors.primary
                    }}
                  >
                    {prayer.label}
                  </h3>
                  <p
                    className="text-xs font-light mt-0.5 truncate"
                    style={{ color: colors.tertiary }}
                  >
                    {prayer?.value}
                  </p>
                </div>
              </div>

              {/* Time */}
              <div
                className="rounded-xl px-3 py-2 text-sm font-light whitespace-nowrap transition-all duration-200"
                style={getTimeBadgeStyle(isNext)}
              >
                {prayer.time}
              </div>
            </div>
          );
        })}

        {/* Meta Info */}
        <div className="w-full flex flex-col items-center justify-center gap-3 mt-6">
          {(methodName || timezone) && (
            <div
              className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 px-4 py-2 rounded-2xl shadow-sm"
              style={metaContainerStyle}
            >
              {methodName && (
                <span
                  className="flex items-center gap-2 text-xs sm:text-sm font-light px-3 py-1.5 rounded-full"
                  style={methodBadgeStyle}
                >
                  📖 {methodName}
                </span>
              )}

              {timezone && (
                <span
                  className="flex items-center gap-2 text-xs sm:text-sm font-light px-3 py-1.5 rounded-full"
                  style={timezoneBadgeStyle}
                >
                  🌍 {timezone}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default PrayerList;
