import { useContext } from "react";
import context from "../context/QuranContext";

export default function useQuranContext() {
  const values = useContext(context.quranContext);

  if (values === "undefined") {
    throw new Error("You cant use LanguageProvider here !!");
  }

  return values;
}
