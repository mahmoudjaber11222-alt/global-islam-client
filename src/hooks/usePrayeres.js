import { useContext } from "react";
import p from "../context/PrayeresContext";
export default function usePrayeres() {
  const values = useContext(p.prayeresContext);

  if (values === undefined) {
    throw new Error("cant be used here");
  }
  return values;
}
