import type { ProjectCover as CoverData } from "@/lib/covers";

/**
 * غلاف المشروع، يملأ حاويته (التي يلزم أن تكون relative).
 *
 * الأصل 16:10. فإن خالفته الحاوية قُصّ من جهة الأجهزة لا من جهة النصّ.
 */
export function ProjectCover({ cover, eager }: { cover: CoverData; eager?: boolean }) {
  return (
    <div className="absolute inset-0" style={{ background: cover.bg }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={cover.src}
        alt={cover.alt}
        width={1600}
        height={1000}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        className="h-full w-full object-cover"
        style={{ objectPosition: cover.position }}
      />
    </div>
  );
}
