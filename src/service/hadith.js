import { HADITH_URL } from "./BASE_URLS.js";
import { aiRequest } from "./ai.js";
import { asList } from "./api.js";

export async function fetchHadithList(query, language, signal) {
  const data = await aiRequest("/hadith/", { query, language, chapters: null }, signal);
  return asList(data.result);
}

export async function fetchHadith(hadithId, language = "en", signal) {
  const params = new URLSearchParams({ language, id: hadithId });
  const response = await fetch(HADITH_URL + "/api/v1/hadeeths/one/?" + params, { signal });
  if (!response.ok) throw new Error("Hadith unavailable.");
  const data = await response.json();
  if (!data?.title && !data?.hadeeth) throw new Error("Hadith unavailable.");
  return data;
}
