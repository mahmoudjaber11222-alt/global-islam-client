import { useTheme } from "../../context/ThemeProvider";
import useCountdown from "../../hooks/useCountdown";
import { formatTime } from "../../utils/formater";

const radius = 90;
const circumference = 2 * Math.PI * radius;

const sizeMap = {
  sm: "h-32 w-32 ",
  md: "h-44 w-44",
  lg: "h-60 w-60",
};

const ringThemes = {
  blue: {
    primary: "stroke-blue-500",
    background: "stroke-gray-200",
    accent: "stroke-blue-200/20",
  },
  green: {
    primary: "stroke-emerald-500",
    background: "stroke-gray-200",
    accent: "stroke-emerald-200/20",
  },
  amber: {
    primary: "stroke-amber-500",
    background: "stroke-gray-200",
    accent: "stroke-amber-200/20",
  },
  dark: {
    primary: "stroke-emerald-400",
    background: "stroke-white/10",
    accent: "stroke-emerald-400/10",
  },
  white: {
    primary: "stroke-blue-500",
    background: "stroke-gray-200",
    accent: "stroke-blue-500/10",
  },
};

function Countdown({
  staticSeconds,
  leftSeconds,
  label = "",
  theme = "white",
  size = "md",
}) {
  const { colors, isDark } = useTheme();

  const seconds = staticSeconds;
  const remaining = leftSeconds;
  const countUp = seconds - remaining;
  const formattedTime = formatTime(remaining);
  const progress = seconds ? Math.max(0, countUp / seconds) : 0;

  const offset = circumference * (1 - progress);
  const t = ringThemes[theme] || ringThemes.blue;

  // Theme-aware text colors (ring strokes stay untouched!)
  const labelColor = isDark ? colors.tertiary : colors.quaternary;
  const arrowColor = isDark ? colors.quaternary : colors.quinary;
  const timeColor = colors.primary;
  const dotColor = colors.success;

  return (
    <div
      className={`relative flex ${sizeMap[size]} items-center justify-center`}
    >
      <svg className="h-full w-full" viewBox="0 0 200 200">
        {/* BACKGROUND RING */}
        <circle
          cx="100"
          cy="100"
          r={radius}
          className={`fill-none ${t.background}`}
          strokeWidth="12"
        />

        {/* FAINT OUTER GLOW RING */}
        <circle
          cx="100"
          cy="100"
          r={radius - 10}
          className={`fill-none ${t.accent}`}
          strokeWidth="6"
        />

        {/* PROGRESS RING */}
        <circle
          cx="100"
          cy="100"
          r={radius}
          className={`fill-none ${t.primary} transition-all duration-500`}
          strokeWidth="12"
          strokeLinecap="round"
          transform="rotate(-90 100 100)"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>

      {/* CENTER CONTENT */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-2">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-1.5 mb-1">
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ backgroundColor: dotColor }}
            />

            <p
              className="text-[10px] sm:text-xs uppercase tracking-[0.28em] font-semibold"
              style={{ color: labelColor }}
            >
              {label}
            </p>

            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="w-3.5 h-3.5 translate-y-[0.5px]"
              style={{ color: arrowColor }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13 5l7 7-7 7M5 12h14"
              />
            </svg>
          </div>

          <h3
            className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight"
            style={{ color: timeColor }}
          >
            {formattedTime}
          </h3>
        </div>
      </div>
    </div>
  );
}

export default Countdown;
