/**
 * عُدّة أغلفة المشاريع: أجهزة مستوية، وقطع حقيقية مرفوعة من الشاشة، ونصّ الغلاف.
 *
 * القاعدة نفسها التي في الموقع: **لا شاشات مُتخيَّلة**. كل واجهة هنا لقطة حقيقية أو قصّة منها؛
 * والمرسوم هو العالَم خلفها وحده (worlds.mjs).
 * كل دالّة تُرجع HTML بأنماط داخلية، فيعمل الناتج ذاته في المُصيِّر وفي ورقة التصميم.
 */
export const W = 1600;
export const H = 1000;
const n2 = (n) => Math.round(n * 100) / 100;
export const px = (n) => `${n2(n)}px`;
const unitless = /^(opacity|zIndex|flex|fontWeight|lineHeight)$/;
export const css = (o) =>
  Object.entries(o)
    .filter(([, v]) => v !== undefined && v !== null && v !== false)
    .map(([k, v]) => `${k.replace(/[A-Z]/g, (m) => "-" + m.toLowerCase())}: ${typeof v === "number" && !unitless.test(k) ? px(v) : v}`)
    .join("; ");
export const div = (style, inner = "", attrs = "") => `<div${attrs ? " " + attrs : ""} style="${css(style)}">${inner}</div>`;
export const at = (x, y, w, h, style = {}, inner = "") => div({ position: "absolute", left: x, top: y, width: w, height: h, ...style }, inner);
const img = (src, style, alt = "") => `<img src="${src}" alt="${alt}" style="${css({ display: "block", ...style })}">`;

