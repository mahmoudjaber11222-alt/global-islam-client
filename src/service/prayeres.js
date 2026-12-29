import { getLocationInfo, getPrayerTimesInfo } from "../service/location";

const NEEDED_TIMINGS = ["fajr", "dhuhr", "asr", "maghrib", "isha"];

export async function getprayerEssentialData(timeDDMYYY, location) {
  try {
    // Get user location
    location ??= await getLocationInfo();

    if (!location) {
      throw new Error("Failed to get location info");
    }

    const { city, country } = location;

    // Get prayer data
    const prayerData = await getPrayerTimesInfo(city, country, timeDDMYYY);

    if (!prayerData) {
      throw new Error("Failed to get prayer times");
    }

    const { timings, meta, date } = prayerData;

    // Keep only prayers we need
    const essentialTimings = timings.filter((timing) =>
      NEEDED_TIMINGS.includes(timing.name),
    );

    return {
      essentialTimings,
      essentialMeta: {
        methodName: meta?.method?.name ?? "",
        timezone: meta?.timezone ?? "",
      },
      date,
    };
  } catch (err) {
    console.error(err);

    return {
      essentialTimings: [],
      essentialMeta: {
        methodName: "",
        timezone: "",
      },
      date: null,
    };
  }
}
