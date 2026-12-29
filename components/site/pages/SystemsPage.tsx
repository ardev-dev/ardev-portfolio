"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { catalog, catalogStats, type Work, type WorkGroup } from "@/lib/data";
import { Shell } from "@/components/site/pages/Shell";
import { Em } from "@/components/site/Em";
import { useDeck } from "@/components/site/DeckContext";
import { brandOf, Logo, type Brand } from "@/components/site/work/brand";
import { Mockup } from "@/components/site/work/Mockup";
import { ProjectCover } from "@/components/site/work/ProjectCover";
import { projectCover } from "@/lib/covers";
import { useLang } from "@/components/LanguageProvider";
import { cn } from "@/lib/utils";

/** مدّة الشريحة الواحدة عند التشغيل التلقائي. */
const SLIDE_MS = 6000;
const EASE = "cubic-bezier(0.22,1,0.36,1)";

type Slide = { work: Work; group: WorkGroup; brand: Brand; n: number };

/**
 * ترتيب العرض بالأفضلية لا بالمجال.
 *
 * الأوائل قائمة صريحة: المنتجات التي في الإنتاج ثم أقوى الأعمال. وما بعدها يُرتَّب
 * آلياً بما يُرى منه: اللقطات الحقيقية أوّلاً، فلقطة الموقع، فالشعار الحقيقي،
 * فالمخطّط، فالبانر — والأحدث قبل الأقدم. فإضافة لقطات لمشروعٍ ترفعه تلقائياً.
 */
const PRIORITY = [
  // عائلات المنتجات في الإنتاج: المنتج ثم أدواته الملاصقة له (الإدارة، الساعة، الموقع، المدوّنة).
  "Abber", "Abber Admin", "Abber Watch", "Abber Web",
  "Wisal", "Wisal Admin", "Wisal Web",
  "Azbah", "Azbah Admin", "Azbah Web",
  "Manam",
  "Building Planner",
  "Maskani", "Maskani Admin",
  // ثم أقوى الأعمال وأجملها تصميماً.
  "Sweetra", "MikroTik Manager Pro",
  "Faheem", "Linkati", "Moqawlat", "Etimad Tenders", "Payment gateways", "DBCargo",
  "AppProof", "AppProof Web", "Somow", "Kushak",
  "TicTacTonz", "WhatsApp Stickers", "ardev.dev", "Portfolio 2023", "Shipperit",
  "Wasselak", "Wasselak Captain", "Wasselak Business", "Wasselak Employee", "Wasselak Admin", "Wasselak Core",
  "Wasla", "Jumal", "Lumi",
  "FactForge",
  "TruckGo", "TruckGo Driver", "TruckGo Web", "TruckGo AI",
  "HyperPay Flutter",
  "solar_community_icons", "video_compressor_plus", "flutter_websocket_manager", "shared_utils", "voice_call_core",
  "Hue Mixer", "Alminshar", "Oxfile", "CutReact",
];

/** ما يُعرض في آخر الشريط بعد كل شيء، بطلب المالك. */
const LAST = ["Abber Blog", "Django Blog"];

function rank(work: Work, brand: Brand, order: number) {
  const listed = PRIORITY.indexOf(work.name);
  if (listed >= 0) return listed;
  const last = LAST.indexOf(work.name);
  if (last >= 0) return 1e9 + last;
  const tier = work.shots?.length ? 0 : work.cover ? 1 : work.icon ? 2 : brand.scene !== "banner" ? 3 : 4;
  const year = Number(work.year.match(/\d{4}/g)?.pop() ?? 0);
  // الطبقة أوّلاً، ثم الأحدث، ثم ترتيب الفهرس حسماً للتعادل.
  return 100 + tier * 10000 + (3000 - year) * 100 + order / 100;
}

