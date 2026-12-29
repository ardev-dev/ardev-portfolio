/**
 * العالَم خلف الجهاز: مادّة المنتج نفسه مرسومة بلون الأرضية، لا زخرفة عامّة.
 * يُرسم الجانب المزدحم يسارًا (حيث الجهاز في الغلاف العربي)، ويُقلب المشهد كلّه للإنجليزي.
 * c: { I(a) حبر بشفافية a ‏· hot لون الإبراز · R() عشوائي ثابت البذرة · T(x,y,نص,قياس,لون,دوران) }
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const HERE = path.dirname(fileURLToPath(import.meta.url));
const geo = JSON.parse(fs.readFileSync(path.join(HERE, "map.json"), "utf8"));
const f = (n) => Math.round(n * 10) / 10;
const range = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
const rect = (x, y, w, h, r, fill, x2 = "") => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(r)}" fill="${fill}" ${x2}/>`;
const circ = (x, y, r, fill, x2 = "") => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}" ${x2}/>`;
const ring = (x, y, r, s, w = 2, x2 = "") => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" stroke="${s}" stroke-width="${w}" ${x2}/>`;
const p = (d, fill, x2 = "") => `<path d="${d}" fill="${fill}" ${x2}/>`;
const line = (d, s, w = 2, x2 = "") => `<path d="${d}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x2}/>`;
const g = (t, inner) => `<g transform="${t}">${inner}</g>`;
const spark = (x, y, r, fill) => p(`M${f(x)} ${f(y - r)}Q${f(x + r * 0.13)} ${f(y - r * 0.13)} ${f(x + r)} ${f(y)}Q${f(x + r * 0.13)} ${f(y + r * 0.13)} ${f(x)} ${f(y + r)}Q${f(x - r * 0.13)} ${f(y + r * 0.13)} ${f(x - r)} ${f(y)}Q${f(x - r * 0.13)} ${f(y - r * 0.13)} ${f(x)} ${f(y - r)}Z`, fill);
/** منحنى ناعم عبر نقاط. */
const smooth = (P) => P.reduce((d, q, i) => { if (!i) return `M${f(q[0])} ${f(q[1])}`; const a = P[i - 2] ?? P[i - 1], b = P[i - 1], n = P[i + 1] ?? q; return d + `C${f(b[0] + (q[0] - a[0]) / 6)} ${f(b[1] + (q[1] - a[1]) / 6)} ${f(q[0] - (n[0] - b[0]) / 6)} ${f(q[1] - (n[1] - b[1]) / 6)} ${f(q[0])} ${f(q[1])}`; }, "");
/** كتلة عضوية مغلقة حول مركز. */
const blob = (cx, cy, r, R, k = 0.22, n = 14, sy = 1) => { const seed = Array.from({ length: n }, () => 1 - k + R() * 2 * k); return (m) => { const P = seed.map((s, i) => [cx + Math.cos((i / n) * 6.2832) * (r * s + m), cy + Math.sin((i / n) * 6.2832) * (r * s + m) * sy]); let d = ""; for (let i = 0; i < n; i++) { const a = P[(i + n - 1) % n], b = P[i], q = P[(i + 1) % n], e = P[(i + 2) % n]; d += (i ? "" : `M${f(b[0])} ${f(b[1])}`) + `C${f(b[0] + (q[0] - a[0]) / 6)} ${f(b[1] + (q[1] - a[1]) / 6)} ${f(q[0] - (e[0] - b[0]) / 6)} ${f(q[1] - (e[1] - b[1]) / 6)} ${f(q[0])} ${f(q[1])}`; } return d + "Z"; }; };
const stars = (c, n, y1 = 1000, col) => range(n, () => circ(c.R() * 1600, c.R() * y1, 0.8 + c.R() * 1.9, col ?? c.I(0.25 + c.R() * 0.5)));
const ogive = (cx, top, w, h, r = 0.42) => `M${cx - w} 1010V${f(top + h * r + w * 0.55)}C${cx - w} ${f(top + h * 0.2)} ${f(cx - w * 0.36)} ${f(top + h * 0.09)} ${cx} ${top}C${f(cx + w * 0.36)} ${f(top + h * 0.09)} ${cx + w} ${f(top + h * 0.2)} ${cx + w} ${f(top + h * r + w * 0.55)}V1010`;