/* ── الألوان ─────────────────────────────────────────────────────────── */
export const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const hex = (a) => "#" + a.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
export const mix = (a, b, t) => hex(rgb(a).map((v, i) => v + (rgb(b)[i] - v) * t));
export const alpha = (h, a) => `rgba(${rgb(h).join(", ")}, ${n2(a)})`;
const lin = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
export const lum = (h) => { const [r, g, b] = rgb(h).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

/* ── الظلال: ضوء واحد من الأعلى لكل القطع ───────────────────────────── */
const cast = (c, k = 1) => `0 ${px(3 * k)} ${px(7 * k)} ${alpha(c, 0.2)}, 0 ${px(18 * k)} ${px(38 * k)} ${alpha(c, 0.24)}, 0 ${px(48 * k)} ${px(90 * k)} ${alpha(c, 0.26)}`;

/** هاتف أمامي مستوٍ، إطار أسود رفيع. s = {src, w, h, island} */
export function phone(s, x, y, w, { shade = "#000000", rot = 0, rim, dim = 0, dimc = "#000000" } = {}) {
  const b = w * 0.026, sw = w - 2 * b, h = (sw * Math.min(s.h / s.w, 2.168)) + 2 * b, R = w * 0.142;
  const html = at(x, y, w, h, { borderRadius: R, background: "#07080a", boxShadow: `inset 0 0 0 ${px(w * 0.0045)} ${rim ?? "#33363c"}, ${cast(shade, w / 420)}`, transform: rot ? `rotate(${rot}deg)` : null },
    at(b, b, sw, h - 2 * b, { borderRadius: R - b, overflow: "hidden", background: "#0b0b0d" },
      img(s.src, { width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }, s.alt) +
      (s.island ? at(sw / 2 - sw * 0.145, sw * 0.029, sw * 0.29, sw * 0.083, { borderRadius: sw, background: "#000" }) : "") +
      (dim ? at(0, 0, sw, h, { background: alpha(dimc, dim) }) : "")));
  return { html, x: x + b, y: y + b, k: sw / s.w, w, h, sw, rot };
}

/**
 * نافذة: شريط رفيع بلون الصفحة نفسها. zoom يكبّر المحتوى داخل النافذة، وox/oy مبدأ القصّ ببكسلات اللقطة، وh ارتفاعها.
 */
export function pane(s, x, y, w, { bar = "#17181c", shade = "#000000", r = 20, line, zoom = 1, ox = 0, oy = 0, h } = {}) {
  const bh = zoom > 1 ? 40 : Math.max(26, w * 0.03), k = (w * zoom) / s.w, light = lum(bar) > 0.4;
  h ??= (s.h - oy) * k + bh;
  const dot = div({ width: bh * 0.3, height: bh * 0.3, borderRadius: bh, background: light ? "rgba(0,0,0,0.17)" : "rgba(255,255,255,0.24)" });
  const html = at(x, y, w, h, { borderRadius: r, background: bar, overflow: "hidden", boxShadow: `0 0 0 1.5px ${line ?? (light ? "rgba(0,0,0,0.06)" : "rgba(255,255,255,0.13)")}, ${cast(shade, 1.3)}` },
    at(0, 0, w, bh, { display: "flex", alignItems: "center", gap: bh * 0.24, padding: `0 ${px(bh * 0.6)}`, boxSizing: "border-box", direction: "ltr" }, dot + dot + dot) +
    at(0, bh, w, h - bh, { overflow: "hidden" }, img(s.src, { position: "absolute", left: -ox * k, top: -oy * k, width: s.w * k, height: s.h * k, maxWidth: "none" }, s.alt)));
  return { html, x: x - ox * k, y: y + bh - oy * k, k, w, h, rot: 0 };
}

/** قصّة حقيقية من لقطة، مكبّرة. r = [x,y,w,h] ببكسلات اللقطة، والموضع مركزها. */
export function piece(s, r, cx, cy, w, { shade = "#000000", rot = 0, rad = 0.05, rim, inset = 3, fade } = {}) {
  const [rx, ry, rw, rh] = [r[0] + inset, r[1] + inset, r[2] - 2 * inset, r[3] - 2 * inset], k = w / rw, h = rh * k;
  const R = rad < 1 ? Math.min(h / 2, rad * w) : rad;
  return at(cx - w / 2, cy - h / 2, w, h, { borderRadius: R, overflow: "hidden", boxShadow: `${rim ? `0 0 0 3px ${rim}, ` : ""}${cast(shade, 0.95)}`, transform: rot ? `rotate(${rot}deg)` : null },
    `<img src="${s.src}" alt="" style="${css({ position: "absolute", left: -rx * k, top: -ry * k, width: s.w * k, height: s.h * k, maxWidth: "none" })}">` + (fade ?? ""));
}

/** ترفع قطعة من مكانها فوق الجهاز نفسه. */
export const lift = (dev, s, r, k = 1.25, dx = 0, dy = 0, o = {}) =>
  piece(s, r, dev.x + (r[0] + r[2] / 2) * dev.k + dx, dev.y + (r[1] + r[3] / 2) * dev.k + dy, (r[2] - 6) * dev.k * k, o);

/** ساعة: وجه وحزام. */
export function watch(s, x, y, w, { shade = "#000000", band = ["#2c2d33", "#191a1e"] } = {}) {
  const b = w * 0.075, sw = w - 2 * b, h = sw * (s.h / s.w) + 2 * b, R = w * 0.27;
  const strap = (top) => at(w * 0.13, top ? -h * 0.86 : h * 0.9, w * 0.74, h * 0.96, { background: `linear-gradient(90deg, ${band[1]} 0%, ${band[0]} 16%, ${band[0]} 84%, ${band[1]} 100%)`, borderRadius: top ? `${px(w * 0.1)} ${px(w * 0.1)} 0 0` : `0 0 ${px(w * 0.1)} ${px(w * 0.1)}` });
  return { h, html: at(x, y, w, h, {}, strap(1) + strap(0) + at(w * 0.975, h * 0.25, w * 0.055, h * 0.19, { borderRadius: w * 0.025, background: "#4a4c52" }) +
    at(0, 0, w, h, { borderRadius: R, background: "#26272c", boxShadow: `inset 0 0 0 ${px(w * 0.011)} #64676e, ${cast(shade, 1.1)}` }, at(w * 0.026, w * 0.026, w * 0.948, h - w * 0.052, { borderRadius: R - w * 0.026, background: "#000" }, at(b - w * 0.026, b - w * 0.026, sw, h - 2 * b, { borderRadius: R - b * 0.95, overflow: "hidden" }, img(s.src, { width: "100%", height: "100%", objectFit: "cover" }, s.alt))))) };
}

/** أيقونة المشروع قطعةً كبيرة. */
export const badge = (src, x, y, w, { shade = "#000000", rot = 0, rim = "rgba(255,255,255,0.14)" } = {}) =>
  at(x, y, w, w, { borderRadius: w * 0.235, overflow: "hidden", boxShadow: `0 0 0 1.5px ${rim}, ${cast(shade, w / 260)}`, transform: rot ? `rotate(${rot}deg)` : null }, img(src, { width: "100%", height: "100%" }));

export const svg = (inner, flip) => `<svg aria-hidden="true" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" fill="none" style="${css({ position: "absolute", left: 0, top: 0, display: "block", transform: flip ? "scaleX(-1)" : null })}">${inner}</svg>`;
export const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
