import { useEffect, useState } from "react";

function usePolling(timeMS = 5000, requestCB) {
  const [data, setData] = useState(null);

  useEffect(() => {
    const intervalID = setInterval(async () => {
      const result = await requestCB();
      setData(result);
    }, timeMS);

    return () => clearInterval(intervalID);
  }, [timeMS]);

  return data;
}

export default usePolling;
