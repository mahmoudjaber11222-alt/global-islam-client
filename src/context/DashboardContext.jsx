import { createContext, useEffect, useState } from "react";
import { getAnalytics } from "../service/events";
import useUser from "../hooks/useUser";
import {
  getDataOverMonths,
  getKPIData,
  getMostVisitedCountries,
  getMostVisitedSections
} from "../utils/dashboard";

const dashboardContext = createContext(null);
export function DashboardContext({ children }) {
  const { user, handleLogout } = useUser();
  const [data, setData] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [time, setTime] = useState(Date.now);
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    if (!user?.token) return;
    const controller = new AbortController();
    let timer;
    async function refresh() {
      try {
        const rows = await getAnalytics(user.token, controller.signal);
        if (controller.signal.aborted) return;
        setTime(Date.now());
        setData(rows);
        setError("");
      } catch (err) {
        if (controller.signal.aborted) return;
        if (err.status === 401) return handleLogout();
        setError(err.message);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
          timer = setTimeout(refresh, 500000);
        }
      }
    }
    refresh();
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [user, handleLogout, revision]);

  return (
    <dashboardContext.Provider value={{
      KPIData: getKPIData(data, time),
      mostVisitedSectionsList: getMostVisitedSections(data),
      mostVisitedCountries: getMostVisitedCountries(data),
      visitsOverTime: getDataOverMonths(data),
      loading, error, retry: () => setRevision(value => value + 1)
    }}>
      {children}
    </dashboardContext.Provider>
  );
}
export default { dashboardContext, DashboardContext };
