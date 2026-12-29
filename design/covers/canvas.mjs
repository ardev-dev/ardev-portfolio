/**
 * يحوّل الأغلفة نفسها إلى لوحات Claude Design حيّة: نصّ يُحرَّر، وقطع تُحرَّك، وصفحة لكل مجموعة.
 *   node design/covers/canvas.mjs <مجلّد الخرج> <خريطة الصور assets.json>
 * خريطة الصور: { "/apps/x.webp": "/_blob/…" }. ما ليس فيها يُطبع ليُرفع أوّلًا.
 */
import fs from "node:fs";
import path from "node:path";
import { jobs } from "./build.mjs";
import { groups, pageIds } from "./pages.mjs";
const [out, mapFile] = process.argv.slice(2);
const map = JSON.parse(fs.readFileSync(mapFile, "utf8")), missing = new Set();
const url = (p) => map[p] ?? (missing.add(p), p);
const sheet = JSON.parse(fs.readFileSync(path.join(path.dirname(mapFile), "icons.json"), "utf8")); // أيقونات في لوحة واحدة: { list, cols }
const iconHtml = (p) => (st) => { const i = sheet.list.indexOf(p); return `<div style="${st}; overflow: hidden; position: relative; flex-shrink: 0"><img src="${url("icons-sheet.webp")}" alt="" style="position: absolute; left: ${-(i % sheet.cols) * 72}px; top: ${-Math.floor(i / sheet.cols) * 72}px; width: ${sheet.cols * 72}px; max-width: none; display: block"></div>`; };
const all = jobs([], ["ar", "en"], url, iconHtml);
if (missing.size) { console.log([...missing].join("\n")); process.exit(2); }
const by = Object.fromEntries(all.map((j) => [j.slug, j]));
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
const boards = {}, order = [], notes = {}, pages = [];
const FONTS = "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@500;700&amp;display=swap";
const BALOO = "https://fonts.googleapis.com/css2?family=Baloo+Bhaijaan+2:wght@800&amp;display=swap";
const COLS = 4, GX = 1680, GY = 1160;
for (const g of groups) {
  const list = all.filter((j) => j.lang === "ar" && g.names.includes(j.name)).sort((a, b) => g.names.indexOf(a.name) - g.names.indexOf(b.name));
  if (!list.length) continue;
  const page = pageIds[g.id] ?? g.id; pages.push({ id: page, name: g.title });
  const rows = Math.ceil(list.length / COLS);
  ["ar", "en"].forEach((lang, li) => {
    const y0 = li * (rows * GY + 420);
    notes[`${page}-${lang}`] = { kind: "title1", maxW: 3200, page, text: lang === "ar" ? `${g.title} — العربية` : `${g.en} — English`, x: 0, y: y0 - 240 };
    list.forEach((a, i) => {
      const j = by[`${a.base}-${lang}`], f = j.slug === "abber-ar" ? "Main.dc.html" : `${j.slug}.dc.html`;
      const title = lang === "ar" ? `${j.nameAr || j.name}` : j.name;
      boards[f] = { x: (i % COLS) * GX, y: y0 + Math.floor(i / COLS) * GY, w: 1600, h: 1000, title, page }; order.push(f);
      fs.writeFileSync(path.join(out, f), `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><title>${title}</title><script src="./support.js"></script></head>
<body><x-dc><helmet><link rel="stylesheet" href="${FONTS}">${j.html.includes("Baloo Bhaijaan 2") ? `<link rel="stylesheet" href="${BALOO}">` : ""}<style>body{margin:0}</style></helmet>
${j.html}
</x-dc><script type="text/x-dc" data-dc-script data-props='{"$preview": {"width": 1600, "height": 1000}}'>class Component extends DCLogic { renderVals() { return {}; } }</script></body></html>
`);
    });
  });
}
fs.writeFileSync(path.join(out, "canvas.json"), JSON.stringify({ v: 3, createdOnFiles: { v: 1, at: new Date().toISOString() }, title: "أغلفة المشاريع", launch: { view: "canvas" }, pages, boards, order, notes, designSystems: [] }));
console.log(`${order.length} لوحة في ${pages.length} صفحة`);
