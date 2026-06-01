import { LOCATION_URL, PRAYER_TIMES_URL } from "./BASE_URLS";
import { DateTime } from "luxon";

const offsets = {
  "asia/amman": {
    maghrib: 5,
  },
};

function addOffset(time = "00:00", offset = 0) {
  if (!offset) return time;

  const [h, m] = time.split(":").map(Number);

  const date = new Date();
  date.setHours(h, m + offset, 0, 0);

  return `${String(date.getHours()).padStart(2, "0")}:${String(
    date.getMinutes(),
  ).padStart(2, "0")}`;
}

export async function getLocationInfo() {
  try {
    const response = await fetch(LOCATION_URL);

    if (!response.ok) {
      throw new Error("Error occurred in Location API");
    }

    const result = await response.json();

    console.log("Location Info:", result);

    return result;
  } catch (err) {
    console.error(err);
    return null;
  }
}

export async function getTime() {
  try {
    const locationInfo = await getLocationInfo();

    if (!locationInfo?.timezone) {
      throw new Error("Timezone not found");
    }

    const now = DateTime.now().setZone(locationInfo.timezone);

    return now.toMillis();
  } catch (err) {
    console.error(err);

    // fallback
    return Date.now();
  }
}

export async function getPrayerTimesInfo(city, countryName, timeDDMYYY) {
  try {
    const urlQueries = new URLSearchParams({
      city,
      country: countryName,
      method: "1",
      school: "0",
    });

    const fullURL = `${PRAYER_TIMES_URL}/${timeDDMYYY}?${urlQueries}`;

    const response = await fetch(fullURL);

    if (!response.ok) {
      throw new Error("Error occurred in Prayer Times API");
    }

    const result = await response.json();

    const timezone = result?.data?.meta?.timezone?.toLowerCase() || "";

    const timings = Object.entries(result.data.timings).map(([name, value]) => {
      const prayerName = name.toLowerCase();

      const prayerOffset = offsets[timezone]?.[prayerName] || 0;

      return {
        name: prayerName,
        value: addOffset(value, prayerOffset),
        originalValue: value,
      };
    });

    return {
      ...result.data,
      timings,
    };
  } catch (err) {
    console.error(err);
    return null;
  }
}
