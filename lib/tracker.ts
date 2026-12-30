/**
 * ─── متتبّع الجلسة (متصفح فقط) ──────────────────────────────────────────────
 * يقيس مدّة الجلسة من الفتح حتى الإغلاق، يفصل الزمن النشط عن الخامل، يرصد
 * الأقسام المقروءة والنقرات المهمّة، ويرسل نبضات مضغوطة إلى /api/track.
 *
 * قرارات مقصودة:
 *  · الإرسال عبر sendBeacon عند الإغلاق — fetch يُلغى عند تفريغ الصفحة.
 *  · العدّ يتوقّف عند إخفاء التبويب، فـ"مدّة الجلسة" تعني انتباهاً حقيقيّاً.
 *  · معرّف الجلسة في sessionStorage (تبويب واحد)، وهويّة الزائر في كوكي خادمي.
 */

import { readConsent } from "@/lib/consent";

const ENDPOINT = "/api/track";
// نبضة كل دقيقة بدل كل 15 ثانية: أربع مرّات أقلّ كتابةً في Firestore،
// والدقّة المفقودة (≤60 ثانية في الجلسات المقطوعة فجأةً) لا تُغيّر أي قرار.
const HEARTBEAT_MS = 60_000;
const IDLE_AFTER_MS = 60_000; // بلا تفاعل → يُحتسب خاملاً
// سقف صلب يمنع أي جلسة شاذّة من التهام حصّة الكتابة اليوميّة.
// ⚠️ يسري على النبضات وحدها. كان يشمل رسالة الإغلاق، والتقييم والتنبيه يُحسبان
// عندها: فكانت أطول الجلسات (أكثر الزوّار اهتماماً) هي وحدها التي لا تُقيَّم.
const MAX_BEATS_PER_SESSION = 12;
const MAX_EVENTS_PER_SESSION = 40;

type Payload = Record<string, unknown>;

function sessionId(): string {
  const KEY = "ardev_sid";
  try {
    const found = sessionStorage.getItem(KEY);
    if (found) return found;
    const id = (crypto.randomUUID?.() ?? `${Date.now()}${Math.random()}`).replace(/[^A-Za-z0-9_-]/g, "");
    sessionStorage.setItem(KEY, id);
    return id;
  } catch {
    return (crypto.randomUUID?.() ?? `${Date.now()}${Math.random()}`).replace(/[^A-Za-z0-9_-]/g, "");
  }
}

function send(payload: Payload, beacon = false): void {
  // سُحبت الموافقة (هنا أو في تبويب آخر) → لا يخرج شيء، ولا حتى رسالة الإغلاق.
  if (readConsent() === "denied") return;
  const body = JSON.stringify(payload);
  // sendBeacon يبقى في الطابور بعد إغلاق الصفحة؛ fetch لا يضمن ذلك.
  if (beacon && navigator.sendBeacon?.(ENDPOINT, new Blob([body], { type: "application/json" }))) return;
  void fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
    credentials: "same-origin",
  }).catch(() => {});
}

function environment() {
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { effectiveType?: string; downlink?: number; rtt?: number; saveData?: boolean };
  };
  const c = nav.connection;
  const q = new URLSearchParams(location.search);
  const nt = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;

  let referrerHost: string | undefined;
  try {
    if (document.referrer) referrerHost = new URL(document.referrer).hostname;
  } catch {}
  // إحالة من نفس الموقع ليست مصدر زيارة.
  if (referrerHost === location.hostname) referrerHost = undefined;

  return {
    screen: `${screen.width}x${screen.height}`,
    viewport: `${innerWidth}x${innerHeight}`,
    dpr: devicePixelRatio,
    colorDepth: screen.colorDepth,
    cpuCores: nav.hardwareConcurrency,
    deviceMemoryGb: nav.deviceMemory,
    connection: c?.effectiveType,
    downlinkMbps: c?.downlink,
    rttMs: c?.rtt,
    saveData: c?.saveData,
    touch: matchMedia("(pointer: coarse)").matches || navigator.maxTouchPoints > 0,
    prefersDark: matchMedia("(prefers-color-scheme: dark)").matches,
    reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,
    browserLanguages: navigator.languages?.join(",") ?? navigator.language,
    browserTimezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    path: location.pathname + location.search,
    referrer: document.referrer || undefined,
    referrerHost: referrerHost ?? "direct",
    // القناة من المسار القصير تسبق `utm_source`: هي ما ننشره فعلاً.
    channel: channelFromCookie(),
    utmSource: q.get("utm_source") ?? undefined,
    utmMedium: q.get("utm_medium") ?? undefined,
    utmCampaign: q.get("utm_campaign") ?? undefined,
    utmTerm: q.get("utm_term") ?? undefined,
    utmContent: q.get("utm_content") ?? undefined,
    ttfbMs: nt ? Math.round(nt.responseStart) : undefined,
    domReadyMs: nt ? Math.round(nt.domContentLoadedEventEnd) : undefined,
    loadMs: nt ? Math.round(nt.loadEventEnd || nt.duration) : undefined,
  };
}

