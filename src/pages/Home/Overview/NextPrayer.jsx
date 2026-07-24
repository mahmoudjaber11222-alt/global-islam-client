import Countdown from "../../../components/prayeres/Countdown";
import { useTheme } from "../../../context/ThemeProvider";

function NextPrayer({
  translatedNextName = "Next Prayer At",
  nextPrayrTime = "00:00",
  nextPrayerName = "Asr",
}) {
  const { colors, isDark } = useTheme();

  return (
    <div
      className="w-full rounded-2xl backdrop-blur-md h-full py-4 transition-colors duration-300"
      style={{
        backgroundColor: isDark ? `${colors.surface}40` : `${colors.surface}90`,
        border: `1px solid ${isDark ? `${colors.border}30` : `${colors.border}50`}`,
        boxShadow: isDark
          ? `0 10px 40px ${colors.surface}30`
          : `0 10px 40px ${colors.quaternary}10`,
      }}
    >
      <div className="flex flex-col justify-center items-center gap-6">
        {/* Countdown Container */}
        <div
          className="rounded-xl"
          style={{
            backgroundColor: isDark
              ? `${colors.surface}30`
              : `${colors.surface2}60`,
            border: `1px solid ${isDark ? `${colors.border}20` : `${colors.border}40`}`,
          }}
        >
          <Countdown
            staticSeconds={500}
            leftSeconds={500}
            label={nextPrayerName}
            theme={isDark ? "dark" : "white"}
          />
        </div>

        {/* Prayer Info */}
        <div className="flex flex-1 flex-col items-center justify-center gap-3">
          {/* Label */}
          <p
            className="text-xs uppercase tracking-[0.35em] font-medium"
            style={{ color: colors.tertiary }}
          >
            {translatedNextName}
          </p>

          {/* Time */}
          <h3 className="text-4xl text-center font-semibold tracking-tight text-white">
            {nextPrayrTime}
          </h3>
        </div>
      </div>
    </div>
  );
}

export default NextPrayer;
