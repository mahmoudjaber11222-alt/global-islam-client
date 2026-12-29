import { createContext, useEffect, useMemo, useState } from "react";
import { DateTime } from "luxon";
import { getLocationInfo } from "../service/location";
import { getprayerEssentialData } from "../service/prayeres";
import useStaticText from "../hooks/useStaticText";

export const prayeresContext = createContext(null);

async function loadDay(day, location) {
  const result = await getprayerEssentialData(day, location);
  const zone = result.essentialMeta.timezone || location.timezone;
  const base = DateTime.fromFormat(day, "dd-MM-yyyy", { zone });
  if (!base.isValid || result.essentialTimings.length !== 5) throw new Error("Missing prayer times");
  const times = result.essentialTimings.map(item => {
    const [hour, minute] = item.value.split(" ")[0].split(":").map(Number);
    const unixTime = base.set({ hour, minute }).toMillis();
    if (!Number.isFinite(unixTime)) throw new Error("Invalid prayer time");
    return { ...item, unixTime };
  });
  return { day, loadedAt: Date.now(), times: times.sort((a, b) => a.unixTime - b.unixTime), meta: result.essentialMeta };
}

export function PrayeresContext({ children }) {
  const { translatedText } = useStaticText();
  const [now, setNow] = useState(Date.now);
  const [location, setLocation] = useState(null);
  const [schedule, setToday] = useState(null);
  const [following, setTomorrow] = useState(null);
  const [error, setError] = useState(false);
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    const tick = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(tick);
  }, []);

  useEffect(() => {
    let ignore = false;
    getLocationInfo().then(info => {
      if (ignore) return;
      if (!info?.city || !info.country || !info.timezone || !DateTime.now().setZone(info.timezone).isValid) {
        setError(true);
      } else setLocation(info);
    });
    return () => { ignore = true; };
  }, [revision]);

  const cityTime = DateTime.fromMillis(now, { zone: location?.timezone });
  const day = cityTime.toFormat("dd-MM-yyyy");
  useEffect(() => {
    if (!location) return;
    let ignore = false;
    loadDay(day, location).then(result => {
      if (ignore) return;
      if (result.meta.timezone && result.meta.timezone !== location.timezone) {
        setLocation({ ...location, timezone: result.meta.timezone });
      } else {
        setError(false);
        setToday(result);
      }
    }).catch(() => { if (!ignore) setError(true); });
    return () => { ignore = true; };
  }, [day, location]);

  const today = schedule?.day === day ? schedule : null;
  const afterIsha = today && now >= today.times.at(-1).unixTime;
  const nextDay = afterIsha ? cityTime.plus({ days: 1 }).toFormat("dd-MM-yyyy") : null;
  useEffect(() => {
    if (!nextDay) return;
    let ignore = false;
    loadDay(nextDay, location).then(result => {
      if (!ignore) setTomorrow(result);
    }).catch(() => { if (!ignore) setError(true); });
    return () => { ignore = true; };
  }, [nextDay, location]);

  const tomorrow = following?.day === nextDay ? following : null;
  const times = useMemo(() => {
    function localize(item) {
      const key = item.name[0].toUpperCase() + item.name.slice(1);
      return { ...item, label: translatedText?.prayers?.times?.[key] || key };
    }
    return { today: today?.times.map(localize) || [], fajr: tomorrow && localize(tomorrow.times[0]) };
  }, [today, tomorrow, translatedText]);
  const nextPrayer = times.today.find(item => item.unixTime > now) || times.fajr;
  const leftSecondsUntilNext = nextPrayer ? Math.max(0, Math.ceil((nextPrayer.unixTime - now) / 1000)) : 0;
  const index = times.today.indexOf(nextPrayer);
  const start = index > 0 ? times.today[index - 1].unixTime
    : index === 0 ? today.loadedAt : today?.times.at(-1).unixTime;
  const staticSeconds = nextPrayer ? Math.max(1, Math.ceil((nextPrayer.unixTime - start) / 1000)) : 0;

  function retry() {
    setError(false);
    setLocation(null);
    setToday(null);
    setTomorrow(null);
    setRevision(n => n + 1);
  }

  return (
    <prayeresContext.Provider value={{
      prayeresTimings: times.today, nextPrayer, leftSecondsUntilNext, staticSeconds,
      loading: !nextPrayer && !error, error, retry, essentialMeta: today?.meta
    }}>
      {children}
    </prayeresContext.Provider>
  );
}

export default { prayeresContext, PrayeresContext };