export type Tracker = { event: (name: string, label?: string, value?: number) => void };

/**
 * يبدأ التتبّع ويُرجع دالة إيقاف + مُرسِل أحداث.
 * onEvent يُمرَّر إليه كل حدث مسمّى ليُعكَس أيضاً على Firebase Analytics.
 */
/**
 * علامة «هذا أنا» — تُخزَّن محلياً ولا تنتهي.
 *
 * ⚠️ **بلا استثنائك كانت بياناتك أنت ثلث القياس.** أكثر «زائر» تكراراً في
 * ثمانية وعشرين يوماً كان ثماني جلسات وخمس عشرة دقيقة من الرياض — وهو صاحب
 * الموقع يتفقّده. وكل نسبةٍ تُقرأ فوق ذلك مشوّهة: المصدر، والانتباه، ونسبة
 * العائدين (٢٧ من ٣٣).
 *
 * تُفعَّل بفتح `?me=1` مرّة واحدة على كل جهازٍ تستعمله، وتُلغى بـ`?me=0`.
 */
const OWNER_COOKIE = "ardev_owner";
const CH_COOKIE = "ardev_ch";

const cookie = (name: string): string | undefined => {
  try {
    return document.cookie
      .split("; ")
      .find((c) => c.startsWith(`${name}=`))
      ?.split("=")[1];
  } catch {
    return undefined;
  }
};

/**
 * هل هذا جهاز صاحب الموقع؟
 *
 * ⚠️ **بلا استثنائه كانت بياناته ثلث القياس.** أكثر «زائر» تكراراً في ثمانية
 * وعشرين يوماً كان ثماني جلسات وخمس عشرة دقيقة من الرياض — وهو المالك يتفقّد
 * موقعه. وكل نسبةٍ تُقرأ فوق ذلك مشوّهة: المصدر والانتباه ونسبة العائدين.
 *
 * ⚠️ **وكعكة لا `localStorage`** — تُضبط بزيارة `ardev.dev/me` مرّةً على كل
 * جهاز (بلا معاملات استعلام، انظر `middleware.ts`)، ويقرؤها **الخادم** أيضاً
 * فيمتنع عن الكتابة من أصلها.
 */
export function isOwnerDevice(): boolean {
  return cookie(OWNER_COOKIE) === "1";
}

/** القناة التي جاء منها الزائر — من مسارٍ قصير مثل `/in`، لا من `?utm_source`. */
export function channelFromCookie(): string | undefined {
  return cookie(CH_COOKIE);
}

