import { createContext, useEffect, useMemo, useState } from "react";
import { DateTime } from "luxon";

import { getprayerEssentialData } from "../service/prayeres";
import useStaticText from "../hooks/useStaticText";

export const prayeresContext = createContext(null);

const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
console.log(timezone);

function convertToUnixTime(
  timeString = "08:44",
  baseDate = DateTime.now().setZone(timezone)
) {
  const [hours, minutes] = timeString.split(":").map(Number);

  return baseDate
    .set({
      hour: hours,
      minute: minutes,
      second: 0,
      millisecond: 0
    })
    .toMillis();
}

export function PrayeresContext({ children }) {
  const [prayeresData, setPrayeresData] = useState(null);
  const [loading, setLoading] = useState(false);

  const [time, setTime] = useState(DateTime.now().setZone(timezone));

  const { translatedText } = useStaticText();

  const currentMS = time.toMillis();

  const currentDay = time.day;
  const currentMonth = time.month;
  const currentYear = time.year;

  const sortedTimings = useMemo(() => {
    return [...(prayeresData?.essentialTimings || [])].sort(
      (a, b) => a.unixTime - b.unixTime
    );
  }, [prayeresData?.essentialTimings]);

  const nextPrayer = useMemo(() => {
    return sortedTimings.find((item) => item.unixTime > currentMS);
  }, [sortedTimings, currentMS]);

  const leftSecondsUntilNext = useMemo(() => {
    if (!nextPrayer) return 0;

    return Math.max(0, Math.floor((nextPrayer.unixTime - currentMS) / 1000));
  }, [nextPrayer, currentMS]);

  const staticSeconds = useMemo(() => {
    if (!nextPrayer) return 0;

    return Math.max(0, Math.floor((nextPrayer.unixTime - currentMS) / 1000));
  }, [nextPrayer]);
  // clock tick
  useEffect(() => {
    const intervalID = setInterval(() => {
      setTime(DateTime.now().setZone(timezone));

      // Testing:
      // setTime(
      //   DateTime.now()
      //     .setZone(timezone)
      //     .set({ hour: 22 })
      // );
    }, 1000);

    return () => clearInterval(intervalID);
  }, []);

  // fetch today's prayer times
  useEffect(() => {
    async function loadPrayerTimes() {
      try {
        setLoading(true);

        const result = await getprayerEssentialData(
          `${currentDay}-${currentMonth}-${currentYear}`
        );

        if (!result) return;

        const labelToCapital = (label) => {
          const updated = label[0].toUpperCase() + label.substring(1);

          return translatedText?.prayers?.times?.[updated] ?? label;
        };

        const alteredTimings = result.essentialTimings.map((item) => ({
          ...item,
          label: labelToCapital(item.name),
          unixTime: convertToUnixTime(item.value, time.startOf("day"))
        }));

        setPrayeresData({
          ...result,
          essentialTimings: alteredTimings
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadPrayerTimes();
  }, [currentDay, currentMonth, currentYear, translatedText]);

  // load tomorrow after last prayer passes
  useEffect(() => {
    if (nextPrayer || !sortedTimings.length) {
      return;
    }

    async function loadTomorrow() {
      try {
        setLoading(true);

        const tomorrow = time.plus({
          days: 1
        });

        const day = tomorrow.day;
        const month = tomorrow.month;
        const year = tomorrow.year;

        const result = await getprayerEssentialData(`${day}-${month}-${year}`);

        if (!result) return;

        const labelToCapital = (label) => {
          const updated = label[0].toUpperCase() + label.substring(1);

          return translatedText?.prayers?.times?.[updated] ?? label;
        };

        const alteredTimings = result.essentialTimings.map((item) => ({
          ...item,
          label: labelToCapital(item.name),
          unixTime: convertToUnixTime(item.value, tomorrow.startOf("day"))
        }));

        setPrayeresData({
          ...result,
          essentialTimings: alteredTimings
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadTomorrow();
  }, [nextPrayer, sortedTimings, translatedText, time]);

  return (
    <prayeresContext.Provider
      value={{
        prayeresTimings: prayeresData?.essentialTimings ?? [],
        nextPrayer,
        leftSecondsUntilNext,
        staticSeconds,
        loading,
        essentialMeta: prayeresData?.essentialMeta
      }}
    >
      {children}
    </prayeresContext.Provider>
  );
}

export default {
  prayeresContext,
  PrayeresContext
};
