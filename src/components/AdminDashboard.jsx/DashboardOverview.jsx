import Analatycs from "./Analatycs/Analatycs";
import LineChart from "./Analatycs/LineChart";
import KPICard from "./KPICard";
import { useTheme } from "../../context/ThemeContext";
// import { useUser } from "../../context/userDataContext";
import {
  buildTrendSummary,
  formatCount,
  sanitizeCount
} from "./metricFormatting";
import useDashboard from "../../hooks/useDashboard";

function DashboardOverview() {
  const {
    dataLastDay,
    dataLastWeek,
    mostVisistedSection,
    compareLast2Days,
    sortedData,
    compareLast2Months,
    monthlyData,
    compareLast2Weeks
  } = useDashboard();
  const { tokens } = useTheme();

  const dailyViews = sanitizeCount(dataLastDay?.length);
  const weeklyViews = sanitizeCount(dataLastWeek?.length);
  const dailyTrend = buildTrendSummary({
    currentValue: dailyViews,
    trend: compareLast2Days,
    previousLabel: "the previous 24 hours"
  });
  const weeklyTrend = buildTrendSummary({
    currentValue: weeklyViews,
    trend: compareLast2Weeks,
    previousLabel: "the previous 7 days"
  });
  const monthlyTrend = buildTrendSummary({
    trend: compareLast2Months,
    previousLabel: "the previous 30 days"
  });

  const overviewKPIS = [
    {
      title: "views last 24 hours",
      value: formatCount(dailyViews),
      detail: dailyTrend.detail
    },
    {
      title: "visits last 7 days",
      value: formatCount(weeklyViews),
      detail: weeklyTrend.detail
    },
    {
      title: "most visited section",
      value: mostVisistedSection ? mostVisistedSection[0] : "/",
      detail: "Most visited all time"
    }
  ];

  const trendClass = (tone) => {
    if (tone === "success") return tokens.success;
    if (tone === "warning") return tokens.warning;
    return tokens.textMuted;
  };

  return (
    <div
      className={`min-h-screen px-4 py-8 sm:px-8 lg:px-12 ${tokens.background} ${tokens.textPrimary}`}
    >
      <div className="mb-6 flex max-w-3xl flex-col gap-2">
        <p className={`text-xs uppercase tracking-[0.5em] ${tokens.textMuted}`}>
          Insights
        </p>
        <h2 className={`text-3xl font-semibold ${tokens.textPrimary}`}>
          Dashboard overview
        </h2>
        <p className={`max-w-2xl text-sm ${tokens.textMuted}`}>
          High level metrics, trending sections, and growth signals for the
          site.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {overviewKPIS.map((item) => (
          <section
            key={item.title}
            className={`rounded-3xl border ${tokens.border} ${tokens.surface} ${tokens.shadow} p-6`}
          >
            <KPICard
              name={item.title}
              value={item.value}
              detail={item.detail}
            />
          </section>
        ))}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-6">
          <section
            className={`flex flex-col gap-6 rounded-3xl border ${tokens.border} ${tokens.surface} ${tokens.shadow} p-6`}
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p
                  className={`text-xs uppercase tracking-[0.4em] ${tokens.textMuted}`}
                >
                  Traffic
                </p>
                <h3 className={`text-xl font-semibold ${tokens.textPrimary}`}>
                  Visits over time
                </h3>
              </div>
              <span
                className={`${trendClass(monthlyTrend.tone)} text-sm font-semibold`}
              >
                {`${monthlyTrend.shortLabel}`} vs previous 30 days
              </span>
            </div>
            <LineChart
              dataKey="count"
              data={monthlyData || [{ count: 0, name: "-" }]}
              xAxisKey="name"
              height={320}
              color="#38bdf8"
            />
          </section>

          <section
            className={`flex flex-col gap-4 rounded-3xl border ${tokens.border} ${tokens.surface} ${tokens.shadow} p-6`}
          >
            <div className="flex items-center justify-between">
              <h3 className={`text-lg font-semibold ${tokens.textPrimary}`}>
                Top sections
              </h3>
              <span
                className={`text-xs uppercase tracking-[0.5em] ${tokens.textMuted}`}
              >
                Live
              </span>
            </div>
            <div className="space-y-3">
              {Array.isArray(sortedData) && sortedData.length > 0 ? (
                sortedData.map((section) => (
                  <div
                    key={section[0]}
                    className={`flex items-center justify-between rounded-2xl border ${tokens.border} ${tokens.surface} px-4 py-3`}
                  >
                    <div>
                      <p
                        className={`text-sm font-semibold ${tokens.textPrimary}`}
                      >
                        {section[0]}
                      </p>
                    </div>
                    <p
                      className={`text-sm font-semibold ${tokens.textPrimary}`}
                    >
                      {formatCount(section[1])}
                    </p>
                  </div>
                ))
              ) : (
                <p className={`text-sm ${tokens.textMuted}`}>
                  No data available yet
                </p>
              )}
            </div>
          </section>
        </div>

        <Analatycs
          className={`rounded-3xl border ${tokens.border} ${tokens.surface} ${tokens.shadow} p-6`}
        />
      </div>
    </div>
  );
}

export default DashboardOverview;
