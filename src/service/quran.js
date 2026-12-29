import {
  READ_QURAN_SUPPORTED_LANGUAGES_URL,
  READ_QURAN_SURAH_BY_EDITION_URL,

  SEARCH_QURAN_URL,
} from "./BASE_URLS.js";

export async function fetchQuranList(query, language = "en") {
  const response = await fetch(
    `${SEARCH_QURAN_URL}/v1/search/${query}/all/${language}`,
  );
  if (!response.ok) {
    throw new Error("Something went wrong!");
  }

  const result = await response.json();

  return result;
}
async function readQuran(url, signal) {
  const timeout = AbortSignal.timeout(15000);
  const response = await fetch(url, {
    signal: signal ? AbortSignal.any([signal, timeout]) : timeout
  });
  if (!response.ok) throw new Error("Quran service unavailable");
  const result = await response.json();
  if (!result?.data) throw new Error("Missing Quran data");
  return result;
}

export async function fetchSurahList(signal) {
  const { data } = await readQuran(READ_QURAN_SURAH_BY_EDITION_URL, signal);
  if (!Array.isArray(data) || !data.length) throw new Error("Missing surahs");
  return { data: { surahs: data } };
}

export async function fetchSurahByNumber(number, edition, signal) {
  if (!/^\d{1,3}$/.test(number) || number < 1 || number > 114) throw new Error("Invalid surah");
  const suffix = edition ? "/" + encodeURIComponent(edition) : "";
  const result = await readQuran(READ_QURAN_SURAH_BY_EDITION_URL + "/" + number + suffix, signal);
  if (!result.data.ayahs?.length || result.data.number !== Number(number)) throw new Error("Invalid surah data");
  return result;
}

export function fetchSupportedLanguages(language, signal) {
  const suffix = language ? "/" + encodeURIComponent(language) : "";
  return readQuran(READ_QURAN_SUPPORTED_LANGUAGES_URL + suffix, signal);
}
