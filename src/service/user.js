import { api, ApiError } from "./api.js";

export async function login(username, password) {
  const result = await api("/auth/login", { method: "POST", body: { username, password } });
  const { shortData, token } = result.data ?? {};
  if (!result.success || !shortData?.is_admin || shortData.id == null ||
      !shortData.username || typeof token !== "string" || !token) {
    throw new ApiError(403, "Administrator access is required.");
  }
  return { id: shortData.id, username: shortData.username, token };
}

export async function updatePassword(user, password) {
  if (!user?.token || user.id == null) throw new ApiError(401, "Please sign in again.");
  const result = await api("/auth/update", {
    method: "POST", token: user.token, body: { id: user.id, username: user.username, password }
  });
  if (result.success !== true || result.data?.success !== true ||
      !result.data.shortData?.some(row => String(row.id) === String(user.id))) {
    throw new ApiError(502, "The password change could not be confirmed.");
  }
}
