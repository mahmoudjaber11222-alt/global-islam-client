// import { useDashboard } from "../../../context/DashboardContext";
import PieChart from "./PieChart";
import useDashboard from "../../../hooks/useDashboard.js";
import getFirstNItems from "../../../utils/getNItems.js";
import { useTheme } from "../../../context/ThemeContext";
import {
  formatCount,
  formatPercent,
  normalizeCountryMetrics
} from "../metricFormatting";

function Analatycs({ className = "" }) {
  const { countryFrequancy } = useDashboard();
  const { tokens } = useTheme();
  const normalizedCountryData = normalizeCountryMetrics(countryFrequancy);

  const showFirst5 =
    Array.isArray(normalizedCountryData) &&
    normalizedCountryData.length > 0 &&
    getFirstNItems(5, normalizedCountryData);

  return (
    <section className={`grid gap-6 lg:gap-8 ${className}`}>
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p
              className={`text-xs uppercase tracking-[0.4em] ${tokens.textMuted}`}
            >
              Traffic sources
            </p>
            <h3 className={`text-lg font-semibold ${tokens.textPrimary}`}>
              Share of tracked visits
            </h3>
          </div>
          <span className={`text-xs font-semibold ${tokens.textMuted}`}>
            Current dataset
          </span>
        </div>
        <div className="space-y-4">
          {Array.isArray(showFirst5) && showFirst5.length > 0 ? (
            showFirst5.map((source) => (
              <div
                key={source.countryName}
                className={`rounded-2xl border ${tokens.border} ${tokens.surface} px-4 py-3`}
              >
                <div className="flex items-center justify-between">
                  <p className={`text-sm font-semibold ${tokens.textPrimary}`}>
                    {source.countryName}
                  </p>
                  <p className={`text-sm font-semibold ${tokens.secondary}`}>
                    {formatPercent(source.share)}
                  </p>
                </div>
                <div
                  className={`mt-2 flex flex-wrap gap-2 text-xs ${tokens.textMuted}`}
                >
                  <span>{formatCount(source.count)} visits</span>
                </div>
              </div>
            ))
          ) : (
            <p className={`text-sm ${tokens.textMuted}`}>
              No traffic segments available yet
            </p>
          )}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p
              className={`text-xs uppercase tracking-[0.4em] ${tokens.textMuted}`}
            >
              Geography
            </p>
            <h3 className={`text-lg font-semibold ${tokens.textPrimary}`}>
              Visitor share
            </h3>
          </div>
          <span className={`text-xs font-semibold ${tokens.textMuted}`}>
            Current
          </span>
        </div>
        <div className="w-full">
          {Array.isArray(showFirst5) && showFirst5.length > 0 ? (
            <PieChart
              data={showFirst5}
              dataKey="share"
              nameKey="countryName"
              height={360}
              colors={["#38bdf8", "#0ea5e9", "#10b981", "#a855f7", "#f97316"]}
              valueFormatter={formatPercent}
            />
          ) : (
            <p className={`text-sm ${tokens.textMuted}`}>
              Awaiting data to populate the chart.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default Analatycs;
