import manifest from "@/lib/covers.json";
import type { Lang } from "@/components/LanguageProvider";

type Entry = { bg: string; top?: boolean; ar: string; en: string };
const entries = manifest as Record<string, Entry>;

export type ProjectCover = {
  src: string;
  /** أرضية الغلاف: تملأ المكان قبل وصول الصورة، فلا ومضة سوداء بين مشروعين. */
  bg: string;
  /** جهة النصّ في الغلاف: تُحفظ عند القصّ، ويُقصّ ما يقابلها. */
  position: string;
  alt: string;
};

/**
 * غلاف المشروع باسمه في الفهرس. الصور و`covers.json` يولّدهما `design/covers/build.mjs`.
 * يُرجع undefined لمشروعٍ أُضيف ولم يُصمَّم غلافه بعد، فيعرض الموقع لقطاته كما كان.
 */
export function projectCover(name: string, lang: Lang): ProjectCover | undefined {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const c = entries[slug];
  if (!c) return undefined;
  return {
    src: `/covers/${slug}-${lang}.webp`,
    bg: c.bg,
    position: c.top ? "center top" : lang === "ar" ? "right center" : "left center",
    alt: `${name} — ${c[lang]}`,
  };
}