/**
 * عرض الأعمال: كل المشاريع في نافذة واحدة.
 *
 * كانت الصفحة فهرساً نصّياً طويلاً يُمرَّر؛ صارت نافذة تعرض مشروعاً واحداً في
 * كل مرّة بتصميمه، وتحتها شريط يضمّ كل المشاريع للقفز إلى أيٍّ منها.
 *
 * لكل مشروع غلاف مُصمَّم بلغة الزائر (design/covers ← public/covers)، يملأ نصف النافذة.
 *
 * ⚠️ **لا واجهة مُتخيَّلة.** المُصمَّم في الغلاف أرضيته وعالَمه وجملته؛ أمّا الشاشات فلقطات
 * حقيقية كما هي. ومشروعٌ أُضيف بلا غلاف يعرض لقطاته، ثم بانر هويته إن لم تكن له لقطات —
 * لا شاشةً نموذجية قد توحي بأنّ التطبيق نفسه وهميّ. التفصيل في components/site/work/Mockup.tsx.
 */
export function SystemsPage() {
  const { t, lang } = useLang();
  const { pages, index } = useDeck();
  const reduce = useReducedMotion();
  const rtl = lang === "ar";

  const slides = useMemo<Slide[]>(
    () =>
      catalog
        .flatMap((group) => group.items.map((work) => ({ work, group, brand: brandOf(work, group.id) })))
        .map((s, order) => ({ ...s, r: rank(s.work, s.brand, order) }))
        .sort((a, b) => a.r - b.r)
        .map(({ r: _r, ...s }, n) => ({ ...s, n })),
    []
  );
  const total = slides.length;

  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hover, setHover] = useState(false);
  const active = pages[index]?.id === "work";
  const cur = slides[i]!;
  const cover = projectCover(cur.work.name, lang);

  const go = useCallback((next: number) => setI(((next % total) + total) % total), [total]);
  const step = useCallback((d: number) => setI((c) => (((c + d) % total) + total) % total), [total]);

  // رابط مباشر إلى مشروع بعينه: ‎/?project=maskani#work
  useEffect(() => {
    const q = new URLSearchParams(location.search).get("project")?.toLowerCase();
    if (!q) return;
    const hit = slides.find((s) => s.work.name.toLowerCase().startsWith(q));
    if (hit) setI(hit.n);
  }, [slides]);

  // غلافا المشروعين المجاورين يُحمَّلان سلفاً، فالانتقال إليهما بلا انتظار.
  useEffect(() => {
    if (!active) return;
    for (const d of [1, -1]) {
      const c = projectCover(slides[(i + d + total) % total]!.work.name, lang);
      if (c) new Image().src = c.src;
    }
  }, [active, i, lang, slides, total]);

  // الأسهم الأفقية للعرض؛ الرأسية تبقى لقلب صفحات الموقع (Deck).
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(rtl ? -1 : 1);
      else if (e.key === "ArrowLeft") step(rtl ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, rtl, step]);

  // السحب الأفقي على النافذة. السحب الرأسي يبقى للموقع.
  const touch = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    const p = e.touches[0];
    if (p) touch.current = { x: p.clientX, y: p.clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const t0 = touch.current;
    touch.current = null;
    const p = e.changedTouches[0];
    if (!t0 || !p) return;
    const dx = p.clientX - t0.x;
    const dy = p.clientY - t0.y;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
    // السحب نحو بداية السطر = التالي (يسار في LTR، يمين في RTL).
    step((dx < 0) !== rtl ? 1 : -1);
  };

  // يُبقي زرّ المشروع النشط ظاهراً في الشريط دون تمرير الصفحة نفسها.
  const rail = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // ⚠️ **مؤجَّل إلى الإطار التالي.** اتجاه الصفحة (dir على <html>) يضبطه مزوّد اللغة
    // في أثرٍ يعمل **بعد** آثار أبنائه. فلو حسبنا الموضع هنا مباشرةً عند تبديل اللغة
    // لحسبناه والتخطيط ما زال بالاتجاه القديم، ثم ينقلب الاتجاه فيعود الشريط إلى أوّله.
    const id = requestAnimationFrame(() => {
      const box = rail.current;
      const chip = box?.querySelector<HTMLElement>(`[data-chip="${i}"]`);
      if (!box || !chip) return;
      // بالفرق بين مركزَي الزرّ والشريط على الشاشة — يصحّ في الاتجاهين (scrollLeft سالب في RTL).
      const c = chip.getBoundingClientRect();
      const b = box.getBoundingClientRect();
      box.scrollBy({ left: c.left + c.width / 2 - (b.left + b.width / 2), behavior: reduce ? "auto" : "smooth" });
    });
    return () => cancelAnimationFrame(id);
  }, [i, reduce, rtl]);

  const running = active && playing && !hover && !reduce;
  const name = (w: Work) => (rtl && w.nameAr ? w.nameAr : w.name);
  const Prev = rtl ? ArrowRight : ArrowLeft;
  const Next = rtl ? ArrowLeft : ArrowRight;

  return (
    <Shell wide className="!justify-start gap-5 lg:!justify-center">
      <header className="anim flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <h2 className="font-display text-display text-ink">
          {t({ en: "Everything", ar: "كل ما" })} <Em>{t({ en: "shipped", ar: "بنيتُه" })}</Em>
        </h2>
        <dl className="flex flex-wrap gap-x-7 gap-y-1">
          {catalogStats.map((s) => (
            <div key={s.label.en} className="flex items-baseline gap-1.5">
              <dt className="font-display text-[15px] font-semibold text-ink">
                <span dir="ltr">{s.value}</span>
              </dt>
              <dd className="text-[11px] uppercase tracking-wider text-fg-muted">{t(s.label)}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div
        className="anim window relative overflow-hidden rounded-3xl"
        style={{ "--d": "0.08s" } as React.CSSProperties}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        role="region"
        aria-roledescription={t({ en: "slideshow", ar: "عرض شرائح" })}
        aria-label={t({ en: "All projects", ar: "كل المشاريع" })}
      >
        {/* شريط النافذة: أين أنت، وأزرار التحكّم */}
        <div className="window-bar flex items-center gap-3 px-4 py-2.5">
          <span className="hidden gap-1.5 sm:flex" aria-hidden>
            <i className="h-2 w-2 rounded-full bg-white/25" />
            <i className="h-2 w-2 rounded-full bg-white/25" />
            <i className="h-2 w-2 rounded-full bg-white/25" />
          </span>
          <p className="min-w-0 flex-1 truncate text-[12.5px] text-fg-muted sm:text-center">
            <span className="text-ink">{t(cur.group.title)}</span>
            <span className="mx-2 text-fg-faint">·</span>
            <span className="font-mono text-[11px]" dir="ltr">
              {String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
          </p>
          <div className="flex items-center gap-1.5">
            <CtrlButton label={t({ en: "Previous project", ar: "المشروع السابق" })} onClick={() => step(-1)}>
              <Prev size={14} />
            </CtrlButton>
            <CtrlButton
              label={playing ? t({ en: "Pause", ar: "إيقاف مؤقّت" }) : t({ en: "Play", ar: "تشغيل" })}
              onClick={() => setPlaying((p) => !p)}
            >
              {playing ? <Pause size={13} /> : <Play size={13} />}
            </CtrlButton>
            <CtrlButton label={t({ en: "Next project", ar: "المشروع التالي" })} onClick={() => step(1)}>
              <Next size={14} />
            </CtrlButton>
          </div>
        </div>

        {/* الشريحة */}
        {/*
          عمود الغلاف بنسبة 16:10 من ارتفاعه ما وسعته النافذة: فالغلاف يظهر كاملاً على الشاشات
          المعتادة، ولا يُقصّ منه إلا القليل على القصيرة جداً أو العالية جداً.
        */}
        <div
          className="grid grid-cols-[minmax(0,1fr)] items-stretch lg:grid-cols-[minmax(0,1fr)_clamp(50%,calc(var(--stage)*1.6),64%)]"
          style={{ "--stage": "clamp(340px, calc(100dvh - 29rem), 600px)" } as React.CSSProperties}
        >
          <div
            key={`info-${i}`}
            className="order-2 flex min-w-0 flex-col justify-center px-6 py-6 [container-type:inline-size] sm:px-9 lg:order-1 lg:py-8"
            style={reduce ? undefined : { animation: `rise-in 0.6s ${EASE} both` }}
          >
            <div className="flex items-center gap-3.5">
              {/* الشعار في الغلاف بجوار الاسم، فلا يتكرّر هنا. */}
              {!cover && <Logo work={cur.work} brand={cur.brand} size={52} className="shadow-lift" />}
              <div className="min-w-0">
                <h3 className="truncate font-display text-h2 text-ink">{name(cur.work)}</h3>
                <p className="mt-0.5 font-mono text-[11px] text-fg-faint" dir="ltr">
                  {rtl ? cur.work.year.replace("Now", "الآن") : cur.work.year}
                </p>
              </div>
            </div>

            {/* سطر التعريف: دائماً سطر واحد. */}
            <p className="mt-4 max-w-md truncate text-[13px] text-fg-muted">{t(cur.work.kind)}</p>

            {/*
              الوصف: أربعة أسطر بالضبط على الشاشات العريضة (النصّ مكتوب بطول يملؤها)، وستّة على الهاتف
              حيث العمود أضيق. الارتفاع الأدنى مع القصّ يثبّتان الصندوق فلا تتفاوت الشرائح.

              ⚠️ العرض بوحدة em (29.87em = 448px عند 15px) والخطّ يتبع عرض العمود (cqw): فإذا ضاق
              العمود صغر الخطّ والعرض معاً وبقيت مواضع انكسار الأسطر كما هي. لو ثُبّت الخطّ على 15px
              لصار النصّ خمسة أسطر على شاشة 1024 وقُصّ آخره.
            */}
            <p className="mt-3 line-clamp-6 min-h-[9.75em] max-w-[29.87em] text-[15px] leading-relaxed text-fg lg:line-clamp-4 lg:min-h-[6.5em] lg:text-[clamp(12px,3.348cqw,15px)]">
              {t(cur.work.about ?? cur.work.kind)}
            </p>

            {/* صفّ واحد من التقنيات بارتفاع ثابت. */}
            <div className="mt-5 flex h-[26px] flex-wrap gap-1.5 overflow-hidden">
              {cur.work.stack.map((s) => (
                <span key={s} className="glass rounded-lg px-2.5 py-1 font-mono text-[11px] text-fg-muted" dir="ltr">
                  {s}
                </span>
              ))}
            </div>

            {/* مكان الرابط محجوز حتى لو لم يوجد، كي لا يتغيّر ارتفاع اللوحة بين شريحة وأخرى. */}
            <div className="mt-6 h-6">
            {cur.work.href && (
              <a
                href={cur.work.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex w-fit items-center gap-1 border-b border-white/15 pb-0.5 text-sm text-ink transition-colors hover:border-white/60"
              >
                {t({ en: "Open", ar: "افتحه" })}
                <ArrowUpRight
                  size={13}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            )}
            </div>
          </div>

          <div
            key={`stage-${i}`}
            className={cn(
              "relative order-1 min-w-0 lg:order-2",
              cover
                ? "aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[var(--stage)]"
                : "h-[clamp(250px,42dvh,380px)] px-5 pt-6 sm:px-8 lg:h-[var(--stage)] lg:py-7"
            )}
            style={reduce ? undefined : { animation: "blur-in 0.65s ease both" }}
          >
            {cover ? (
              <ProjectCover cover={cover} eager={active} />
            ) : (
              <Stage work={cur.work} brand={cur.brand} title={name(cur.work)} ar={rtl} group={t(cur.group.title)} />
            )}
          </div>
        </div>

        {/* تقدّم الشريحة — انتهاؤه هو ما ينقل إلى التالية */}
        <div className="h-[2px] bg-white/[0.06]" aria-hidden>
          {running && (
            <div
              key={i}
              onAnimationEnd={() => step(1)}
              className="h-full bg-white/60"
              style={{
                transformOrigin: rtl ? "right" : "left",
                animation: `show-progress ${SLIDE_MS}ms linear both`,
              }}
            />
          )}
        </div>
      </div>

      {/* الشريط: كل المشاريع بترتيب العرض، بلا فواصل — المجال يظهر في شريط النافذة. */}
      <nav
        className="anim relative"
        style={{ "--d": "0.16s" } as React.CSSProperties}
        aria-label={t({ en: "Projects", ar: "المشاريع" })}
      >
        <div ref={rail} className="mask-fade-x flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {slides.map((s) => {
            const on = s.n === i;
            return (
              <button
                key={s.work.name}
                data-chip={s.n}
                onClick={() => go(s.n)}
                aria-current={on ? "true" : undefined}
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-[12.5px] transition-colors",
                  on
                    ? "border-white/35 bg-white/[0.14] text-ink"
                    : "border-white/[0.09] bg-white/[0.03] text-fg-muted hover:border-white/20 hover:text-ink"
                )}
              >
                <Logo work={s.work} brand={s.brand} size={18} />
                <span className="whitespace-nowrap">{name(s.work)}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </Shell>
  );
}

function CtrlButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      className="glass grid h-8 w-8 place-items-center rounded-full text-fg transition-all hover:scale-105 hover:text-ink"
    >
      {children}
    </button>
  );
}

/** منصّة العرض لمشروعٍ لم يُصمَّم غلافه بعد: لقطات التطبيق، أو لقطة الموقع، أو بانر المنتج لمن لا لقطات له. */
function Stage({ work, brand, title, ar, group }: { work: Work; brand: Brand; title: string; ar: boolean; group: string }) {
  if (work.shots?.length) return <Shots shots={work.shots} title={title} watch={work.device === "watch"} />;
  if (work.cover) return <Cover src={work.cover} title={title} host={work.href?.replace(/^https?:\/\//, "")} />;
  return <Mockup work={work} brand={brand} name={title} ar={ar} group={group} />;
}

function Shots({ shots, title, watch }: { shots: string[]; title: string; watch?: boolean }) {
  const three = shots.slice(0, 3);
  const fan = three.length === 3;
  return (
    <div className="flex h-full items-center justify-center" dir="ltr">
      {three.map((src, k) => {
        // في المروحة: الوسطى أكبر وفي المقدّمة، والجانبيتان مائلتان قليلاً نحو الخارج.
        const mid = !fan || k === 1;
        return (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={src}
            src={src}
            alt={`${title} — ${k + 1}`}
            className={cn(
              "w-auto rounded-[18px] border border-white/15 bg-black/40 object-contain shadow-lift sm:rounded-[22px]",
              // شاشة الساعة شبه مربّعة: بارتفاع الهاتف تتجاوز عرض النافذة، فتُصغَّر.
              watch ? (mid ? "z-10 h-[58%]" : "h-[46%]") : mid ? "z-10 h-full" : "h-[82%]",
              !fan && k > 0 && "ms-4",
              fan && k === 0 && (watch ? "-me-10 -rotate-[5deg]" : "-me-12 -rotate-[5deg] sm:-me-8"),
              fan && k === 2 && (watch ? "-ms-10 rotate-[5deg]" : "-ms-12 rotate-[5deg] sm:-ms-8")
            )}
          />
        );
      })}
    </div>
  );
}

function Cover({ src, title, host }: { src: string; title: string; host?: string }) {
  return (
    <div className="grid h-full place-items-center">
      <div className="window flex max-h-full w-full max-w-[640px] flex-col overflow-hidden rounded-xl">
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
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={title} className="min-h-0 w-full flex-1 object-cover object-top" />
      </div>
    </div>
  );
}
