import KPIContainer from "./KPIContainer";
import KPICard from "./KPICard";
import useDashboard from "../../../../hooks/useDashboard";
import DashboardSection from "../../DashboardSection";
import { MdOutlineNearbyError } from "react-icons/md";

import {
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer,
  Cell,
  Legend,
  LineChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Line
} from "recharts";
import Loader from "../../../common/Loader";
import Toast from "../../../common/Toast";

const MONTH_ORDER = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];
function Overview() {
  const {
    KPIData,
    mostVisitedCountries,
    visitsOverTime,
    loading,
    mostVisitedSectionsList,
    error
  } = useDashboard();
  const kpis = [
    {
      title: "Visits Last 24 Hours",
      value: KPIData?.last1?.length || 0,
      theme: "success"
    },
    {
      title: "Visits Last 7 Days",
      value: KPIData?.last7?.length || 0,
      theme: "success"
    },
    {
      title: "Most Visited Section",
      value: mostVisitedSectionsList[0]?.key || "—",
      theme: "success"
    }
  ];
  // if mostVisitedCountries more than n items then slice it
  const slicedData = mostVisitedCountries?.slice(0, 5);
  const COLORS = [
    "#22c55e", // green
    "#3b82f6", // blue
    "#f59e0b", // amber
    "#ef4444", // red
    "#8b5cf6", // violet
    "#06b6d4", // cyan
    "#ec4899", // pink
    "#84cc16", // lime
    "#f97316", // orange
    "#14b8a6", // teal
    "#6366f1", // indigo
    "#a855f7", // purple
    "#eab308", // yellow
    "#10b981", // emerald
    "#64748b", // slate
    "#0ea5e9", // sky
    "#d946ef", // fuchsia
    "#65a30d", // olive
    "#dc2626", // dark red
    "#7c3aed" // deep violet
  ];
  const chartData = MONTH_ORDER.map((month) => {
    const found = visitsOverTime?.find((item) => item.key === month);

    return {
      month,
      visits: found ? found.value : 0
    };
  });
  if (error)
    return (
      <div className="max-w-5xl mx-auto">
        <Toast
          icon={MdOutlineNearbyError}
          allowClose={false}
          title="Too many requests"
          theme="error"
          msg="Something went wrong while fetching analatycs data, please try again later, if problem persist, contact website owner"
        />
      </div>
    );
  if (loading) return <Loader />;
  return (
    <div className="flex flex-col gap-6">
      <KPIContainer>
        {kpis.map((item, index) => (
          <KPICard
            key={index}
            theme={item.theme}
            footer={item.footer}
            title={item.title}
            value={item.value}
          />
        ))}{" "}
      </KPIContainer>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* TRAFFIC SOURCES */}
        <DashboardSection
          title="Top Traffic Sources by Country"
          subtitle="Discover which countries generate the highest number of visitors across your platform."
        >
          <div className="w-full h-[460px] pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={slicedData}
                  dataKey="value"
                  nameKey="key"
                  cx="50%"
                  cy="50%"
                  innerRadius={85}
                  outerRadius={130}
                  paddingAngle={3}
                  cornerRadius={8}
                  labelLine={false}
                  label={({ key, percent }) =>
                    `${key} ${(percent * 100).toFixed(0)}%`
                  }
                >
                  {slicedData.map((entry, index) => (
                    <Cell
                      key={`outer-${index}`}
                      fill={COLORS[index % COLORS.length]}
                      className="transition-opacity duration-200 hover:opacity-80"
                    />
                  ))}
                </Pie>

                <Tooltip
                  contentStyle={{
                    borderRadius: "14px",
                    border: "1px solid #e5e7eb",
                    background: "rgba(255,255,255,0.96)",
                    backdropFilter: "blur(10px)",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.08)"
                  }}
                />

                <Legend
                  verticalAlign="bottom"
                  iconType="circle"
                  wrapperStyle={{
                    paddingTop: "18px",
                    fontSize: "14px"
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </DashboardSection>

        {/* VISITS OVER TIME */}
        <DashboardSection
          title="Website Visits Over Time"
          subtitle="Track visitor activity growth and engagement trends throughout the year."
        >
          <div className="w-full h-[460px] pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={chartData}
                margin={{
                  top: 10,
                  right: 20,
                  left: -10,
                  bottom: 10
                }}
              >
                <CartesianGrid
                  strokeDasharray="4 4"
                  stroke="#e5e7eb"
                  vertical={false}
                />

                <XAxis
                  dataKey="month"
                  tick={{ fill: "#6b7280", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  tick={{ fill: "#6b7280", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip
                  contentStyle={{
                    borderRadius: "14px",
                    border: "1px solid #e5e7eb",
                    background: "rgba(255,255,255,0.96)",
                    backdropFilter: "blur(10px)",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.08)"
                  }}
                />

                <Line
                  type="monotone"
                  dataKey="visits"
                  stroke="#3b82f6"
                  strokeWidth={4}
                  dot={{
                    r: 5,
                    strokeWidth: 2,
                    fill: "#fff"
                  }}
                  activeDot={{
                    r: 8
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </DashboardSection>

        {/* SECTION TRAFFIC */}
        <DashboardSection
          title="Most Visited Sections"
          subtitle="Analyze which sections of your website attract the most user attention."
        >
          <div className="space-y-4 py-2">
            {mostVisitedSectionsList?.slice(0, 6)?.map((item, index) => (
              <div
                key={index}
                className="
            flex items-center justify-between
            rounded-2xl border border-gray-100
            bg-gradient-to-r from-white to-gray-50
            px-5 py-4
            shadow-sm hover:shadow-md
            transition-all duration-200
          "
              >
                <div className="flex items-center gap-4">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{
                      backgroundColor: COLORS[index % COLORS.length]
                    }}
                  />

                  <div>
                    <h4 className="font-semibold text-gray-800">{item.key}</h4>

                    <p className="text-sm text-gray-500">
                      Section engagement analytics
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <h3 className="text-xl font-bold text-gray-900">
                    {item.value}
                  </h3>

                  <p className="text-xs text-gray-400">total visits</p>
                </div>
              </div>
            ))}
          </div>
        </DashboardSection>
      </div>
    </div>
  );
}

export default Overview;
