import { createContext, useEffect, useState } from "react";
import { getAnalatycsData } from "../service/events";
import usePolling from "../hooks/usePolling";
import {
  getDataOverMonths,
  getKPIData,
  getMostVisitedCountries,
  getMostVisitedSections
} from "../utils/dashboard";

// get data based on less than specfied days -- number --

const dashboardContext = createContext(null);
export function DashboardContext({ children }) {
  const [data, setData] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [time, setTime] = useState();
  const [KPIData, setKPIData] = useState({
    last1: 0,
    last7: 0,
    last30: 0,
    allTime: 0,
    mostVisited: ""
  });
  const mostVisitedCountries = getMostVisitedCountries(data);
  const visitsOverTime = getDataOverMonths(data);
  const mostVisitedSectionsList = getMostVisitedSections(data);

  const result = usePolling(500 * 1000, getAnalatycsData);

  useEffect(() => {
    function SEsetData() {
      setTime(Date.now());
    }
    SEsetData();
  }, []);
  useEffect(() => {
    async function SEfetchAnalatics() {
      setLoading(true);
      try {
        const result = await getAnalatycsData();
        setData(result?.data);
      } catch (err) {
        console.log(err);

        setError("Something went wrong !");
      } finally {
        setLoading(false);
      }
    }
    SEfetchAnalatics();
  }, []);
  useEffect(() => {
    function SEsetData() {
      setData(result?.data);
    }
    if (result?.length) {
      SEsetData();
    }
  }, [result]);
  useEffect(() => {
    function SEsetData() {
      const d = getKPIData(data, time);
      setKPIData(d);
    }
    SEsetData();
  }, [data, time]);

  return (
    <dashboardContext.Provider
      value={{
        KPIData,
        mostVisitedSectionsList,
        mostVisitedCountries,
        visitsOverTime,
        loading,
        error
      }}
    >
      {children}
    </dashboardContext.Provider>
  );
}
export default { dashboardContext, DashboardContext };
