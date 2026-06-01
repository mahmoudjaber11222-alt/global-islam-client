import { useContext } from "react";
import c from "../context/UserContext";
export default function useUser() {
  const values = useContext(c.userContext);
  if (values === "undefined") {
    throw new Error("You cant use user context here");
  }
  return values;
}
