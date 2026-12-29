/**
 * يبني الأغلفة: كل قرار في covers.mjs ← HTML ← صورة WebP في public/covers، مرّة بالعربية ومرّة بالإنجليزية.
 *
 *   node design/covers/build.mjs                 كل المشاريع باللغتين
 *   node design/covers/build.mjs abber wisal     مشاريع بعينها
 *   … --draft [--ar|--en]                        مسوّدات بنصف الدقّة في .draft لمراجعة التكوين
 *
 * يحتاج playwright (وChromium)؛ وsharp مرفقة بـ Next.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { covers, noIsland, slugOf } from "./covers.mjs";
import { compose } from "./compose.mjs";
import { render, local } from "./render.mjs";
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(HERE, "../..");
const json = (f) => JSON.parse(fs.readFileSync(path.join(HERE, f), "utf8"));
const catalog = json("catalog.json"), rects = json("rects.json");

/** مقاس WebP من ترويسته. */
export function size(file) {
  const b = fs.readFileSync(file), t = b.toString("latin1", 12, 16);
  if (t === "VP8X") return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (t === "VP8L") { const v = b.readUInt32LE(21); return [1 + (v & 0x3fff), 1 + ((v >> 14) & 0x3fff)]; }
  return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
}
const file = (p) => (p.startsWith("/") ? path.join(ROOT, "public", p) : path.join(HERE, "src", p));

export function jobs(only = [], langs = ["ar", "en"], url = local, iconHtml) {
  return covers.map((o) => ({ ...o, slug: slugOf(o.n) })).filter((o) => !only.length || only.includes(o.slug)).flatMap((o) => {
    const w = catalog[o.n];
    if (!w) throw new Error(`ليس في الفهرس: ${o.n}`);
    const icon = o.icon ?? w.icon;
    return langs.map((lang) => {
    const src = (Array.isArray(o.s) ? o.s : o.s?.[lang]) ?? (w.shots?.length ? w.shots : w.cover ? [w.cover] : []);
    const lifts = (o.lifts ?? []).map((l) => {
      const at = src[l.s ?? l.i ?? 0];
      if (typeof l.r === "number" && !rects[at]?.r[l.r]) throw new Error(`لا مستطيل ${l.r} في ${at}`);
      return { ...l, r: typeof l.r === "number" ? rects[at].r[l.r] : l.r };
    });
      const shots = src.map((p) => { const [a, b] = size(file(p)); return { src: url(p), w: a, h: b, island: b / a > 1.7 && !noIsland.test(p), alt: "" }; });
      if (shots[0]) shots[0].alt = lang === "ar" ? `لقطة من ${w.nameAr || o.n}` : `Screenshot of ${o.n}`;
      return { slug: `${o.slug}-${lang}`, base: o.slug, lang, name: o.n, nameAr: w.nameAr, src, icon, html: compose({ ...o, lifts, name: o.n, nameAr: w.nameAr }, shots, iconHtml ? { html: iconHtml(icon), big: o.lay === "badge" ? url(icon) : undefined } : { src: url(icon) }, lang) };
    });
  });
}

const face = (w, k, range) => `@font-face{font-family:'IBM Plex Sans Arabic';font-weight:${w};src:url('${pathToFileURL(path.join(HERE, `fonts/plex-${k}-${w}.woff2`)).href}');unicode-range:${range}}`;
export const fontCss = [500, 700].map((w) => face(w, "arabic", "U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF,U+200C-200F") + face(w, "latin", "U+0000-00FF,U+2000-200B,U+2010-206F,U+20AC,U+2122")).join("") +
  `@font-face{font-family:'Baloo Bhaijaan 2';font-weight:400 800;src:url('${pathToFileURL(path.join(HERE, "fonts/baloo-bhaijaan-2.woff2")).href}')}`; // خطّ سويترا، من مستودعها (OFL)

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { default: sharp } = await import("sharp");
  const args = process.argv.slice(2), has = (f) => args.includes(f), draft = has("--draft");
  const tmp = path.join(HERE, ".out"), dst = draft ? path.join(HERE, ".draft") : path.join(ROOT, "public/covers");
  fs.mkdirSync(dst, { recursive: true });
  const list = jobs(args.filter((a) => !a.startsWith("--")), has("--ar") ? ["ar"] : has("--en") ? ["en"] : ["ar", "en"]);
  const t = Date.now();
  await render(list, tmp, {
    css: fontCss, scale: draft ? 1 : 2,
    done: async (j, png) => {
      const im = sharp(png);
      await (draft ? im : im.resize(1600, 1000, { kernel: "lanczos3" })).webp({ quality: 84, effort: 5, smartSubsample: true }).toFile(path.join(dst, `${j.slug}.webp`));
      fs.unlinkSync(png);
    },
  });
  if (!draft) {
    // ما يحتاجه الموقع: أيّ المشاريع له غلاف، وأرضيته قبل أن تُحمَّل الصورة، وجملته نصّاً بديلاً.
    const mf = path.join(ROOT, "lib/covers.json");
    const all = Object.fromEntries(covers.map((o) => [slugOf(o.n), {
      bg: Array.isArray(o.g) ? `linear-gradient(180deg, ${o.g.map((c, i) => `${c} ${o.stops?.[i] ?? Math.round((i * 100) / (o.g.length - 1))}%`).join(", ")})` : o.g,
      ...(o.lay === "web" || o.lay === "tri" ? { top: true } : {}),
      ar: `${o.ar[0]} ${o.ar[1]}`, en: `${o.en[0]} ${o.en[1]}`,
    }]));
    fs.writeFileSync(mf, JSON.stringify(all, null, 1) + "\n");
  }
  console.log(`✓ ${list.length} — ${Math.round((Date.now() - t) / 1000)}s`);
}
