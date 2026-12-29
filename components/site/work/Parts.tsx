"use client";

import {
  Bike, BookMarked, BrainCircuit, Globe, History, Newspaper, RefreshCw, Server, ShieldCheck, Smartphone, Store,
  Users, Watch,
  type LucideIcon,
} from "lucide-react";
import type { L, Part, PartType } from "@/lib/data";
import { useLang } from "@/components/LanguageProvider";

/** التسمية الافتراضية لكل نوع ورمزه. يُخالَف الاسم بـ `label` في lib/data.ts. */
const TYPES: Record<PartType, { label: L; Icon: LucideIcon }> = {
  app: { label: { en: "App", ar: "التطبيق" }, Icon: Smartphone },
  admin: { label: { en: "Admin", ar: "الإدارة" }, Icon: ShieldCheck },
  web: { label: { en: "Website", ar: "الموقع" }, Icon: Globe },
  watch: { label: { en: "Watch", ar: "الساعة" }, Icon: Watch },
  blog: { label: { en: "Blog", ar: "المدوّنة" }, Icon: Newspaper },
  backend: { label: { en: "Backend", ar: "الخلفية" }, Icon: Server },
  driver: { label: { en: "Captain", ar: "المندوب" }, Icon: Bike },
  store: { label: { en: "Business", ar: "المنشأة" }, Icon: Store },
  staff: { label: { en: "Staff", ar: "الموظّف" }, Icon: Users },
  ai: { label: { en: "ML", ar: "الذكاء" }, Icon: BrainCircuit },
  studio: { label: { en: "Studio", ar: "الاستوديو" }, Icon: BookMarked },
  legacy: { label: { en: "First gen", ar: "الجيل الأول" }, Icon: History },
  rebuild: { label: { en: "Rebuild", ar: "إعادة البناء" }, Icon: RefreshCw },
};

/**
 * مكوّنات المنتج الواحد في صفّ أيقونات: التطبيق والإدارة والموقع والساعة…
 *
 * مكوّنات المنتج تتشارك شعاراً واحداً غالباً، فالشعار وحده لا يفرّق بينها؛ لذلك
 * على كلّ أيقونة شارة صغيرة برمز نوعها، وتحتها اسمه.
 */
export function Parts({ parts }: { parts: Part[] }) {
  const { t } = useLang();
  return (
    <ul className="-ms-2 flex max-w-md gap-1 sm:-ms-3" aria-label={t({ en: "Parts of this product", ar: "مكوّنات المنتج" })}>
      {parts.map((p, k) => {
        const { label, Icon } = TYPES[p.type];
        const text = t(p.label ?? label);
        const body = (
          <>
            <span className="relative">
              {p.icon ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.icon} alt="" width={38} height={38} className="h-[38px] w-[38px] rounded-[10px] border border-white/15" />
                  <span className="absolute -bottom-1 -inset-e-1 grid h-[18px] w-[18px] place-items-center rounded-full border border-white/25 bg-[#15171c] text-white">
                    <Icon size={10} strokeWidth={2.2} aria-hidden />
                  </span>
                </>
              ) : (
                <span className="grid h-[38px] w-[38px] place-items-center rounded-[10px] border border-white/15 bg-white/[0.07] text-fg">
                  <Icon size={18} strokeWidth={1.8} aria-hidden />
                </span>
              )}
            </span>
            <span className="mt-1.5 block w-full truncate text-center text-[10.5px] leading-[14px]">{text}</span>
          </>
        );
        const cls = "flex w-full flex-col items-center text-fg-muted";
        return (
          <li key={k} className="w-[54px] min-w-0 sm:w-[62px]">
            {p.href ? (
              <a href={p.href} target="_blank" rel="noreferrer" className={`${cls} transition-colors hover:text-ink`}>
                {body}
              </a>
            ) : (
              <span className={cls}>{body}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