export function startTracking(onEvent?: (name: string, params: Record<string, unknown>) => void): {
  stop: () => void;
  tracker: Tracker;
} {
  // ⚠️ الخروج هنا **قبل** أيّ كتابة: تسجيل الجلسة ثم تجاهلها لاحقاً في اللوحة
  // يُبقي التشويه في القاعدة نفسها ويُضاعف حجمها بلا فائدة.
  if (isOwnerDevice()) {
    return { stop: () => {}, tracker: { event: () => {} } };
  }

  const sid = sessionId();
  const started = Date.now();

  let activeMs = 0;
  let lastTick = Date.now();
  let lastInteraction = Date.now();
  let visible = document.visibilityState === "visible";
  let finished = false;

  const counts = { clicks: 0, outboundClicks: 0, copies: 0, langSwitches: 0, blurCount: 0 };
  // نبضة بلا جديد = كتابة مهدورة؛ نرسل فقط عند تغيّر فعلي.
  let dirty = false;
  // الأحداث تُجمَّع وتُرسَل ملحقةً بالنبضة التالية بدل كتابة وثيقة لكل حدث.
  // يجب أن يسبق تعريفُه أوّلَ استدعاء لـ metrics() — وإلّا قرأناه في منطقة الموت الزمني.
  const queue: Payload[] = [];
  let maxScrollPct = 0;
  const sectionTimeMs: Record<string, number> = {};
  // Core Web Vitals من هذا الزائر تحديداً — قياس ميداني لا مخبري.
  const vitals: { lcpMs?: number; inpMs?: number; cls: number } = { cls: 0 };
  const sectionsSeen = new Set<string>();
  let currentSection: string | null = null;
  let sectionSince = Date.now();

  /** يراكم الزمن النشط: مرئي + تفاعل خلال آخر دقيقة. */
  const accrue = () => {
    const now = Date.now();
    const engaged = visible && now - lastInteraction < IDLE_AFTER_MS;
    if (engaged) activeMs += now - lastTick;
    lastTick = now;
    if (currentSection && engaged) {
      sectionTimeMs[currentSection] = (sectionTimeMs[currentSection] ?? 0) + (now - sectionSince);
    }
    sectionSince = now;
  };

  const metrics = () => {
    accrue();
    const events = queue.splice(0, queue.length);
    dirty = false;
    return {
      events,
      sessionId: sid,
      durationMs: Date.now() - started,
      activeMs,
      idleMs: Math.max(0, Date.now() - started - activeMs),
      pageViews: 1,
      maxScrollPct,
      ...counts,
      sectionsSeen: [...sectionsSeen],
      sectionTimeMs,
      lcpMs: vitals.lcpMs,
      inpMs: vitals.inpMs,
      cls: Math.round(vitals.cls * 1000) / 1000,
      // أين توقّف عن القراءة — القسم الأخير الذي كان أمامه.
      exitSection: currentSection ?? [...sectionsSeen].at(-1),
      siteLang: document.documentElement.lang || "en",
    };
  };

  /** PerformanceObserver غير مدعوم في كل مكان، وأي عطب فيه لا يجوز أن يوقف القياس. */
  const observe = (type: string, cb: (e: PerformanceEntry) => void) => {
    try {
      const po = new PerformanceObserver((list) => list.getEntries().forEach(cb));
      po.observe({ type, buffered: true } as PerformanceObserverInit);
      return po;
    } catch {
      return null;
    }
  };

  const observers = [
    // آخر قيمة LCP هي الصحيحة — المتصفح يُحدّثها حتى أول تفاعل.
    observe("largest-contentful-paint", (e) => {
      vitals.lcpMs = Math.round(e.startTime);
      dirty = true;
    }),
    // INP تقريبيّة: أطول تأخّر تفاعل رصدناه.
    observe("event", (e) => {
      const d = (e as PerformanceEventTiming).duration;
      if (d > (vitals.inpMs ?? 0)) {
        vitals.inpMs = Math.round(d);
        dirty = true;
      }
    }),
    // CLS تراكميّة، ونتجاهل الإزاحات التي سبّبها المستخدم بنفسه.
    observe("layout-shift", (e) => {
      const ls = e as PerformanceEntry & { value: number; hadRecentInput: boolean };
      if (!ls.hadRecentInput) vitals.cls += ls.value;
    }),
  ];

  // ── البداية ──
  send({ action: "start", ...metrics(), ...environment() });

  const tracker: Tracker = {
    event: (name, label, value) => {
      if (queue.length < MAX_EVENTS_PER_SESSION) {
        queue.push({ name, label, value, atMs: Date.now() - started });
        dirty = true;
      }
      if (readConsent() !== "denied") onEvent?.(name, { label, value, session_id: sid, at_ms: Date.now() - started });
    },
  };

  // ── النبضات ──
  let beats = 0;
  const sendBeat = () => {
    // ⚠️ الفحص **قبل** metrics(): هي تُفرغ طابور الأحداث، فلو استُدعيت ثم أُسقط
    // الإرسال لضاعت الأحداث (كفتح السيرة). هكذا تبقى حتى رسالة الإغلاق.
    if (!dirty || beats >= MAX_BEATS_PER_SESSION) return;
    beats++;
    send({ action: "beat", ...metrics() });
  };
  const beat = setInterval(() => {
    if (visible) sendBeat(); // تبويب مخفيّ أو بلا جديد → لا كتابة
  }, HEARTBEAT_MS);

  // ── الإشارات ──
  const onInteract = () => {
    lastInteraction = Date.now();
    dirty = true;
    // قلب الشريحة يحدث بالعجلة والمفاتيح، فنلتقط التقدّم مع أي تفاعل.
    const pct = readProgress();
    if (pct > maxScrollPct) maxScrollPct = Math.min(pct, 100);
  };

  /** في سطح الشرائح يُنشر التقدّم على <html> بدل قياس ارتفاع التمرير. */
  const readProgress = (): number => {
    const d = document.documentElement.dataset;
    if (d.deck) return Number(d.deckProgress ?? 0);
    const h = document.documentElement.scrollHeight - innerHeight;
    return h > 0 ? Math.round(((scrollY + innerHeight) / document.documentElement.scrollHeight) * 100) : 100;
  };

  const onScroll = () => {
    onInteract();
    const pct = readProgress();
    if (pct > maxScrollPct) maxScrollPct = Math.min(pct, 100);
  };

  const onClick = (e: MouseEvent) => {
    onInteract();
    counts.clicks++;
    const a = (e.target as Element | null)?.closest?.("a");
    if (!a) return;
    const href = a.getAttribute("href") ?? "";

    if (href.startsWith("mailto:")) tracker.event("contact_email", href.slice(7, 80));
    else if (href.startsWith("tel:")) tracker.event("contact_phone", href.slice(4, 40));
    // ⚠️ **فتح السيرة الذاتية كان لا يُسجَّل إطلاقاً.** الرابط نسبيّ
    // (`/Abdulrahman-Morshed-CV.pdf`) فلا يطابق `mailto:` ولا `https?:`
    // الخارجيّ ولا `#` — فكان يسقط من كل الفروع بصمت. وهو **أقوى إشارة نيّة**
    // في موقع سيرة ذاتية: من يفتح الملفّ يفكّر في التوظيف لا في التصفّح.
    else if (/\.(pdf|docx?)($|\?)/i.test(href)) tracker.event("cv_open", href.split("/").pop()?.slice(0, 60));
    else if (/^https?:/i.test(href) && !href.includes(location.hostname)) {
      counts.outboundClicks++;
      let host = href;
      try {
        host = new URL(href).hostname;
      } catch {}
      // ⚠️ الوجهات التي تعني «يريد التواصل» تُسمّى بذاتها: تجميعها كلّها تحت
      // `outbound_click` يخلط من ذهب إلى لينكدإن ليُراسلك بمن فتح مستودعاً
      // على جيت هَب ليقرأ كوداً. والفرق بينهما هو الفرصة نفسها.
      const intent = /wa\.me|whatsapp/i.test(host) ? "contact_whatsapp"
        : /linkedin/i.test(host) ? "contact_linkedin"
        : /t\.me|telegram/i.test(host) ? "contact_telegram"
        : null;
      tracker.event(intent ?? "outbound_click", host);
    } else if (href.startsWith("#")) tracker.event("nav_click", href.slice(1, 40));
  };

  const onCopy = () => {
    counts.copies++;
    tracker.event("copy", String(getSelection?.() ?? "").slice(0, 60) || undefined);
  };

  const onVisibility = () => {
    accrue();
    const nowVisible = document.visibilityState === "visible";
    if (!nowVisible) {
      counts.blurCount++;
      // نحفظ التقدّم قبل احتمال عدم العودة — لكن فقط إن كان هناك ما يُحفظ.
      sendBeat();
    } else {
      lastInteraction = Date.now();
    }
    visible = nowVisible;
    lastTick = Date.now();
  };

  const finish = () => {
    if (finished) return;
    finished = true;
    if (readConsent() === "denied") return;
    const m = metrics();
    send({ action: "end", ...m }, true);
    onEvent?.("session_end", { active_ms: m.activeMs, duration_ms: m.durationMs, max_scroll_pct: maxScrollPct });
  };

  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("click", onClick, true);
  addEventListener("copy", onCopy);
  addEventListener("keydown", onInteract, { passive: true });
  addEventListener("pointerdown", onInteract, { passive: true });
  addEventListener("mousemove", onInteract, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);
  // pagehide أوثق من beforeunload على iOS/Safari.
  addEventListener("pagehide", finish);
  addEventListener("beforeunload", finish);

  // ── الأقسام المقروءة ──
  // في سطح الشرائح: الصفحة الظاهرة هي القسم — نراقب سمة <html> بدل التقاطع.
  const deckWatch = setInterval(() => {
    const id = document.documentElement.dataset.deckPage;
    if (!id || id === currentSection) return;
    accrue();
    sectionsSeen.add(id);
    currentSection = id;
    sectionSince = Date.now();
    dirty = true;
    tracker.event("section_view", id);
  }, 1200);

  const io = new IntersectionObserver(
    (entries) => {
      for (const en of entries) {
        const id = (en.target as HTMLElement).id;
        if (!id) continue;
        if (en.isIntersecting) {
          accrue();
          sectionsSeen.add(id);
          currentSection = id;
          sectionSince = Date.now();
          tracker.event("section_view", id);
        } else if (currentSection === id) {
          accrue();
          currentSection = null;
        }
      }
    },
    { threshold: 0.5 }
  );
  document.querySelectorAll("section[id], footer[id]").forEach((el) => io.observe(el));

  const stop = () => {
    clearInterval(beat);
    clearInterval(deckWatch);
    io.disconnect();
    observers.forEach((o) => o?.disconnect());
    removeEventListener("scroll", onScroll);
    removeEventListener("click", onClick, true);
    removeEventListener("copy", onCopy);
    removeEventListener("keydown", onInteract);
    removeEventListener("pointerdown", onInteract);
    removeEventListener("mousemove", onInteract);
    document.removeEventListener("visibilitychange", onVisibility);
    removeEventListener("pagehide", finish);
    removeEventListener("beforeunload", finish);
    finish();
  };

  return { stop, tracker };
}
