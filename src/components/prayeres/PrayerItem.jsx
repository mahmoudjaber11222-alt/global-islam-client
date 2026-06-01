/**
 * PrayerItem - Displays a single prayer time row with theme + active state.
 *
 * @component
 *
 * @param {Object} props
 * @param {React.ReactNode} props.icon - Icon shown on the left side
 * @param {string} [props.name="Duhr"] - Name of the prayer (e.g. Fajr, Asr, Maghrib)
 * @param {string} [props.time="16:44"] - Time string to display
 * @param {boolean} [props.active=false] - If true, highlights this prayer as active
 * @param {"blue" | "green" | "amber" | "dark" | "white"} [props.theme="blue"]
 * Theme of the component (controls colors + styling)
 *
 * @returns {JSX.Element}
 */
const themes = {
  blue: {
    base: "bg-blue-50 text-blue-600 border-blue-100",
    active: "bg-blue-500 text-white shadow-blue-300",
    ring: "ring-blue-400/30"
  },

  green: {
    base: "bg-emerald-50 text-emerald-600 border-emerald-100",
    active: "bg-emerald-500 text-white shadow-emerald-300",
    ring: "ring-emerald-400/30"
  },

  amber: {
    base: "bg-amber-50 text-amber-600 border-amber-100",
    active: "bg-amber-500 text-white shadow-amber-300",
    ring: "ring-amber-400/30"
  },

  // 🌙 Dark theme (modern + soft neon feel)
  dark: {
    base: "bg-gray-900 text-white/70 border-white/10",
    active: "bg-emerald-500 text-white shadow-emerald-500/20",
    ring: "ring-emerald-400/20"
  },

  // ☀️ White theme (clean minimal UI)
  white: {
    base: "bg-white text-gray-700 border-gray-200",
    active: "bg-blue-500 text-white shadow-blue-300",
    ring: "ring-blue-400/20"
  }
};
function PrayerItem({
  icon,
  name = "Duhr",
  time = "16:44",
  active = false,
  theme = "blue"
}) {
  const t = themes[theme] || themes.blue;

  return (
    <div
      className={`
        relative flex items-center justify-between
        px-4 py-3 rounded-xl border
        transition-all duration-300
        ${active ? `${t.active} animate-prayerPulse` : `${t.base}`}
      `}
    >
      {/* ICON + NAME */}
      <div className="flex items-center gap-3">
        <div
          className={`
            text-lg transition-transform duration-300
            ${active ? "scale-110" : "scale-100"}
          `}
        >
          {icon}
        </div>

        <span className="font-medium tracking-wide">{name}</span>
      </div>

      {/* TIME */}
      <span className="font-semibold tracking-wider">{time}</span>

      {/* ACTIVE GLOW RING */}
      {active && (
        <div className={`absolute inset-0 rounded-xl ring-2 ${t.ring}`} />
      )}
    </div>
  );
}

export default PrayerItem;
