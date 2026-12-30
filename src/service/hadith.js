import { HADITH_URL } from "./BASE_URLS.js";
import { aiRequest } from "./ai.js";
import { asList } from "./api.js";

export async function fetchHadithList(query, language, signal, offset = 0) {
  const body = { query, language, chapters: null };
  // Earlier deployments only accept the original three fields.
  if (offset) body.offset = offset;
  const data = await aiRequest("/hadith/", body, signal);
  const next = data.next_offset;
  return {
    rows: asList(data.result),
    next: Number.isInteger(next) && next > offset && next < 100 ? next : null
  };
}

export async function fetchHadith(hadithId, language = "en", signal) {
  const params = new URLSearchParams({ language, id: hadithId });
  const response = await fetch(HADITH_URL + "/api/v1/hadeeths/one/?" + params, { signal });
  if (!response.ok) throw new Error("Hadith unavailable.");
  const data = await response.json();
  if (!data?.title && !data?.hadeeth) throw new Error("Hadith unavailable.");
  return data;
}
