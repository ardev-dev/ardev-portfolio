"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";
import { Shell } from "@/components/site/pages/Shell";
import { ProjectCover } from "@/components/site/work/ProjectCover";
import { projectCover } from "@/lib/covers";
import { useLang } from "@/components/LanguageProvider";
import { cn } from "@/lib/utils";

function Phones({ shots, name }: { shots: string[]; name: string }) {
  return (
    <div className="flex items-center justify-center gap-2 sm:gap-4">
      {shots.slice(0, 3).map((s, i) => (
        <div key={s} className={cn("anim", cn(
            "w-[33%] max-w-[170px] shrink-0 lg:max-w-[190px]",
            i === 1 && "z-10 -mx-2 w-[36%] max-w-[185px] lg:max-w-[205px]",
          ))} style={{ "--d": "0.15s" } as React.CSSProperties}>
          <div className="overflow-hidden rounded-[26px] border border-white/20 bg-black/60 p-[5px] shadow-lift backdrop-blur-xl">
            <Image
              src={s}
              alt={`${name} — app screen ${i + 1}`}
              width={626}
              height={1354}
              sizes="210px"
              priority={i === 0}
              className="h-auto w-full rounded-[17px]"
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function BrowserShot({ src, alt, host }: { src: string; alt: string; host?: string }) {
  return (
    <div  className="anim window overflow-hidden rounded-xl" style={{ "--d": "0.15s" } as React.CSSProperties}>
      <div className="window-bar flex items-center gap-1.5 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-white/25" />
        <span className="h-2 w-2 rounded-full bg-white/25" />
        <span className="h-2 w-2 rounded-full bg-white/25" />
        {host && (
          <span className="mx-auto font-mono text-[11px] text-fg-faint" dir="ltr">
            {host}
          </span>
        )}
      </div>
      <div className="relative aspect-[16/10]">
        <Image src={src} alt={alt} fill sizes="(max-width: 1024px) 100vw, 640px" className="object-cover object-top" />
      </div>
    </div>
  );
}

export function ProjectPage({ p, index, total }: { p: Project; index: number; total: number }) {
  const { t, lang } = useLang();
  const cover = projectCover(p.name, lang);
  const title = lang === "ar" && p.nameAr ? p.nameAr : p.name;

  return (
    <Shell wide={!!cover}>
      <div
        className={cn(
          "grid items-center gap-10",
          cover ? "lg:grid-cols-[minmax(0,0.68fr)_minmax(0,1fr)] lg:gap-14" : "md:grid-cols-[1fr_1.05fr] md:gap-10 lg:gap-16"
        )}
      >
        <div  className="anim " style={{ "--d": "0s" } as React.CSSProperties}>
          {/* الترتيب يتبع اتجاه الصفحة: الرقم أوّلاً في القراءة، ثم السنة. */}
          <div className="flex items-center gap-3 font-mono text-[11px] text-fg-faint">
            <span dir="ltr">
              {String(index).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <span className="h-px w-8 bg-white/15" />
            <span dir="ltr">{lang === "ar" ? p.year.replace("Now", "الآن") : p.year}</span>
          </div>

          <div className="mt-6 flex items-center gap-3.5">
            {p.icon && !cover && (
              <Image
                src={p.icon}
                alt=""
                width={52}
                height={52}
                className="rounded-[14px] border border-white/15 shadow-lift"
              />
            )}
            <div>
              <h2 className="font-display text-display text-ink">{title}</h2>
              <p className="mt-0.5 text-[13px] text-fg-muted">{t(p.kind)}</p>
            </div>
          </div>

          <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-fg">{t(p.blurb)}</p>

          {p.metrics && (
            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
              {p.metrics.map((m) => (
                <div key={m.label.en}>
                  <dt className="font-display text-xl font-semibold text-ink">
                    <span dir="ltr">{m.value}</span>
                  </dt>
                  <dd className="mt-0.5 text-[11px] uppercase tracking-wider text-fg-muted">{t(m.label)}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-8 flex flex-wrap gap-1.5">
            {p.tags.map((tag) => (
              <span
                key={tag}
                className="glass rounded-lg px-2.5 py-1 font-mono text-[11px] text-fg-muted"
                dir="ltr"
              >
                {tag}
              </span>
            ))}
          </div>

          {p.links.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-5">
              {p.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1 border-b border-white/15 pb-0.5 text-sm text-ink transition-colors hover:border-white/60"
                >
                  {t(l.label)}
                  {/* السهم علامة "رابط خارجي" عالميّة — لا يُعكس في RTL. */}
                  <ArrowUpRight
                    size={13}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              ))}
            </div>
          )}
        </div>

        <div className={cn("min-w-0", cover && "max-lg:order-first")}>
          {cover ? (
            <div
              className="anim relative aspect-[16/10] overflow-hidden rounded-[22px] shadow-lift ring-1 ring-white/10 sm:rounded-[30px]"
              style={{ "--d": "0.12s" } as React.CSSProperties}
            >
              <ProjectCover cover={cover} eager={index === 1} />
            </div>
          ) : p.shots && !(p.heroWeb && p.cover) ? <Phones shots={p.shots} name={title} /> : p.cover ? (
            <BrowserShot
              src={p.cover}
              alt={title}
              host={(p.links.find((l) => !/apple\.com|google\.com/.test(l.href)) ?? p.links[0])?.href.replace(/^https?:\/\//, "").replace(/\/$/, "")}
            />
          ) : (
            <div className="card grid aspect-[16/10] place-items-center rounded-xl">
              <span className="font-serif text-5xl italic text-fg-faint">{p.name}</span>
            </div>
          )}
        </div>
      </div>
    </Shell>
  );
}
