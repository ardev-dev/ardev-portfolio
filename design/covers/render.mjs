/** يصيّر الأغلفة إلى WebP. ‏node design/covers/render.mjs [slug…] */
import { createRequire } from "node:module";
import { pathToFileURL, fileURLToPath } from "node:url";
import path from "node:path";
import fs from "node:fs";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const HERE = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC = path.join(HERE, "../../public");
export const local = (p) => pathToFileURL(p.startsWith("/") ? path.join(PUBLIC, p) : path.join(HERE, "src", p)).href;
export async function render(jobs, out, { workers = 4, scale = 2, css = "", done } = {}) {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ["--allow-file-access-from-files"] });
  const q = [...jobs];
  await Promise.all(
    Array.from({ length: Math.min(workers, q.length) }, async () => {
      const p = await b.newPage({ deviceScaleFactor: scale });
      for (let j; (j = q.shift()); ) {
        const f = path.join(out, `.${j.slug}.html`);
        fs.writeFileSync(f, `<!doctype html><meta charset="utf-8"><style>${css}body{margin:0}</style>${j.html}`);
        await p.setViewportSize({ width: j.w ?? 1600, height: j.h ?? 1000 });
        await p.goto(pathToFileURL(f).href, { waitUntil: "load" });
        const bad = await p.evaluate(async () => { await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); return [...document.images].filter((i) => !i.naturalWidth).map((i) => i.src); });
        if (bad.length) console.error("صورة مفقودة", j.slug, bad);
        await p.screenshot({ path: path.join(out, `${j.slug}.png`) });
        await done?.(j, path.join(out, `${j.slug}.png`));
        fs.unlinkSync(f);
      }
    })
  );
  await b.close();
}
