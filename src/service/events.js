export async function getAnalatycsData() {
  const response = await fetch(
    "https://global-islam5-islam-g-5.hf.space/track-event/"
  );

  const result = await response.json();

  if (result?.detail) {
    throw new Error(result.detail);
  }
  return result;
}
export async function fireEvent(
  type,
  session_id = "",
  ip_address = "",
  metadata = {}
) {
  await fetch("https://global-islam5-islam-g-5.hf.space/track-event/track", {
    method: "POST",
    body: JSON.stringify({
      event_type: type,
      session_id,
      ip_address,
      metadata
    }),
    headers: {
      "Content-Type": "application/json"
    }
  });
}
