import { useContext } from "react";
import c from "../context/DashboardContext";
export default function useDashboard() {
  const values = useContext(c.dashboardContext);
  if (values == null) {
    throw new Error("cant use dashbaord here");
  }
  return values;
}
