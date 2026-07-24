import { useTheme } from "../../context/ThemeProvider";
function Compass({ rotation }) {
  const { colors, isDark } = useTheme();

  // Derived theme colors
  const ringColor = isDark ? `${colors.border}50` : `${colors.border}70`;
  const innerRingColor = isDark ? `${colors.border}40` : `${colors.border2}60`;
  const tickColor = isDark
    ? `${colors.quaternary}80`
    : `${colors.quaternary}60`;
  const labelColor = colors.tertiary;
  const northColor = colors.error;
  const glowColor = `${colors.success}25`;

  // Tick marks generation
  const majorTicks = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
  const minorTicks = Array.from({ length: 72 }, (_, i) => i * 5).filter(
    (t) => !majorTicks.includes(t)
  );

  return (
    <div className="w-full flex items-center justify-center px-4 py-10 select-none">
      <div
        className="relative rounded-full backdrop-blur-2xl flex items-center justify-center overflow-hidden transition-all duration-500"
        style={{
          width: "clamp(220px, 55vw, 320px)",
          height: "clamp(220px, 55vw, 320px)",
          backgroundColor: isDark
            ? `${colors.surface}95`
            : `${colors.surface}90`,
          border: `1.5px solid ${isDark ? `${colors.border}50` : `${colors.border}70`}`,
          boxShadow: isDark
            ? `0 20px 60px rgba(0,0,0,0.5), inset 0 1px 1px ${colors.primary}08`
            : `0 20px 60px rgba(0,0,0,0.08), inset 0 1px 1px ${colors.primary}05`
        }}
      >
        {/* Subtle radial gradient overlay */}
        <div
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            background: `radial-gradient(circle at 35% 35%, ${colors.primary}06, transparent 60%)`
          }}
        />

        {/* Outer decorative ring */}
        <div
          className="absolute rounded-full"
          style={{
            inset: "14px",
            border: `1px solid ${ringColor}`
          }}
        />

        {/* Tick marks - outer */}
        {majorTicks.map((deg) => (
          <div
            key={`major-${deg}`}
            className="absolute w-px origin-bottom"
            style={{
              height: "calc(50% - 18px)",
              bottom: "50%",
              left: "50%",
              transform: `rotate(${deg}deg)`,
              backgroundColor: deg === 0 ? northColor : tickColor
            }}
          >
            <div
              className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-0.5 h-3"
              style={{
                backgroundColor: deg === 0 ? northColor : tickColor
              }}
            />
          </div>
        ))}

        {minorTicks.map((deg) => (
          <div
            key={`minor-${deg}`}
            className="absolute w-px origin-bottom"
            style={{
              height: "calc(50% - 18px)",
              bottom: "50%",
              left: "50%",
              transform: `rotate(${deg}deg)`,
              backgroundColor: tickColor,
              opacity: 0.5
            }}
          >
            <div
              className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-px h-1.5"
              style={{ backgroundColor: tickColor }}
            />
          </div>
        ))}

        {/* Cardinal direction labels */}
        <div className="absolute inset-0">
          {/* N */}
          <div className="absolute top-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-0.5">
            <span
              className="text-sm sm:text-base font-bold tracking-wider"
              style={{ color: northColor }}
            >
              N
            </span>
            <div
              className="w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-b-[6px]"
              style={{ borderBottomColor: northColor }}
            />
          </div>

          {/* S */}
          <span
            className="absolute bottom-5 left-1/2 -translate-x-1/2 text-sm sm:text-base font-medium tracking-wider"
            style={{ color: labelColor }}
          >
            S
          </span>

          {/* W */}
          <span
            className="absolute left-5 top-1/2 -translate-y-1/2 text-sm sm:text-base font-medium tracking-wider"
            style={{ color: labelColor }}
          >
            W
          </span>

          {/* E */}
          <span
            className="absolute right-5 top-1/2 -translate-y-1/2 text-sm sm:text-base font-medium tracking-wider"
            style={{ color: labelColor }}
          >
            E
          </span>
        </div>

        {/* Inner decorative ring */}
        <div
          className="absolute rounded-full"
          style={{
            width: "clamp(90px, 28%, 110px)",
            height: "clamp(90px, 28%, 110px)",
            border: `1px solid ${innerRingColor}`
          }}
        />

        {/* Degree markers around inner ring */}
        {[0, 90, 180, 270].map((deg) => (
          <div
            key={`deg-${deg}`}
            className="absolute w-1 h-1 rounded-full"
            style={{
              backgroundColor: tickColor,
              top: `calc(50% + ${Math.cos(((deg - 90) * Math.PI) / 180) * 14}%)`,
              left: `calc(50% + ${Math.sin(((deg - 90) * Math.PI) / 180) * 14}%)`,
              transform: "translate(-50%, -50%)"
            }}
          />
        ))}

        {/* Center hub */}
        <div
          className="absolute z-20 flex items-center justify-center"
          style={{
            width: "clamp(28px, 8%, 36px)",
            height: "clamp(28px, 8%, 36px)"
          }}
        >
          {/* Outer glow */}
          <div
            className="absolute inset-0 rounded-full blur-md"
            style={{ backgroundColor: `${colors.primary}15` }}
          />
          {/* Center dot */}
          <div
            className="relative w-full h-full rounded-full shadow-lg"
            style={{
              backgroundColor: colors.surface,
              border: `2px solid ${colors.border2}`,
              boxShadow: `0 2px 8px ${colors.primary}20, inset 0 1px 2px ${colors.primary}10`
            }}
          >
            {/* Inner pin */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: colors.primary }}
            />
          </div>
        </div>

        {/* Qibla needle - rotates */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none transition-transform duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] will-change-transform"
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          {/* Needle container */}
          <div
            className="relative flex flex-col items-center"
            style={{ transform: "translateY(-38%)" }}
          >
            {/* Needle head (pointing to qibla) */}
            <div className="relative">
              {/* Glow behind needle */}
              <div
                className="absolute -inset-3 blur-xl rounded-full"
                style={{ backgroundColor: glowColor }}
              />

              {/* Main needle shape - elegant diamond/spade */}
              <div
                className="relative"
                style={{
                  width: "clamp(10px, 3vw, 14px)",
                  height: "clamp(70px, 22%, 100px)"
                }}
              >
                {/* Upper triangle (pointing to qibla) */}
                <div
                  className="absolute top-0 left-1/2 -translate-x-1/2"
                  style={{
                    width: 0,
                    height: 0,
                    borderLeft: "clamp(5px, 1.5vw, 7px) solid transparent",
                    borderRight: "clamp(5px, 1.5vw, 7px) solid transparent",
                    borderBottom: `clamp(35px, 11%, 50px) solid ${colors.success}`,
                    filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.2))"
                  }}
                />
                {/* Lower triangle (counterweight) */}
                <div
                  className="absolute bottom-0 left-1/2 -translate-x-1/2"
                  style={{
                    width: 0,
                    height: 0,
                    borderLeft: "clamp(5px, 1.5vw, 7px) solid transparent",
                    borderRight: "clamp(5px, 1.5vw, 7px) solid transparent",
                    borderTop: `clamp(35px, 11%, 50px) solid ${colors.quaternary}`,
                    opacity: 0.6
                  }}
                />
                {/* Center line */}
                <div
                  className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px"
                  style={{ backgroundColor: colors.success }}
                />
              </div>

              {/* Decorative crescent at needle base */}
              <div
                className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full"
                style={{
                  backgroundColor: colors.success,
                  opacity: 0.15,
                  filter: "blur(4px)"
                }}
              />
            </div>
          </div>
        </div>

        {/* Kaaba indicator - small icon at top */}
        <div className="absolute top-7 left-1/2 -translate-x-1/2 z-10">
          <div
            className="w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-bold"
            style={{
              backgroundColor: `${colors.success}20`,
              border: `1px solid ${colors.success}40`,
              color: colors.success
            }}
          >
            🕋
          </div>
        </div>

        {/* Rotation degree display */}
        <div className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10">
          <div
            className="px-3 py-1 rounded-full text-[10px] font-mono font-medium tracking-wider"
            style={{
              backgroundColor: isDark
                ? `${colors.surface2}80`
                : `${colors.surface2}90`,
              border: `1px solid ${colors.border}`,
              color: colors.tertiary
            }}
          >
            {Math.round(rotation)}°
          </div>
        </div>
      </div>
    </div>
  );
}

export default Compass;
