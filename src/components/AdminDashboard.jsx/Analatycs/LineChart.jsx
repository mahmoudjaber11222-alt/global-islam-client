import {
  LineChart as RechartsLine,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import { useTheme } from "../../../context/ThemeContext";

/**
 * LineChart Component
 *
 * A reusable, responsive line chart built on top of Recharts.
 * Designed to visualize trends over time or across ordered categories.
 *
 * @component
 *
 * @param {Array<Object>} data
 *  Array of data points used to render the chart.
 *  Each object represents one point on the line.
 *
 *  Example:
 *  [
 *    { date: "Jan", value: 100 },
 *    { date: "Feb", value: 200 }
 *  ]
 *
 * @param {string} dataKey
 *  Key in each data object that contains the numeric value
 *  plotted along the Y-axis.
 *
 * @param {string} xAxisKey
 *  Key in each data object used for the X-axis labels
 *  (e.g. month, date, category).
 *
 * @param {string} title
 *  Optional title displayed above the chart.
 *  If omitted or falsy, the title is not rendered.
 *
 * @param {string} color
 *  Stroke color of the line and fill color of data point dots.
 *  Accepts any valid CSS color value.
 *
 * @param {number} height
 *  Height of the chart container in pixels.
 *  Width is always responsive (100%).
 *
 * @returns {JSX.Element}
 *  A responsive line chart with grid, axes, tooltip, and animated points.
 */
function LineChart({
  data = [
    { name: "Jan", value: 100 },
    { name: "Feb", value: 200 },
    { name: "Jan", value: 100 },
    { name: "Feb", value: 200 },
    { name: "Jan", value: 100 },
    { name: "Feb", value: 200 }
  ],
  dataKey = "value",
  xAxisKey = "name",
  title,
  color = "#0ea5e9",
  height = 300
}) {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const axisColor = isLight ? "#1f2937" : "#94a3b8";
  const gridStroke = isLight ? "#e2e8f0" : "#1f2937";
  const tooltipBg = isLight ? "#ffffff" : "#0f172a";
  const tooltipBorder = isLight ? "#e5e7eb" : "#1f2937";
  const tooltipTextColor = isLight ? "#0f172a" : "#e2e8f0";
  const tooltipShadow = isLight
    ? "0 10px 25px rgba(15, 23, 42, 0.15)"
    : "0 10px 30px rgba(2, 6, 23, 0.7)";
  return (
    <div className="w-full">
      {/* Chart title */}
      {title && (
        <h4 className="text-sm font-medium text-gray-700 mb-4">{title}</h4>
      )}

      {/* Responsive wrapper to adapt chart width */}
      <ResponsiveContainer width="100%" height={height}>
        <RechartsLine data={data}>
          {/* Background grid for visual guidance */}
          <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />

          {/* X-axis displaying category or time labels */}
          <XAxis
            dataKey={xAxisKey}
            stroke={axisColor}
            style={{ fontSize: "12px" }}
          />

          {/* Y-axis displaying numeric scale */}
          <YAxis stroke={axisColor} style={{ fontSize: "12px" }} />

          {/* Tooltip displayed on hover */}
          <Tooltip
            contentStyle={{
              backgroundColor: tooltipBg,
              border: `1px solid ${tooltipBorder}`,
              borderRadius: "4px",
              boxShadow: tooltipShadow,
              color: tooltipTextColor
            }}
            labelStyle={{ color: tooltipTextColor }}
          />

          {/* Line representing the data trend */}
          <Line
            type="monotoneX"
            dataKey={dataKey}
            stroke={color}
            strokeWidth={2}
            dot={{ fill: color, r: 4 }}
            activeDot={{ r: 6 }}
          />
        </RechartsLine>
      </ResponsiveContainer>
    </div>
  );
}

export default LineChart;
