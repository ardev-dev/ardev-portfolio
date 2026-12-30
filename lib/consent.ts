/**
 * ─── الموافقة على القياس (متصفح فقط) ────────────────────────────────────────
 * مصدر واحد للاختيار: تقرؤه اللافتة والمتتبّع وصفحة الخصوصية.
 */
export type ConsentState = "granted" | "denied" | null;

// ⚠️ v2: النص السابق قال «ولا مشاركة» والبيانات تذهب إلى Google Analytics، فموافقةٌ
// بُنيت عليه لا تكفي ويُعاد السؤال. ومن رفض سابقاً يبقى رفضه ولا يُسأل ثانيةً.
// ارفع الرقم كلّما تغيّر ما يُجمع أو من يستلمه.
const KEY = "ardev_consent_v2";
const OLD_KEY = "ardev_consent";

export const GA_ID = "G-9C4GMC6V12";

let revoked = false;

/** يقرأ الاختيار المحفوظ — null يعني أن الزائر لم يُسأل بعد. */
export function readConsent(): ConsentState {
  if (revoked) return "denied";
  try {
    const v = localStorage.getItem(KEY);
    if (v === "granted" || v === "denied") return v;
    return localStorage.getItem(OLD_KEY) === "denied" ? "denied" : null;
  } catch {
    return null; // التخزين محجوب (تصفّح خاص) → نسأل ولا نفترض الموافقة
  }
}

export function saveConsent(state: Exclude<ConsentState, null>): void {
  try {
    localStorage.setItem(KEY, state);
  } catch {}
}

/** مفتاح الإيقاف الرسمي من Google: يمنع كل إرسال من الصفحة المفتوحة. */
export function disableGa(): void {
  (window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = true;
}

/** يُنادى حين يُسحب الاختيار من تبويب آخر، فيتوقّف القياس هنا أيضاً. */
export function onRevokedElsewhere(cb: () => void): () => void {
  const h = (e: StorageEvent) => {
    if (e.key === KEY && e.newValue === "denied") cb();
  };
  addEventListener("storage", h);
  return () => removeEventListener("storage", h);
}

/** يسحب الموافقة: يوقف الإرسال فوراً، ويمسح كوكيز القياس كلّها. */
export async function withdrawConsent(): Promise<void> {
  revoked = true;
  saveConsent("denied");
  disableGa();

  // كوكيز GA على النطاق الأعلى، فالمسح بلا domain لا يصيبها.
  const root = location.hostname.split(".").slice(-2).join(".");
  for (const c of document.cookie.split("; ")) {
    const name = c.split("=")[0]!;
    if (!/^_ga(_|$)|^ardev_ch$/.test(name)) continue;
    document.cookie = `${name}=; path=/; max-age=0`;
    document.cookie = `${name}=; path=/; max-age=0; domain=.${root}`;
  }
  try {
    sessionStorage.removeItem("ardev_sid");
  } catch {}
  // كوكي الزائر httpOnly: لا يمسحها إلا الخادم.
  await fetch("/api/track", { method: "DELETE" }).catch(() => {});
}
