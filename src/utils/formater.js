export function formatTime(seconds) {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return `${hrs >= 10 ? hrs : "0" + hrs}:${
    mins >= 10 ? mins : "0" + mins
  }:${secs >= 10 ? secs : "0" + secs}`;
}

export function formatArabicText(text = "") {
  return text
    .replace(/[\u064B-\u0652]/g, "") // basic tashkeel
    .replace(/[\u0670]/g, "") // dagger alif
    .replace(/ـ/g, ""); // tatweel
}
