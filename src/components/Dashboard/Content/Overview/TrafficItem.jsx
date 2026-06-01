import PrayerItem from "../../../prayeres/PrayerItem";

/**
 * @typedef {Object} TrafficItemProps
 *
 * @property {string} [label]
 * Label text displayed as the main identifier (mapped to `name` in PrayerItem).
 *
 * @property {string|number} [value]
 * Value displayed on the right side (mapped to `time` in PrayerItem).
 *
 * @property {React.ComponentType<{ size?: number, className?: string }>} [icon]
 * Optional icon component displayed alongside the label.
 *
 * @property {"blue"|"green"|"amber"|"dark"|"white"} [theme]
 * Visual theme passed down to the underlying PrayerItem component.
 */

/**
 * TrafficItem Component
 *
 * A lightweight wrapper around `PrayerItem` used to display
 * simple labeled data (e.g., country traffic, stats, metrics).
 *
 * It maps:
 * - `label` → PrayerItem.name
 * - `value` → PrayerItem.time
 *
 * @param {TrafficItemProps} props
 *
 * @example
 * <TrafficItem
 *   label="Jordan"
 *   value="458"
 *   theme="blue"
 * />
 *
 * @example
 * <TrafficItem
 *   label="USA"
 *   value="1.2k"
 *   icon={GlobeIcon}
 *   theme="dark"
 * />
 */
function TrafficItem({
  label = "Jordan",
  value = "458",
  icon,
  theme = "white"
}) {
  return (
    <div className="w-full h-full">
      <PrayerItem icon={icon} name={label} time={value} theme={theme} />
    </div>
  );
}

export default TrafficItem;
