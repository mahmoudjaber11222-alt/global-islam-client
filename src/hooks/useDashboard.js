import { useContext } from "react";
import c from "../context/DashboardContext";
export default function useDashboard() {
  const values = useContext(c.dashboardContext);
  if (values === "undefined") {
    throw new Error("cant use dashbaord here");
  }
  return values;
}
