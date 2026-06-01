import { useEffect, useRef, useState } from "react";

function useCount(seconds) {
  const [remaining, setRemaining] = useState(seconds);

  const intervalRef = useRef(null);

  useEffect(() => {
    // convert seconds to acceptable Date API time format , -- millyseconds --
    const endTime = Date.now() + seconds * 1000;

    intervalRef.current = setInterval(() => {
      // compare current time with ends-in future time, get the max to avoid minus values .
      const diff = Math.max(0, Math.floor((endTime - Date.now()) / 1000));
      setRemaining(diff);

      if (diff === 0) {
        clearInterval(intervalRef.current);
      }
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [seconds]);

  return { remaining };
}
export default useCount;
