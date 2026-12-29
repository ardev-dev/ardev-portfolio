/** تركيب الغلاف: عالَم، وأجهزة، وقطع مرفوعة، ونصّ. يعكس الاتجاه للإنجليزية. */
import { W, H, at, div, px, css, alpha, lum, mix, contrast, phone, pane, piece, lift, watch, badge, svg, esc } from "./kit.mjs";
import { worlds } from "./worlds.mjs";

const rnd = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const hash = (s) => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261);
export const FONT = "'IBM Plex Sans Arabic', 'IBM Plex Sans', Tahoma, sans-serif";

/**
 * o.g   الأرضية: لون أو ألوان متدرّجة من الأعلى · o.hot لون الإبراز · o.w العالَم وخياراته
 * o.lay التخطيط · o.lifts القطع المرفوعة · o.ar / o.en = [السطر الأول، السطر الثاني، السطر المساند]
 */
export function compose(o, shots, icon, lang) {
  const en = lang === "en", G = [].concat(o.g), mid = G[Math.floor((G.length - 1) / 2)], dark = o.dark ?? lum(mid) < 0.26;
  const deep = o.shade ?? mix(mid, "#000000", dark ? 0.72 : 0.62), hot = o.hot ?? (dark ? "#ffd38a" : deep);
  const ink = dark ? "#ffffff" : o.ink ?? mix(mid, "#0a0a12", 0.84);
  const X = (x, w = 0) => (en ? W - x - w : x), M = en ? -1 : 1;

  const c = { I: (a) => (dark ? `rgba(255, 255, 255, ${Math.round(a * 1000) / 1000})` : alpha(o.wink ?? deep, a * 1.15)), I2: (a) => alpha(deep, a), hotA: (a) => alpha(hot, a), hot, R: rnd(hash(o.n)), o: {}, en,
    T: (x, y, t, s, a, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})${en ? " scale(-1 1)" : ""}"><text text-anchor="middle" dominant-baseline="central" font-family="IBM Plex Sans Arabic, IBM Plex Sans, sans-serif" font-weight="700" font-size="${s}" fill="${c.I(a)}">${esc(t)}</text></g>` };
  const [wn, wo = {}] = [].concat(o.w ?? "none"); c.o = wo;
  const ground = div({ position: "absolute", inset: 0, background: G.length > 1 ? `linear-gradient(${o.ang ?? 180}deg, ${G.map((v, i) => `${v} ${o.stops?.[i] ?? Math.round((i / (G.length - 1)) * 100)}%`).join(", ")})` : G[0] });
  const glow = div({ position: "absolute", inset: 0, background: `radial-gradient(ellipse 58% 70% at ${X(430)}px 46%, ${dark ? `rgba(255, 255, 255, ${o.glow ?? 0.13})` : `rgba(255, 255, 255, ${o.glow ?? 0.34})`} 0%, rgba(255, 255, 255, 0) 70%)` });
  const world = svg(worlds[wn](c, wo), en);

  /* الأجهزة */
  const sh = deep, L = [], dev = [];
  const ph = (i, x, y, w, extra = {}) => { const d = phone(shots[i], X(x, w), y, w, { shade: sh, rim: o.rim, ...extra, rot: (extra.rot ?? 0) * M }); L.push(d.html); dev[i] = d; return d; };
  const pn = (i, x, y, w, extra = {}) => { const d = pane(shots[i], X(x, w), y, w, { shade: sh, bar: o.bar, ...extra }); L.push(d.html); dev[i] = d; return d; };
  const lay = o.lay ?? "one";
  if (lay === "one") ph(0, o.x ?? 200, o.y ?? 74, o.pw ?? 478);
  if (lay === "two") { ph(1, o.x2 ?? -52, o.y2 ?? 224, o.pw2 ?? 398); ph(0, o.x ?? 306, o.y ?? 66, o.pw ?? 452); }
  if (lay === "pair") { ph(1, o.x2 ?? 416, o.y2 ?? 40, o.pw2 ?? 392); ph(0, o.x ?? 92, o.y ?? 150, o.pw ?? 440); }
  if (lay === "tri") { const y = o.y ?? 372; ph(1, 246, y + 76, 330); ph(2, 1024, y + 76, 330); ph(0, 600, y, 400); }
  if (lay === "web") { const w = o.pw ?? 1200, y = o.y ?? 366, h = (shots[0].h - (o.oy ?? 0)) * ((w * (o.zoom ?? 1)) / shots[0].w) + w * 0.03; pn(0, o.x ?? 200, y, w, { zoom: o.zoom, ox: o.ox, oy: o.oy, h: Math.max(h, H - y + 30) }); }
  if (lay === "side") pn(0, o.x ?? -48, o.y ?? 128, o.pw ?? 850, { zoom: o.zoom ?? 1.5, ox: o.ox, oy: o.oy, h: o.ph ?? 1000 });
  if (lay === "code") { // النافذة بطول شيفرتها، موسّطة، ولا تتجاوز الحافة
    const pw = o.pw ?? 748, zoom = o.zoom ?? 1.9, oy = o.oy ?? 62, full = o.ph ?? (shots[0].h - oy) * ((pw * zoom) / shots[0].w) + 40, h = Math.min(full, 1000), y = o.y ?? (full > 860 ? 128 : (H - full) / 2);
    pn(0, o.x ?? 72, y, pw, { zoom, ox: o.ox, oy, h, bar: o.bar ?? "#181a20" });
  }
  if (lay === "webphone") { pn(0, o.x ?? -96, o.y ?? 120, o.pw ?? 860); ph(1, o.x2 ?? 516, o.y2 ?? 250, o.pw2 ?? 330); }
  if (lay === "watch") { [[1, 40, 300, 236], [2, 560, 300, 236], [0, 262, 250, 312]].forEach(([i, x, y, w]) => L.push(watch(shots[i], X(x, w), y, w, { shade: sh }).html)); }
  if (lay === "badge") L.push(badge(icon.big ?? icon.src, X(o.x ?? 200, o.pw ?? 440), o.y ?? 280, o.pw ?? 440, { shade: sh, rot: (o.rot ?? -8) * M }));

  /* القطع المرفوعة: من مكانها (r على لقطة i) أو من ملفّ مستقلّ (s) بموضع صريح */
  const rim = o.edge === 0 ? undefined : alpha(o.edge ?? hot, 0.9);
  const up = (o.lifts ?? []).map((l) => {
    const q = { shade: sh, rot: (l.rot ?? 0) * M, rad: l.rad, rim: l.rim === 0 ? undefined : rim, inset: l.inset };
    if (l.s !== undefined) { const s = shots[l.s], r = l.r ?? [0, 0, s.w, s.h]; const d = l.on !== undefined && dev[l.on]; return d ? piece(s, r, d.x + l.p[0] * d.k, d.y + l.p[1] * d.k, l.p[2] * d.k, { ...q, inset: l.inset ?? 0 }) : piece(s, r, en ? W - l.x : l.x, l.y, l.w, { ...q, inset: l.inset ?? 0 }); }
    const i = l.i ?? 0; return lift(dev[i], shots[i], l.r, l.k ?? 1.24, l.fx ?? (l.dx ?? 0) * M, l.dy ?? 0, q);
  }).join("");

  /* النصّ */
  const [h1, h2, sub] = o[lang], name = en ? o.name : o.nameAr || o.name, top = lay === "tri" || lay === "web";
  const len = Math.max([...h1].length, [...h2].length), one = top && [...h1, ...h2].length <= (en ? 44 : 34), fs = Math.min(o.fs ?? 200, top ? (one ? 74 : 62) : len > 21 ? 60 : len > 17 ? 68 : len > 13 ? 78 : 88) * (en ? 0.94 : 1);
  const h2c = contrast(hot, mid) >= 2.6 ? hot : ink, clip = o.grad ? { background: `linear-gradient(180deg, ${mix(hot, "#ffffff", dark ? 0.35 : 0)} 10%, ${hot} 80%)`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" } : { color: h2c };
  const head = div({ display: "flex", alignItems: "center", gap: 20, justifyContent: top ? "center" : "flex-start" },
    (icon.html ?? ((st) => `<img src="${icon.src}" alt="" style="${st}">`))(css({ width: 72, height: 72, borderRadius: 17, display: "block", boxShadow: `0 0 0 1.5px ${dark ? "rgba(255,255,255,0.16)" : "rgba(0,0,0,0.06)"}, 0 10px 24px ${alpha(sh, 0.28)}` })) +
    div({ fontSize: 36, fontWeight: 700, lineHeight: 1.2, whiteSpace: "nowrap" }, esc(name)));
  const lines = div({ fontSize: fs, fontWeight: 700, lineHeight: en ? 1.14 : 1.3, letterSpacing: en ? "-0.02em" : null, whiteSpace: "nowrap" }, one ? `${esc(h1)} <span style="${css(clip)}">${esc(h2)}</span>` : div({}, esc(h1)) + div(clip, esc(h2)));
  const tail = div({ fontSize: top ? 30 : 31, fontWeight: 500, lineHeight: 1.55, color: alpha(ink, dark ? 0.84 : 0.8), maxWidth: o.tw ?? (top ? 1000 : 600), textWrap: "balance" }, esc(sub));
  const text = top
    ? at(0, 46, W, 330, { display: "flex", flexDirection: "column", alignItems: "center", gap: 12, textAlign: "center", color: ink, direction: en ? "ltr" : "rtl" }, head + lines + tail)
    : at(X(o.tx ?? 880, 632), 0, 632, H, { display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start", gap: 30, color: ink, direction: en ? "ltr" : "rtl" }, head + lines + tail);
  // هدوء خلف النصّ: الأرضية نفسها تعود فوق العالَم
  const calm = o.calm === 0 || G.length > 1 ? "" : div({ position: "absolute", inset: 0, background: top ? `linear-gradient(180deg, ${mid} 0%, ${alpha(mid, 0.72)} 24%, ${alpha(mid, 0)} 44%)` : `radial-gradient(ellipse 34% 52% at ${X(1230)}px 50%, ${alpha(mid, 0.9)} 0%, ${alpha(mid, 0.74)} 48%, ${alpha(mid, 0)} 100%)` });
  return div({ position: "relative", width: W, height: H, overflow: "hidden", background: mid, fontFamily: FONT }, ground + glow + world + calm + L.join("") + up + text);
}
