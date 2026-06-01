import { NEWS_URL } from "./BASE_URLS.js";

export async function fetchNewsHeadlines() {
  const response = await fetch(NEWS_URL);
  if (!response.ok) {
    throw new Error("Something went wrong!");
  }

  const result = await response.json();

  return result;
}
