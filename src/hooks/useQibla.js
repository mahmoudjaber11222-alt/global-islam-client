import { useContext } from "react";
import c from "../context/QiblaContext";
export default function useQibla() {
  const values = useContext(c.qiblaContext);
  if (values === "undefined") {
    throw new Error("qibla context cant be used here ");
  }
  return values;
}
