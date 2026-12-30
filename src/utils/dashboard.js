function readMetadata(value) {
  if (typeof value !== "string") return value;
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

const MONTHS = {
  0: "January",
  1: "February",
  2: "March",
  3: "April",
  4: "May",
  5: "June",
  6: "July",
  7: "August",
  8: "September",
  9: "October",
  10: "November",
  11: "December"
};
export function filterDataByDays(days, formattedData) {
  const dataLastNDays = formattedData?.filter(
    (item) => Number(item.daysFromNow) <= days
  );
  return dataLastNDays;
}
export function getKPIData(data, time) {
  const formattedData = data?.map((item) => {
    return putNumberOfPassedDaysFromNow(item, time);
  });

  const allTimes = formattedData?.length;
  const KPIData = {
    allTimes,
    last1: filterDataByDays(1, formattedData),
    last30: filterDataByDays(30, formattedData),
    last7: filterDataByDays(7, formattedData)
  };

  return KPIData;
}
export function getMostVisitedSections(data = []) {
  // map which holds key: section name , value: accurences

  if (!Array.isArray(data)) {
    return;
  }
  const sectionAcurancesMap = new Map();

  data?.forEach((item) => {
    const meta = readMetadata(item.metadata);

    const sectionName = meta?.name;
    if (typeof sectionName !== "string" || !sectionName) return;
    if (sectionAcurancesMap.has(sectionName)) {
      const oldValue = sectionAcurancesMap.get(sectionName);
      const newValue = oldValue + 1;
      sectionAcurancesMap.set(sectionName, newValue);
    } else {
      sectionAcurancesMap.set(sectionName, 1);
    }
  });
  const sortedList = [...sectionAcurancesMap.entries()].sort(
    (a, b) => b[1] - a[1]
  );
  const formated = [];

  sortedList.forEach(([key, value]) => {
    if (key) formated.push({ key, value });
  });

  return formated;
}

export function convertToUnix(createdAtAttrybute) {
  const unix = new Date(createdAtAttrybute).getTime();

  return unix;
}
export function putNumberOfPassedDaysFromNow(item, nowTime) {
  // const now = Date.now();

  const diff = nowTime - convertToUnix(item.created_at);

  const daysFromNow = Math.ceil(Math.abs(diff) / (1000 * 60 * 60 * 24));

  return { ...item, daysFromNow };
}

export function putMonthIndex(item) {
  // const now = Date.now();

  const unix = convertToUnix(item.created_at);
  const monthIndex = new Date(unix).getMonth();

  return { ...item, monthIndex };
}

export function getDataOverMonths(data) {
  const formated = data?.map((item) => {
    const updatedItem = putMonthIndex(item);
    return updatedItem;
  });
  if (!Array.isArray(data)) {
    return;
  }
  const visitsOverMonthsMap = new Map();

  formated?.forEach((item) => {
    const index = item.monthIndex;
    if (!index && index !== 0) return;
    if (visitsOverMonthsMap.has(index)) {
      const oldValue = visitsOverMonthsMap.get(index);
      const newValue = oldValue + 1;
      visitsOverMonthsMap.set(index, newValue);
    } else {
      visitsOverMonthsMap.set(index, 1);
    }
  });

  // format items as key, value object

  const formatedList = [...visitsOverMonthsMap.entries()].map(
    ([key, value]) => {
      return { key: MONTHS[key], value };
    }
  );

  return formatedList;
}
export function getMostVisitedCountries(data = []) {
  if (!Array.isArray(data)) {
    return;
  }
  const countryAcurancesMap = new Map();

  data?.forEach((item) => {
    const meta = readMetadata(item.metadata);
    
    const countryName = meta?.countryName;
    if (typeof countryName !== "string" || !countryName) return;
    if (countryAcurancesMap.has(countryName)) {
      const oldValue = countryAcurancesMap.get(countryName);
      const newValue = oldValue + 1;
      countryAcurancesMap.set(countryName, newValue);
    } else {
      countryAcurancesMap.set(countryName, 1);
    }
  });
  const sortedList = [...countryAcurancesMap.entries()].sort(
    (a, b) => b[1] - a[1]
  );

  // format items as key, value object

  const formatedSortedList = sortedList.map(([key, value]) => {
    return { key, value };
  });
  return formatedSortedList;
}