export const worlds = {
  none: () => "",
  /** ليل عبر: نجوم وقوسان ذهبيّان من هويته الجديدة. */
  night: (c, o = {}) => {
    const cx = o.cx ?? 420;
    return stars(c, 95, 760, "rgba(255,255,255,0.55)") + spark(96, 168, 17, "rgba(255,255,255,0.75)") + spark(812, 236, 13, "rgba(255,255,255,0.6)") + spark(742, 92, 9, "rgba(255,255,255,0.55)") + spark(1520, 120, 15, c.hotA(0.8)) + spark(1236, 78, 8, "rgba(255,255,255,0.5)") + spark(40, 560, 10, "rgba(255,255,255,0.5)") +
      (o.arch === 0 ? "" : line(ogive(cx, o.top ?? 6, 366, 700, 0.3), c.hotA(0.75), 2.5) + line(ogive(cx, (o.top ?? 6) + 34, 338, 690, 0.3), c.hotA(0.35), 2));
  },
  crescent: (c, o = {}) => stars(c, 70, 700) + circ(o.x ?? 330, o.y ?? 330, 300, c.I(0.05)) + circ(o.x ?? 330, o.y ?? 330, 220, c.I(0.05)) + p(`M${(o.x ?? 330) + 60} ${(o.y ?? 330) - 172}A182 182 0 1 0 ${(o.x ?? 330) + 176} ${(o.y ?? 330) + 74}A150 150 0 0 1 ${(o.x ?? 330) + 60} ${(o.y ?? 330) - 172}Z`, c.I(0.16)) + spark(760, 150, 15, c.I(0.5)) + spark(90, 640, 12, c.I(0.45)) + spark(1500, 130, 12, c.I(0.4)),
  /** خريطة مسكني الحقيقية: الجزيرة، واليمن يرتفع منها. */
  gulf: (c) => {
    const t = "translate(-1555 -1262) scale(2.75)";
    return g(t, line(geo.land, c.I(0.18), 58, 'opacity="0.35"') + line(geo.land, c.I(0.2), 34, 'opacity="0.45"') + line(geo.land, c.I(0.25), 14, 'opacity="0.55"') + p(geo.land, c.o.land) + geo.ctry.map((d) => p(d, c.o.land, `stroke="${c.o.edge}" stroke-width="0.9"`)).join("") +
      g("translate(0 9)", p(geo.yemen, c.o.under)) + g("translate(0 -3)", p(geo.yemen, c.o.top)));
  },
  /** كثبان وخيمة ونجوم: مخيّم عزبة. */
  dunes: (c, o = {}) => {
    const d = (y, a, ph, amp) => p(smooth(Array.from({ length: 11 }, (_, i) => [i * 172 - 60, y + Math.sin(i * 0.74 + ph) * amp + Math.sin(i * 1.7 + ph) * amp * 0.25])) + "L1760 1020L-80 1020Z", c.I(a));
    const tent = (x, y, s) => g(`translate(${x} ${y}) scale(${s})`, p("M-150 0L-62 -112L0 -86L62 -112L150 0Z", c.hotA(0.95)) + p("M-62 -112L0 -86L62 -112L40 0H-40Z", c.hotA(0.55)) + p("M-22 0L0 -70L22 0Z", c.I2(0.6)) + line("M-150 0L-196 14M150 0L196 14", c.hotA(0.8), 3));
    return stars(c, 80, 520) + circ(o.mx ?? 1290, o.my ?? 170, 92, c.I(0.1)) + circ(o.mx ?? 1290, o.my ?? 170, 62, c.I(0.18)) + d(690, 0.05, 0.4, 62) + d(770, 0.07, 2.2, 56) + (o.tent === 0 ? "" : tent(o.tx ?? 1236, o.ty ?? 846, o.ts ?? 0.72)) + d(866, 0.09, 4.4, 44);
  },
  /** خيوط تصل دائرتين: المستشار والعميل. */
  thread: (c) => {
    const P = (k) => smooth([[-60, 250 + k * 26], [230, 120 + k * 30], [560, 420 + k * 22], [900, 620 + k * 14], [1240, 850 + k * 8], [1700, 760 + k * 24]]);
    return range(9, (k) => line(P(k), c.I(0.1 + k * 0.016), 3)) + circ(120, 800, 190, c.I(0.05)) + circ(120, 800, 118, c.I(0.06)) + circ(790, 60, 150, c.I(0.06)) + circ(790, 60, 92, c.I(0.08));
  },
  /** شوارع مدينة، ومسارٌ عليها إن طُلب. o.route لون الإبراز، o.pins دبابيس. */
  streets: (c, o = {}) => {
    let s = "";
    const blk = (x, y, w, h) => rect(x, y, w, h, 10, c.I(0.045));
    for (let y = -900, r = 0; y < 1500; r++) { const h = 70 + c.R() * 90; for (let x = -700; x < 2100; ) { const w = 70 + c.R() * 150; if (c.R() > 0.12) s += blk(x, y, w, h); x += w + (c.R() > 0.8 ? 34 : 15); } y += h + (r % 3 === 2 ? 38 : 15); }
    const main = "M-260 700C100 640 240 420 520 420S980 560 1220 330S1640 60 1900 40", ave = "M300 -400C340 0 180 240 260 520S520 900 460 1400";
    const pin = (x, y, k, col, dot) => g(`translate(${x} ${y}) scale(${k})`, `<ellipse cx="0" cy="4" rx="26" ry="8" fill="${c.I2(0.25)}"/>` + p("M0 0C-30 -34 -46 -54 -46 -78A46 46 0 0 1 46 -78C46 -54 30 -34 0 0Z", col) + circ(0, -78, 18, dot));
    return g("translate(260 -120) rotate(-14)", s) + line(ave, c.o.road ?? c.I(0.1), 34) + line(main, c.o.road ?? c.I(0.1), 46) + (o.route === 0 ? "" : line(main, c.hotA(0.95), 13) + circ(130, 604, 21, c.hotA(1)) + circ(130, 604, 9, c.o.dot ?? "#fff")) + (o.pins ?? [[812, 512, 1.15], [92, 330, 0.72]]).map(([x, y, k]) => pin(x, y, k, c.hotA(1), c.o.dot ?? "#fff")).join("");
  },
  /** ورقة مخطّط زرقاء: شبكة وجدران وأبعاد. */
  blueprint: (c) => {
    const w = (d) => line(d, c.I(0.34), 7), t = (d) => line(d, c.I(0.22), 2);
    return range(41, (i) => line(`M${i * 40} 0V1000`, c.I(i % 5 ? 0.045 : 0.1), 1)) + range(26, (i) => line(`M0 ${i * 40}H1600`, c.I(i % 5 ? 0.045 : 0.1), 1)) +
      w("M40 120H840V880H40ZM40 420H330M430 420H840M440 120V330M440 520V880M640 420V620M640 720V880") + t("M330 420A100 100 0 0 1 430 320M440 330A110 110 0 0 0 330 420M640 620A100 100 0 0 1 740 720") +
      t("M40 80H840M40 66V94M840 66V94M0 120V880M-8 120H12M880 120V880M868 120H892M868 880H892") + range(6, (i) => t(`M${700 + i * 22} 120V230`)) + c.T(440, 60, "18.00 m", 22, 0.45) + c.T(910, 500, "14.00 m", 22, 0.4, 90);
  },
  /** إشارة تنتشر من جهاز، وعقد شبكة. */
  signal: (c, o = {}) => range(9, (i) => ring(o.x ?? 440, o.y ?? 520, 210 + i * 92, c.I(0.17 - i * 0.015), i % 3 ? 2 : 5, i % 3 ? "" : 'stroke-dasharray="4 22" stroke-linecap="round"')) + [[-30, 160], [60, 850], [770, 180], [840, 760], [1010, 120], [1240, 900]].map(([x, y], i) => line(`M440 520L${x} ${y}`, c.I(0.12), 2.5) + circ(x, y, 34, c.I(0.07)) + circ(x, y, 13, i % 2 ? c.I(0.35) : c.hotA(0.95))).join(""),
  /** فقاعات محادثة كبيرة متراكبة. */
  bubbles: (c, o = {}) => {
    const b = (x, y, w, h, a, r, k = 1) => g(`translate(${x} ${y}) scale(${r ? -1 : 1} 1)`, p(`M${h * 0.36} 0H${w - h * 0.36}Q${w} 0 ${w} ${h * 0.36}V${h * 0.64}Q${w} ${h} ${w - h * 0.36} ${h}H${h * 0.52}L${h * 0.02} ${h * 1.2}V${h * 0.36}Q0 0 ${h * 0.36} 0Z`, a) + (k ? range(k, (i) => rect(h * 0.3, h * (0.28 + i * 0.22), (w - h * 0.6) * (i % 2 ? 0.55 : 0.85), h * 0.09, h * 0.05, c.I(0.09))) : ""));
    return b(-150, 40, 470, 210, c.I(0.08), 0, 3) + b(930, 90, 420, 170, c.I(0.07), 1, 2) + b(-90, 690, 380, 180, c.I(0.09), 0, 2) + b(1010, 740, 520, 220, c.I(0.06), 1, 3) + b(1360, 60, 330, 150, c.I(0.05), 0, 2) + (o.hot === 0 ? "" : b(860, 420, 170, 86, c.hotA(0.9), 1, 0));
  },
  /** دفتر حسابات: سطور وأعمدة ترتفع. */
  ledger: (c, o = {}) => {
    const H = o.bars ?? [300, 420, 360, 520, 470, 640, 590, 760, 700, 860];
    return range(24, (i) => line(`M0 ${20 + i * 42}H1600`, c.I(0.07), 2)) + H.map((h, i) => rect(-40 + i * 98, 1000 - h, 62, h + 20, 14, i === H.length - 3 ? c.hotA(0.9) : c.I(0.05 + i * 0.008))).join("") + line(smooth(H.map((h, i) => [-9 + i * 98, 1000 - h - 56])), c.I(0.4), 5) + H.map((h, i) => circ(-9 + i * 98, 1000 - h - 56, 9, c.I(0.55))).join("");
  },
  /** بطاقات دفع متطايرة. */
  cards: (c) => {
    const k = (x, y, r, a, s = 1) => g(`translate(${x} ${y}) rotate(${r}) scale(${s})`, rect(-230, -145, 460, 290, 30, a) + rect(-190, -64, 74, 56, 10, c.I(0.16)) + line("M-190 -36H-116M-153 -64V-8", c.I(0.12), 3) + range(4, (i) => range(4, (j) => circ(-184 + i * 92 + j * 15, 50, 5, c.I(0.24)))) + rect(-190, 90, 130, 14, 7, c.I(0.14)) + circ(150, 92, 30, c.I(0.13)) + circ(182, 92, 30, c.I(0.11)));
    return k(60, 170, -18, c.I(0.1)) + k(800, 860, 14, c.I(0.09)) + k(30, 830, 12, c.I(0.07), 0.9) + k(860, 120, 10, c.I(0.07), 0.86) + k(1420, 60, -12, c.I(0.045)) + k(1450, 960, -8, c.I(0.045));
  },
  /** كرة أرضية ومسارات رحلات. */
  flight: (c) => {
    const X = 440, Y = 560, R = 520, plane = (x, y, r, s) => g(`translate(${x} ${y}) rotate(${r}) scale(${s})`, p("M44 0C44 -6 34 -9 24 -9L4 -9L-18 -42H-30L-17 -9H-36L-46 -21H-55L-48 0L-55 21H-46L-36 9H-17L-30 42H-18L4 9L24 9C34 9 44 6 44 0Z", c.hotA(1)));
    return circ(X, Y, R, c.I(0.05)) + ring(X, Y, R, c.I(0.16), 2) + [0.28, 0.6, 0.86].map((k) => `<ellipse cx="${X}" cy="${Y}" rx="${f(R * k)}" ry="${R}" stroke="${c.I(0.12)}" stroke-width="2"/>`).join("") + [-0.72, -0.38, 0, 0.38, 0.72].map((k) => line(`M${f(X - R * Math.sqrt(1 - k * k))} ${f(Y + R * k)}H${f(X + R * Math.sqrt(1 - k * k))}`, c.I(0.12), 2)).join("") +
      line("M-40 420C160 120 560 20 1010 210", c.hotA(0.9), 5, 'stroke-dasharray="3 16"') + line("M90 900C300 700 700 560 1330 860", c.I(0.4), 4, 'stroke-dasharray="3 16"') + line("M760 1010C860 700 1200 160 1650 90", c.I(0.25), 4, 'stroke-dasharray="3 16"') + plane(822, 130, 16, 1.25) + circ(-6, 372, 13, c.hotA(1)) + circ(1010, 210, 13, c.hotA(1));
  },
  /** حروف كبيرة. o.t قائمتها. */
  letters: (c, o = {}) => { const P = [[70, 170, 330, -12], [800, 130, 230, 10], [40, 660, 260, 8], [790, 850, 340, -8], [1080, 110, 170, -6], [1330, 910, 240, 12], [1520, 170, 210, 6], [1110, 930, 130, -12], [80, 940, 190, -10]]; return P.map(([x, y, s, r], i) => c.T(x, y, o.t[i % o.t.length], s, i === 1 ? 0.2 : 0.07 + (i % 3) * 0.02, r)).join(""); },
  xo: (c) => { const X = (x, y, r, a, w = 40) => line(`M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}`, a, w), O = (x, y, r, a, w = 40) => ring(x, y, r, a, w); return X(50, 200, 88, c.I(0.13)) + O(820, 170, 96, c.hotA(0.9)) + O(30, 720, 110, c.I(0.1), 44) + X(810, 840, 96, c.I(0.16)) + O(1230, 60, 70, c.I(0.06), 32) + X(1500, 120, 56, c.I(0.07), 28) + O(1480, 900, 86, c.I(0.07), 36) + X(1130, 930, 54, c.I(0.07), 28); },
  /** أطباق من فوق. */
  plates: (c) => {
    const pl = (x, y, r) => circ(x, y, r, c.I(0.07)) + ring(x, y, r * 0.93, c.I(0.09), 3) + circ(x, y, r * 0.66, c.I(0.07)) + ring(x, y, r * 0.66, c.I(0.1), 2), leaf = (x, y, r, s) => g(`translate(${x} ${y}) rotate(${r}) scale(${s})`, p("M0 0C24 -30 24 -64 0 -92C-24 -64 -24 -30 0 0Z", c.I(0.16)) + line("M0 0V-74", c.I(0.12), 3));
    const fork = (x, y, r) => g(`translate(${x} ${y}) rotate(${r})`, line("M-20 -130V-72Q-20 -44 0 -44Q20 -44 20 -72V-130M0 -130V130", c.I(0.15), 11)), knife = (x, y, r) => g(`translate(${x} ${y}) rotate(${r})`, p("M-10 -140C16 -130 22 -60 12 0H-10Z", c.I(0.15)) + line("M-4 0V130", c.I(0.15), 13));
    return pl(80, 190, 250) + pl(830, 860, 300) + pl(1500, 40, 190) + pl(0, 920, 170) + leaf(60, 230, -30, 1.4) + leaf(110, 240, 28, 1.2) + leaf(850, 900, 12, 1.5) + leaf(800, 910, -38, 1.2) + fork(1210, 890, -14) + knife(1290, 880, 10) + leaf(900, 150, 40, 1.1) + leaf(960, 170, 86, 0.9);
  },
  /** مظلّة كشك مخطّطة. */
  awning: (c, o = {}) => range(14, (i) => p(`M${i * 118 - 40} -10H${i * 118 + 78}V${o.h ?? 150}A59 56 0 0 1 ${i * 118 - 40} ${o.h ?? 150}Z`, i % 2 ? c.hotA(0.95) : c.o.b ?? "rgba(255,255,255,0.9)")) + rect(-20, 0, 1660, 26, 0, c.I2(0.16)) + range(5, (i) => rect(-20, 470 + i * 150, 1660, 8, 4, c.I(0.07))) + range(16, (i) => rect(-10 + i * 104, 470 - 40 - ((i * 37) % 60) + (i % 3) * 150, 60, 40 + ((i * 37) % 60), 12, c.I(0.055))),
  /** أقواس الشيفرة. */
  code: (c, o = {}) => { const t = o.t ?? ["{", "}", "</>", ";", "( )", "[ ]"]; return [[70, 250, 420, 0], [860, 740, 420, 0], [1420, 120, 180, -8], [110, 860, 190, 10], [860, 140, 170, 8], [1440, 890, 190, 6]].map(([x, y, s, r], i) => c.T(x, y, t[i % t.length], s, 0.07 + (i % 2) * 0.03, r)).join("") + range(12, (i) => rect(-40 + ((i * 53) % 90), 60 + i * 80, 90 + ((i * 97) % 220), 14, 7, c.I(0.05))); },
  /** مربّعات QR. */
  qr: (c) => { const eye = (x, y) => `<rect x="${x + 14}" y="${y + 14}" width="196" height="196" rx="44" stroke="${c.I(0.16)}" stroke-width="28"/>` + rect(x + 64, y + 64, 96, 96, 24, c.hotA(0.85)); let s = ""; for (let i = 0; i < 50; i++) for (let j = 0; j < 31; j++) { const x = i * 32, y = j * 32 + 4; if ((x < 256 && (y < 256 || y > 740)) || (x > 1340 && y < 256)) continue; if (c.R() > 0.56) s += `M${x + 3} ${y + 3}h26v26h-26z`; } return p(s, c.I(0.055)) + eye(16, 20) + eye(16, 764) + eye(1360, 20); },
  /** ألوان تتمازج. o.k ألوانها. */
  mix: (c, o = {}) => { const k = o.k, a = o.a ?? 0.9; return circ(120, 210, 260, alphaOf(k[0], a)) + circ(790, 180, 230, alphaOf(k[1], a), 'style="mix-blend-mode: screen"') + circ(700, 860, 290, alphaOf(k[2], a), 'style="mix-blend-mode: screen"') + circ(40, 820, 210, alphaOf(k[3] ?? k[0], a), 'style="mix-blend-mode: screen"') + (k[4] ? circ(1560, 40, 180, alphaOf(k[4], a * 0.7)) : ""); },
  /** شرائح لون متدرّجة. */
  swatches: (c, o = {}) => o.k.map((k, i) => g(`translate(440 1120) rotate(${-78 + i * (156 / (o.k.length - 1))})`, rect(-92, -1130, 184, 700, 34, alphaOf(k, 0.95)))).join(""),
  ruler: (c) => { const r = (n, fn) => range(n, fn); return rect(-20, 0, 150, 1000, 0, c.I(0.06)) + r(101, (i) => rect(130 - (i % 10 ? (i % 5 ? 30 : 48) : 74), i * 10 - 1, i % 10 ? (i % 5 ? 30 : 48) : 74, 2.4, 1, c.I(0.32))) + r(9, (i) => c.T(36, 100 + i * 100 - 2, String(i + 1), 28, 0.4)) + rect(0, 0, 1600, 74, 0, c.I(0.05)) + r(161, (i) => rect(i * 10, 0, 2.4, i % 10 ? (i % 5 ? 16 : 26) : 42, 1, c.I(0.26))); },
  /** عقارب وتدريج ساعة. */
  dial: (c, o = {}) => { const x = o.x ?? 440, y = o.y ?? 520, R = o.r ?? 610; return circ(x, y, R, c.I(0.045)) + ring(x, y, R, c.I(0.14), 3) + range(120, (i) => { const a = (i / 120) * 6.2832, k = i % 10 ? (i % 5 ? 26 : 44) : 70; return line(`M${f(x + Math.sin(a) * (R - 26))} ${f(y - Math.cos(a) * (R - 26))}L${f(x + Math.sin(a) * (R - 26 - k))} ${f(y - Math.cos(a) * (R - 26 - k))}`, i % 10 ? c.I(0.16) : c.I(0.4), i % 10 ? 3 : 7); }) + line(`M${x} ${y}L${x + R * 0.66} ${y - R * 0.5}`, c.hotA(0.95), 12) + ring(x, y, R + 90, c.I(0.06), 2) + ring(x, y, R + 200, c.I(0.045), 2); },
  /** نقاط كلمة المرور وقفل. */
  keys: (c) => range(5, (j) => range(12, (i) => { const x = -10 + i * 150 + (j % 2) * 70, y = 90 + j * 205, k = (i * 7 + j * 5) % 6; return k === 0 ? line([0, 1, 2].map((q) => { const a = (q / 3) * Math.PI; return `M${f(x - Math.cos(a) * 30)} ${f(y - Math.sin(a) * 30)}L${f(x + Math.cos(a) * 30)} ${f(y + Math.sin(a) * 30)}`; }).join(""), c.I(0.22), 11) : k === 3 && (i + j) % 2 ? circ(x, y, 25, c.hotA(0.85)) : circ(x, y, 25, c.I(0.085)); })),
  digits: (c, o = {}) => worlds.letters(c, { t: o.t ?? ["7", "٣", "12", "٩", "5", "٨", "#", "٤", "0"] }),
  /** أوراق متراكبة. */
  sheets: (c) => { const s = (x, y, r, k, a) => g(`translate(${x} ${y}) rotate(${r}) scale(${k})`, p("M-150 -200H90L150 -140V200H-150Z", a) + p("M90 -200V-140H150Z", c.I(0.16)) + range(7, (i) => rect(-110, -130 + i * 42, i % 3 === 2 ? 130 : 210, 13, 6, c.I(0.1)))); return s(60, 230, -14, 1.15, c.I(0.09)) + s(850, 820, 12, 1.25, c.I(0.09)) + s(20, 840, 9, 1, c.I(0.07)) + s(860, 90, 16, 0.85, c.I(0.07)) + s(1470, 90, -10, 0.8, c.I(0.05)) + s(1450, 960, 12, 0.9, c.I(0.05)); },
  /** رفوف متجر وأكياس. */
  shelf: (c) => { const bag = (x, y, s, a) => g(`translate(${x} ${y}) scale(${s})`, p("M-62 0L-52 -128H52L62 0Z", a) + line("M-26 -128V-146A26 26 0 0 1 26 -146V-128", a, 9)), box = (x, y, w, h) => rect(x, y - h, w, h, 10, c.I(0.09)) + rect(x + w * 0.4, y - h, w * 0.2, h * 0.35, 0, c.I(0.08)); const row = (y, o2) => rect(-20, y, 1660, 14, 0, c.I(0.13)) + range(8, (i) => { const x = 40 + i * 215 + o2; return y < 400 && x > 270 && x < 1320 ? "" : i % 2 ? box(x - 50, y, 110, 90 + ((i * 41) % 60)) : bag(x, y, 1 + ((i * 13) % 5) / 14, i === 0 || i === 6 ? c.hotA(0.85) : c.I(0.11)); }); return row(312, 80) + row(620, 60) + row(930, -30); },
  /** أوراق نبات وثمار. */
  leaves: (c) => { const l = (x, y, r, s, a) => g(`translate(${x} ${y}) rotate(${r}) scale(${s})`, p("M0 0C90 -70 110 -200 0 -330C-110 -200 -90 -70 0 0Z", a) + line("M0 30V-280M0 -70L46 -120M0 -70L-46 -120M0 -140L44 -190M0 -140L-44 -190", c.I(0.1), 5)); const o = (x, y, r) => circ(x, y, r, c.hotA(0.9)) + circ(x - r * 0.3, y - r * 0.32, r * 0.2, "rgba(255,255,255,0.35)"); return l(40, 420, -30, 1.1, c.I(0.1)) + l(150, 330, 24, 0.9, c.I(0.13)) + l(800, 1040, 14, 1.25, c.I(0.1)) + l(930, 1020, 52, 0.9, c.I(0.12)) + l(890, 190, 150, 0.7, c.I(0.09)) + l(1500, 1060, -14, 1, c.I(0.07)) + l(1560, -40, 200, 0.9, c.I(0.07)) + l(10, 1060, 20, 1, c.I(0.09)) + o(70, 640, 46) + o(150, 690, 34) + o(1510, 200, 30); },
  /** كعوب كتب على رفّ. */
  books: (c) => { const row = (y, s) => { let x = -30, t = "", i = s; while (x < 1640) { const w = 44 + ((i * 29) % 46), h = 190 + ((i * 53) % 96), out = i % 9 === 4 && !(y === 300 && x > 260 && x < 1300); t += (out ? g(`rotate(9 ${x} ${y})`, rect(x + 26, y - h, w, h, 6, c.hotA(0.85))) : rect(x, y - h, w, h, 6, c.I(0.06 + ((i * 3) % 5) * 0.018)) + rect(x + 8, y - h + 30, w - 16, 7, 3, c.I(0.1)) + rect(x + 8, y - 44, w - 16, 7, 3, c.I(0.1))); x += w + (out ? 64 : 6); i++; } return t + rect(-20, y, 1660, 16, 0, c.I(0.15)); }; return row(300, 1) + row(640, 6) + row(980, 11); },
  /** ورقة إجابة: دوائر مظلّلة. */
  answers: (c) => range(11, (j) => c.T(-0 + 40, 60 + j * 90, String(j + 1), 30, 0.3) + range(4, (i) => { const on = (j * 5 + 2) % 4 === i; return ring(120 + i * 84, 60 + j * 90, 27, c.I(0.2), 3.5) + (on ? circ(120 + i * 84, 60 + j * 90, 20, j % 3 === 1 ? c.hotA(0.95) : c.I(0.3)) : ""); }) + range(4, (i) => ring(820 + i * 84 + 0, 60 + j * 90, 27, c.I(0.1), 3) + ((j * 3 + 1) % 4 === i ? circ(820 + i * 84, 60 + j * 90, 20, c.I(0.13)) : ""))),
  /** شبكة أشخاص. */
  graph: (c) => { const N = [[90, 160, 54], [330, 70, 30], [800, 150, 62], [40, 560, 40], [820, 560, 34], [130, 880, 64], [500, 950, 30], [830, 880, 52], [1080, 90, 34], [1330, 180, 26], [1530, 70, 46], [1130, 930, 40], [1460, 900, 58]], E = [[0, 1], [1, 2], [0, 3], [3, 5], [5, 6], [6, 7], [2, 4], [4, 7], [2, 8], [8, 9], [9, 10], [7, 11], [11, 12], [3, 1], [6, 11]]; return E.map(([a, b]) => line(`M${N[a][0]} ${N[a][1]}L${N[b][0]} ${N[b][1]}`, c.I(0.16), 4)).join("") + N.map(([x, y, r], i) => circ(x, y, r * 1.5, c.I(0.06)) + circ(x, y, r, i % 4 === 2 ? c.hotA(0.95) : c.I(0.14)) + circ(x, y - r * 0.2, r * 0.3, c.I(0.25)) + p(`M${x - r * 0.52} ${f(y + r * 0.6)}A${f(r * 0.52)} ${f(r * 0.46)} 0 0 1 ${f(x + r * 0.52)} ${f(y + r * 0.6)}Z`, c.I(0.25))).join(""); },
  /** طبقات متراصّة بمنظور مائل. */
  layers: (c, o = {}) => range(6, (i) => { const y = 860 - i * 128, a = 0.05 + i * 0.02; return p(`M${440 - 640} ${y}L440 ${y - 250}L${440 + 640} ${y}L440 ${y + 250}Z`, i === 4 && o.hot !== 0 ? c.hotA(0.35) : c.I(a)) + line(`M${440 - 640} ${y}L440 ${y + 250}L${440 + 640} ${y}`, c.I(0.18), 3); }),
  /** شريط سينما. */
  film: (c) => { const f1 = (x, y, r, n) => g(`translate(${x} ${y}) rotate(${r})`, rect(-900, -130, 2400, 260, 14, c.I(0.08)) + range(n, (i) => rect(-880 + i * 66, -116, 34, 26, 7, c.o.hole ?? c.I2(0.55)) + rect(-880 + i * 66, 90, 34, 26, 7, c.o.hole ?? c.I2(0.55))) + range(9, (i) => rect(-880 + i * 264, -76, 246, 152, 12, i % 4 === 1 ? c.hotA(0.75) : c.I(0.07)))); return f1(420, 190, -12, 36) + f1(420, 880, 8, 36); },
  /** ورود. */
  petals: (c) => { const fl = (x, y, r, a) => range(6, (i) => { const t = (i / 6) * 6.2832; return `<ellipse cx="${f(x + Math.cos(t) * r * 0.56)}" cy="${f(y + Math.sin(t) * r * 0.56)}" rx="${f(r * 0.5)}" ry="${f(r * 0.32)}" transform="rotate(${i * 60} ${f(x + Math.cos(t) * r * 0.56)} ${f(y + Math.sin(t) * r * 0.56)})" fill="${a}"/>`; }) + circ(x, y, r * 0.24, c.hotA(0.9)); return fl(70, 190, 190, c.I(0.12)) + fl(820, 830, 230, c.I(0.12)) + fl(30, 830, 150, c.I(0.09)) + fl(860, 130, 120, c.I(0.1)) + fl(1500, 90, 140, c.I(0.07)) + fl(1420, 940, 160, c.I(0.07)); },
  /** طريق سفر. */
  road: (c, o = {}) => { const m = "M-120 1010C120 760 60 600 300 480S820 420 860 220S1180 -60 1400 -60", hill = (y, a, k) => p(smooth(Array.from({ length: 9 }, (_, i) => [i * 220 - 80, y + Math.sin(i * 1.3 + k) * 70])) + "L1760 1020L-80 1020Z", c.I(a)); return hill(420, 0.045, 0) + hill(610, 0.055, 2) + hill(800, 0.065, 4) + line(m, c.o.road ?? c.I2(0.5), 150) + line(m, c.I(0.16), 158, 'opacity="0.25"') + line(m, c.hotA(1), 9, 'stroke-dasharray="44 40"') + (o.sun ? circ(140, 170, 96, c.hotA(0.9)) : ""); },
  ripple: (c, o = {}) => range(11, (i) => ring(o.x ?? 440, o.y ?? 480, 150 + i * 88, c.I(0.24 - i * 0.018), 26 - i * 1.6)),
  /** أقواس معمارية. */
  arches: (c, o = {}) => { const a = (x, w, t, k) => p(`M${x} 1010V${t + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w} ${t + w / 2}V1010Z`, k); return range(6, (i) => { const x = -60 + i * 300; return a(x, 264, 150 + (i % 2) * 70, c.I(0.055)) + a(x + 28, 208, 200 + (i % 2) * 70, c.I(0.06)) + a(x + 58, 148, 252 + (i % 2) * 70, i === 1 && o.hot ? c.hotA(0.7) : c.I(0.07)); }) + rect(-10, 60, 1620, 10, 0, c.I(0.1)) + range(28, (i) => p(`M${i * 60} 70L${i * 60 + 30} 104L${i * 60 + 60} 70Z`, c.I(0.08))); },
  /** خلايا جدول. */
  table: (c) => range(8, (i) => range(10, (j) => { const x = -30 + i * 212, y = 20 + j * 100, k = (i * 5 + j * 3) % 7; return rect(x, y, 196, 84, 14, c.I(0.045)) + rect(x + 22, y + 34, 60 + ((i * 31 + j * 17) % 90), 14, 7, k === 0 && !(y < 340 && x > 160 && x < 1300) ? c.hotA(0.8) : c.I(0.1)); })),
  /** مهامّ منجزة. */
  checks: (c) => range(7, (j) => range(2, (q) => { const x = [-30, 880][q], y = 40 + j * 140, on = (j + q) % 3 !== 2; return rect(x, y, 720, 112, 28, c.I(0.045)) + (on ? rect(x + 60, y + 30, 52, 52, 16, q ? c.I(0.2) : c.hotA(0.95)) + line(c.en ? `M${x + 98} ${y + 57}l-10 10l-20 -22` : `M${x + 74} ${y + 57}l10 10l20 -22`, c.o.tick ?? c.I2(0.85), 7) : `<rect x="${x + 62}" y="${y + 32}" width="48" height="48" rx="15" stroke="${c.I(0.25)}" stroke-width="4"/>`) + rect(x + 142, y + 48, 160 + ((j * 73) % 180), 16, 8, c.I(0.1)); })),
  /** لوحة مفاتيح. */
  keyboard: (c, o = {}) => { const L = [..."QWERTYUIOPASDFGHJKLZXCVBNM12345"]; return g("translate(-90 60) rotate(-7)", range(7, (j) => range(13, (i) => { const x = i * 140 + ((j * 46) % 120) - 60, y = j * 140, n = (i * 7 + j * 11) % L.length, h = (i === 1 && j === 1) || (i === 5 && j === 6) || (i === 11 && j === 2); return rect(x, y + 8, 122, 122, 26, c.I(0.045)) + rect(x, y, 122, 118, 26, h ? c.hotA(0.92) : c.I(0.07)) + (o.t === 0 ? "" : c.T(x + 61, y + 58, L[n], 40, h ? 0 : 0.2)); }))); },
  /** موجة صوت. */
  wave: (c, o = {}) => range(o.n ?? 58, (i) => { const h = 40 + Math.abs(Math.sin(i * 0.42) * Math.cos(i * 0.17 + 0.6)) * (o.h ?? 620) + c.R() * 40, on = i > 3 && i < (o.to ?? 14); return rect(i * 28 - 6, (o.y ?? 520) - h / 2, 14, h, 7, on ? c.hotA(0.95) : c.I(0.12)); }),
  /** حلوى وجواهر. */
  candy: (c, o = {}) => { const k = o.k ?? ["#ff4f9a", "#ffd23f", "#45d6ff", "#8b5cf6", "#5ee27a"], d = (x, y, s, i) => { const q = k[i % k.length], w = "rgba(255,255,255,0.35)", t = i % 4; return g(`translate(${x} ${y}) rotate(${(i * 23) % 40 - 20}) scale(${s})`, (t === 0 ? circ(0, 0, 60, q) + `<path d="M-60 0A60 60 0 0 1 0 -60A30 30 0 0 1 0 0A30 30 0 0 0 0 60A60 60 0 0 1 -60 0Z" fill="rgba(255,255,255,0.28)"/>` : t === 1 ? p("M0 -66L58 -30V34L0 66L-58 34V-30Z", q) + p("M0 -66L58 -30L0 0L-58 -30Z", w) : t === 2 ? rect(-56, -56, 112, 112, 34, q) + rect(-36, -40, 50, 18, 9, w) : p("M0 62C-70 10 -62 -58 -18 -54Q0 -52 0 -30Q0 -52 18 -54C62 -58 70 10 0 62Z", q) + circ(-26, -26, 10, w))); }; return [[70, 150, 1.5], [180, 40, 0.8], [40, 420, 1], [60, 760, 1.7], [170, 930, 1], [800, 120, 1.3], [880, 330, 0.75], [810, 860, 1.6], [940, 960, 0.9], [1180, 70, 0.8], [1500, 130, 1.2], [1420, 920, 1.2], [1180, 950, 0.7]].map(([x, y, s], i) => d(x, y, s, i)).join(""); },
  /** خطوط كنتور. */
  topo: (c, o = {}) => [[40, 260, 60], [840, 840, 70], [1500, 60, 40], [860, 60, 30]].map(([x, y, r], q) => { const b = blob(x, y, r, c.R, 0.24, 11, 0.8); return range(9, (i) => p(b(i * 40), i ? "none" : q < 2 && !o.flat ? c.hotA(0.85) : c.I(0.08), `stroke="${c.I(0.2 - i * 0.016)}" stroke-width="${i % 3 ? 2 : 4}"`)); }).join(""),
  sun: (c) => circ(440, 520, 330, c.I(0.07)) + range(28, (i) => { const a = (i / 28) * 6.2832; if (Math.cos(a) > 0.86) return ""; const r1 = 380 + (i % 2) * 30, r2 = r1 + 260 + (i % 3) * 70; return line(`M${f(440 + Math.cos(a) * r1)} ${f(520 + Math.sin(a) * r1)}L${f(440 + Math.cos(a) * r2)} ${f(520 + Math.sin(a) * r2)}`, i % 4 ? c.I(0.13) : c.hotA(0.9), 14); }),
  /** إطارات تنكمش. */
  shrink: (c) => range(9, (i) => `<rect x="${440 - 760 + i * 74}" y="${520 - 560 + i * 54}" width="${1520 - i * 148}" height="${1120 - i * 108}" rx="${90 - i * 6}" stroke="${i === 3 ? c.hotA(0.9) : c.I(0.07 + i * 0.012)}" stroke-width="${i === 3 ? 7 : 4}"/>`),
  /** بطاقات أسعار. */
  tags: (c) => { const t = (x, y, r, s, a) => g(`translate(${x} ${y}) rotate(${r}) scale(${s})`, p("M-150 -70H70L150 0L70 70H-150Q-172 70 -172 48V-48Q-172 -70 -150 -70Z", a) + circ(92, 0, 15, c.o.hole ?? c.I2(0.5)) + rect(-130, -22, 120, 16, 8, c.I(0.2)) + rect(-130, 12, 70, 16, 8, c.I(0.16))); return t(80, 190, -24, 1.3, c.I(0.11)) + t(830, 840, 18, 1.5, c.I(0.11)) + t(40, 800, 20, 1.1, c.hotA(0.85)) + t(880, 130, -14, 0.9, c.I(0.09)) + t(1470, 100, 12, 0.9, c.I(0.06)) + t(1400, 940, -16, 1, c.I(0.06)); },
  /** لبِنات قوس بناء. */
  bricks: (c) => range(13, (j) => range(12, (i) => rect(-60 + i * 152 + (j % 2) * 76, j * 78, 140, 66, 8, (i * 7 + j * 5) % 17 === 3 && (i < 6 || j < 3 || j > 9) ? c.hotA(0.75) : c.I(0.035 + ((i * 3 + j * 7) % 5) * 0.01)))),
  /** سنّ منشار وحلقات خشب. */
  wood: (c) => { const X = 80, Y = 520, b = blob(X, Y, 40, c.R, 0.12, 12); return range(18, (i) => p(b(i * 44), "none", `stroke="${c.I(0.15 - i * 0.005)}" stroke-width="${i % 4 ? 3 : 8}"`)) + range(40, (i) => { const a = (i / 40) * 6.2832, a2 = ((i + 0.72) / 40) * 6.2832; return p(`M${f(1000 + Math.cos(a) * 330)} ${f(1000 + Math.sin(a) * 330)}L${f(1000 + Math.cos(a) * 392)} ${f(1000 + Math.sin(a) * 392)}L${f(1000 + Math.cos(a2) * 330)} ${f(1000 + Math.sin(a2) * 330)}Z`, c.hotA(0.5)); }) + ring(1000, 1000, 318, c.hotA(0.5), 26); },
};
const alphaOf = (h, a) => `rgba(${[1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)).join(", ")}, ${a})`;
