import { api, ApiError } from "./api.js";

const policyVersion = "global-islam-18-plus-v3";
let grant;
let expiryTimer;
const listeners = new Set();

export function subscribeAccess(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function hasAccess() {
  return Boolean(grant && grant.expiresAt > Date.now());
}

export function clearAccess() {
  clearTimeout(expiryTimer);
  grant = undefined;
  listeners.forEach(listener => listener());
}

// Called only from the explicit adult declaration button. Never persist this grant.
export async function declareAdult(signal) {
  const result = await api("/eligibility/adult", {
    method: "POST", body: { declaredAdult: true, policyVersion }, signal
  });
  if (signal?.aborted) return;
  const remaining = Math.min(result.expiresAt - Date.now(), 900000);
  if (result.assurance !== "self_declared_adult" || typeof result.token !== "string" ||
      !/^[A-Za-z0-9_-]{43,128}$/.test(result.token) || !Number.isFinite(result.expiresAt) ||
      remaining <= 0) {
    throw new ApiError(502, "Adult access could not be confirmed.");
  }
  clearTimeout(expiryTimer);
  grant = { token: result.token, expiresAt: Date.now() + remaining };
  expiryTimer = setTimeout(clearAccess, remaining);
  listeners.forEach(listener => listener());
}

export async function aiRequest(path, body, signal) {
  if (path !== "/fatwa/" && path !== "/hadith/") throw new Error("Invalid AI route.");
  if (!hasAccess()) {
    clearAccess();
    throw new ApiError(401, "Please confirm eligibility.");
  }
  const current = grant;
  try {
    const result = await api(path, {
      method: "POST", body, token: current.token, signal, timeout: 125000
    });
    if (current !== grant || !hasAccess() || !result.data) throw new ApiError(502, "Response unavailable.");
    return result.data;
  } catch (error) {
    if (current === grant && [401, 403].includes(error.status)) clearAccess();
    throw error;
  }
}

export function aiMessage(error, language) {
  if (error.status === 422) {
    return language === "ar"
      ? "لم يجتز الطلب أو الرد فحص السلامة. جرّب سؤالًا أكثر تحديدًا."
      : "The request or response did not pass the safety check. Try a more specific question.";
  }
  if (language !== "ar") return error.message;
  if (error.code === "AI_WARMING_UP") return "الخدمة قيد التشغيل. حاول مجددًا بعد دقيقة.";
  if (error.code === "AI_DAILY_LIMIT") return "نفدت حصة اليوم. حاول بعد منتصف الليل بتوقيت UTC.";
  if (error.status === 429) return "تم بلوغ حد الطلبات. حاول لاحقًا.";
  if (error.status === 408) return "انتهت مهلة الطلب. حاول مجددًا.";
  if (error.status === 400) return "تحقق من نص الطلب وحاول مجددًا.";
  return "تعذر الوصول إلى الخدمة حاليًا. حاول مجددًا لاحقًا.";
}
