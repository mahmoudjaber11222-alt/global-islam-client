import { useEffect, useState } from "react";
function useLocalStorage(item, value) {
  const [state, setState] = useState();

  function setItemValue(v) {
    setState(localStorage.setItem(item, v));
  }

  useEffect(() => {
    setState(value);
  }, [value]);
  return [state, setItemValue];
}

export default useLocalStorage;
