import {
  READ_QURAN_SUPPORTED_LANGUAGES_URL,
  READ_QURAN_SURAH_BY_EDITION_URL,
  READ_QURAN_URL,
  SEARCH_QURAN_URL
} from "./BASE_URLS.js";

export async function fetchQuranList(query, language = "en") {
  const response = await fetch(
    `${SEARCH_QURAN_URL}/v1/search/${query}/all/${language}`
  );
  if (!response.ok) {
    throw new Error("Something went wrong!");
  }

  const result = await response.json();

  return result;
}
export async function fetchSurahList() {
  const response = await fetch(`${READ_QURAN_URL}`);
  if (!response.ok) {
    throw new Error("Something went wrong!");
  }

  const result = await response.json();

  return result;
}
export async function fetchSurahByNumber(number, edition) {
  const response = await fetch(
    `${READ_QURAN_SURAH_BY_EDITION_URL}/${number}${edition ? `/${edition}` : ""}`
  );
  
  if (!response.ok) {
    throw new Error("Something went wrong!");
  }
  
  const result = await response.json();
  console.log(result)

  return result;
}
// if language included , it will returuns supported editions for that language .

export async function fetchSupportedLanguages(language) {
  const response = await fetch(
    `${READ_QURAN_SUPPORTED_LANGUAGES_URL}${language ? `/${language}` : ""}`
  );
  if (!response.ok) {
    throw new Error("Something went wrong!");
  }

  const result = await response.json();

  return result;
}
