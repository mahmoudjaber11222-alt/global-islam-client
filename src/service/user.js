import { GLOBAL_ISLAM_URL } from "./BASE_URLS";

const allowedEventTypes = ["login", "update"];

export async function handleUser(username, password, eventType = "login") {
  if (!allowedEventTypes.includes(eventType)) {
    throw new Error("please enter allowed event type");
  }
  const response = await fetch(`${GLOBAL_ISLAM_URL}/auth/${eventType}`, {
    method: "POST",
    body: JSON.stringify({ username, password }),
    headers: {
      "Content-Type": "application/json"
    }
  });
  let error = "";
  if (!response.ok) {
    error = "Something went wrong!";
    // throw new Error();
    return { data: "", error: error };
  }

  const result = await response.json();

  return result;
}
