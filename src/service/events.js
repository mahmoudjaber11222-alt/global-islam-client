import { api, asList } from "./api.js";

export async function getAnalytics(token, signal) {
  if (!token) throw new Error("Please sign in again.");
  const result = await api("/track-event/", { token, signal });
  return asList(result.data);
}
