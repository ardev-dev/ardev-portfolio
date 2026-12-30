"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useLang } from "@/components/LanguageProvider";
import { readConsent, saveConsent, withdrawConsent, type ConsentState } from "@/lib/consent";
import type { L } from "@/lib/data";

/*
 * ⚠️ هذا النص يصف ما يفعله الكود فعلاً. إن تغيّر ما يُجمع في `lib/tracker.ts` أو
 * `app/api/track/route.ts`، أو من يستلمه، فعدّله هنا وارفع مفتاح `lib/consent.ts`.
 */
const UPDATED: L = { en: "December 29, 2026", ar: "29 ديسمبر 2026" };
const CONTACT = "ar.dev5311@gmail.com";

const H2 = "pt-8 text-h2 text-ink";
const H3 = "pt-4 text-[17px] font-semibold text-ink";
const LINK = "text-ink underline underline-offset-4 transition-colors hover:text-accent-warm";
const CODE = "font-mono text-[0.9em] text-accent-warm";

const COLLECTED: L[] = [
  {
    en: "Network and place: your full IP address, the country, city and approximate coordinates derived from it, and the name of your network or organisation.",
    ar: "الشبكة والمكان: عنوان IP كاملاً، وما يُستنتج منه من دولة ومدينة وإحداثيات تقريبية، واسم شبكتك أو جهتك.",
  },
  {
    en: "Device: browser, operating system, screen size, processor cores, memory, connection speed, languages, time zone and display preferences.",
    ar: "الجهاز: المتصفح ونظام التشغيل وقياس الشاشة وعدد أنوية المعالج والذاكرة وسرعة الاتصال واللغات والمنطقة الزمنية وتفضيلات العرض.",
  },
  {
    en: "Visit: the page that sent you here, sections you read and for how long, links you click, opening my CV, the first 60 characters of text you copy from the site, and loading speed.",
    ar: "الزيارة: الصفحة التي جئت منها، والأقسام التي قرأتها ومدة كل منها، والروابط التي نقرتها، وفتح سيرتي، وأول 60 حرفاً ممّا تنسخه من الموقع، وسرعة التحميل.",
  },
  {
    en: "Return visits: a random identifier in a cookie links your visits together. From all of this the site works out an interest score, and I may be sent a short notification about a visit.",
    ar: "تكرار الزيارة: معرّف عشوائي في كوكي يربط زياراتك ببعضها. ومن ذلك كله يحسب الموقع درجة اهتمام، وقد يصلني إشعار مختصر عن الزيارة.",
  },
];

const STORAGE: { name: string; text: L }[] = [
  { name: "ardev_vid", text: { en: "Recognises a returning visitor. 400 days, only after you accept.", ar: "يتعرّف على الزائر العائد. 400 يوم، وبعد موافقتك فقط." } },
  { name: "_ga, _ga_*", text: { en: "Google Analytics. Up to two years, only after you accept.", ar: "كوكيز Google Analytics. حتى سنتين، وبعد موافقتك فقط." } },
  { name: "ardev_sid", text: { en: "Identifies one visit in one tab. Removed when the tab closes, only after you accept.", ar: "يميّز زيارة واحدة في تبويب واحد. يزول بإغلاق التبويب، وبعد موافقتك فقط." } },
  {
    name: "ardev_ch",
    text: {
      en: "Remembers which short link you used, such as ardev.dev/in. 30 minutes. It is set when you open that link, before you choose, and is recorded only if you accept.",
      ar: "يتذكّر الرابط القصير الذي جئت منه، مثل ardev.dev/in. مدته 30 دقيقة. يُحفظ عند فتح الرابط قبل اختيارك، ولا يُسجَّل إلا إن وافقت.",
    },
  },
  { name: "ardev_consent_v2, lang", text: { en: "Your choice and your language. Kept in your browser and not used for analytics.", ar: "اختيارك ولغتك. يبقيان في متصفحك ولا يُستعملان في القياس." } },
];

function ConsentControl() {
  const { t } = useLang();
  const [state, setState] = useState<ConsentState>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => setState(readConsent()), []);

  // إعادة التحميل تضمن صفحة بلا متتبّع عامل بعد السحب، وبدءاً نظيفاً بعد القبول.
  const change = async () => {
    setBusy(true);
    if (state === "granted") await withdrawConsent();
    else saveConsent("granted");
    location.reload();
  };

  return (
    <div className="card flex flex-wrap items-center justify-between gap-4 rounded-2xl px-5 py-4">
      <span className="text-ink" role="status">
        {state === "granted"
          ? t({ en: "Analytics is on in this browser.", ar: "القياس مفعّل في هذا المتصفح." })
          : state === "denied"
            ? t({ en: "Analytics is off in this browser.", ar: "القياس متوقف في هذا المتصفح." })
            : t({ en: "You have not chosen yet, so nothing is recorded.", ar: "لم تختر بعد، فلا يُسجَّل شيء." })}
      </span>
      {state && (
        <button
          onClick={change}
          disabled={busy}
          className="btn-ghost rounded-lg px-3.5 py-1.5 text-[13px] text-ink disabled:opacity-50"
        >
          {state === "granted"
            ? t({ en: "Turn it off", ar: "أوقفه" })
            : t({ en: "Allow analytics", ar: "اسمح بالقياس" })}
        </button>
      )}
    </div>
  );
}

const A = ({ href, children }: { href: string; children: ReactNode }) => (
  <a className={LINK} href={href} dir="ltr">
    {children}
  </a>
);

export function PrivacyContent() {
  const { t, toggle } = useLang();

  return (
    // الحشوة السفلية تُبقي آخر سطر (بريد التواصل) فوق لافتة الموافقة الثابتة.
    <main className="mx-auto max-w-2xl px-4 pb-72 pt-16 text-start text-fg sm:pb-44 sm:pt-24">
      <div className="flex items-center justify-between font-mono text-xs text-fg-muted">
        <a href="/" className="transition-colors hover:text-ink" dir="ltr">
          ardev.dev
        </a>
        <button onClick={toggle} className="font-sans transition-colors hover:text-ink">
          {t({ en: "العربية", ar: "English" })}
        </button>
      </div>
      <h1 className="mt-8 text-display text-ink">{t({ en: "Privacy Policy", ar: "سياسة الخصوصية" })}</h1>
      <p className="mt-3 text-sm text-fg-muted">
        {t({ en: "Last updated:", ar: "آخر تحديث:" })} {t(UPDATED)}
      </p>

      <section className="mt-10 space-y-4 leading-relaxed">
        <p>
          {t({
            en: "I am Abdulrahman Morshed (AR Dev), and I run ardev.dev myself. This page covers two separate things: visitors to this site, and my personal tools that connect to Gmail.",
            ar: "أنا عبدالرحمن مرشد، المعروف بـ AR Dev، وأدير ardev.dev بنفسي. تغطي هذه الصفحة أمرين منفصلين: زوّار الموقع، وأدواتي الشخصية المتصلة بـ Gmail.",
          })}
        </p>

        <h2 className={H2}>{t({ en: "Visitors to this site", ar: "زوّار الموقع" })}</h2>
        <ConsentControl />
        <p>
          {t({
            en: "Analytics starts only if you accept. The site works the same if you decline. I use it to see who is interested in my work and what they look at.",
            ar: "لا يبدأ القياس إلا إن وافقت، والموقع يعمل كما هو إن رفضت. أستعمله لأعرف من يهتم بعملي وما الذي يطّلع عليه.",
          })}
        </p>

        <h3 className={H3}>{t({ en: "What is recorded if you accept", ar: "ما يُسجَّل إن وافقت" })}</h3>
        <ul className="list-disc space-y-2 ps-5">
          {COLLECTED.map((c) => (
            <li key={c.en}>{t(c)}</li>
          ))}
        </ul>

        <h3 className={H3}>{t({ en: "Who receives it", ar: "من يستلمه" })}</h3>
        <ul className="list-disc space-y-2 ps-5">
          <li>
            {t({
              en: "Me. The records are stored in Google Firebase, and only my account can read them.",
              ar: "أنا. تُحفظ السجلات في Google Firebase، ولا يقرؤها إلا حسابي.",
            })}
          </li>
          <li>
            {t({
              en: "Google Analytics, which receives your visit and the same clicks and copied text, with advertising features turned off.",
              ar: "خدمة Google Analytics: تصلها زيارتك والنقرات والنصوص المنسوخة نفسها، وميزات الإعلانات فيها متوقفة.",
            })}{" "}
            <A href="https://policies.google.com/technologies/partner-sites">
              {t({ en: "How Google uses this data", ar: "كيف تستعمل Google هذه البيانات" })}
            </A>
          </li>
          <li>
            {t({
              en: "Vercel, which hosts the site. Like any web host it handles your IP address to deliver pages, whatever you choose.",
              ar: "شركة Vercel التي تستضيف الموقع. وهي كأي مستضيف تعالج عنوان IP لتوصيل الصفحات، أيّاً كان اختيارك.",
            })}
          </li>
        </ul>
        <p>
          {t({
            en: "I do not sell this data or use it for advertising. These companies may process it outside your country.",
            ar: "لا أبيع هذه البيانات ولا أستعملها في الإعلانات. وقد تعالجها هذه الشركات خارج بلدك.",
          })}
        </p>

        <h3 className={H3}>{t({ en: "Cookies and browser storage", ar: "الكوكيز والتخزين في المتصفح" })}</h3>
        <dl className="space-y-3">
          {STORAGE.map((c) => (
            <div key={c.name}>
              <dt>
                <code className={CODE} dir="ltr">
                  {c.name}
                </code>
              </dt>
              <dd>{t(c.text)}</dd>
            </div>
          ))}
        </dl>

        <h3 className={H3}>{t({ en: "How long it is kept, and deleting it", ar: "مدة الحفظ والحذف" })}</h3>
        <p>
          {t({
            en: "My records have no automatic expiry: they stay until I delete them. Turning analytics off stops recording and removes the cookies, but does not delete earlier records. To see or delete yours, email me with the approximate date of your visit and your city or IP address so I can find them.",
            ar: "ليس لسجلاتي مدة انتهاء تلقائية، فتبقى حتى أحذفها. إيقاف القياس يوقف التسجيل ويمسح الكوكيز، ولا يحذف السجلات السابقة. للاطلاع على سجلاتك أو حذفها راسلني بتاريخ زيارتك التقريبي ومدينتك أو عنوان IP لأجدها.",
          })}
        </p>

        <h2 className={H2}>{t({ en: "My personal tools that use Gmail", ar: "أدواتي الشخصية المتصلة بـ Gmail" })}</h2>
        <p>
          {t({
            en: "This part covers the personal tools operated by Abdulrahman Morshed (AR Dev, ardev.dev), including the mail assistant that connects to Gmail through Google OAuth. These tools are for the owner's own accounts only and are not offered to the public.",
            ar: "يخص هذا الجزء الأدوات الشخصية التي يشغّلها عبدالرحمن مرشد، صاحب ardev.dev، ومنها مساعد البريد المتصل بـ Gmail عبر Google OAuth. وهي لحسابات المالك وحده ولا تُقدَّم للعموم.",
          })}
        </p>

        <h3 className={H3}>{t({ en: "Data accessed", ar: "البيانات التي تصل إليها" })}</h3>
        <p>
          {t({
            en: "With your consent, the tool may read, label and organise messages in your Gmail account and manage basic mail settings such as filters, using the scopes",
            ar: "بموافقتك قد تقرأ الأداة رسائل حساب Gmail وتصنّفها وتنظّمها، وتدير إعدادات البريد الأساسية كالمرشّحات، بالصلاحيتين",
          })}{" "}
          <code className={CODE} dir="ltr">gmail.modify</code> {t({ en: "and", ar: "و" })}{" "}
          <code className={CODE} dir="ltr">gmail.settings.basic</code>.
        </p>

        <h3 className={H3}>{t({ en: "How data is used and stored", ar: "استعمال البيانات وحفظها" })}</h3>
        <p>
          {t({
            en: "Data is handled by an AI assistant (Claude, by Anthropic) running on the owner's own computer, only to carry out actions the owner requests. Message content the assistant reads is sent to Anthropic's API to produce its responses. OAuth tokens are stored locally on that computer. No Gmail data is sold, used for advertising, or shared with anyone else.",
            ar: "يعالج البيانات مساعد الذكاء الاصطناعي Claude من شركة Anthropic، وهو يعمل على جهاز المالك، لتنفيذ ما يطلبه المالك فقط. ويُرسل محتوى الرسائل التي يقرؤها إلى واجهة Anthropic لتوليد ردوده. وتُحفظ رموز OAuth محلياً على ذلك الجهاز. لا تُباع بيانات Gmail ولا تُستعمل في الإعلانات ولا تُشارك مع أي طرف آخر.",
          })}
        </p>

        <h3 className={H3}>{t({ en: "Google API Services User Data Policy", ar: "سياسة Google لبيانات المستخدمين" })}</h3>
        <p>
          {t({
            en: "Use of information received from Google APIs adheres to the",
            ar: "يلتزم استعمال المعلومات الواردة من واجهات Google، ومنه متطلبات الاستعمال المحدود، بـ",
          })}{" "}
          <A href="https://developers.google.com/terms/api-services-user-data-policy">
            Google API Services User Data Policy
          </A>
          {t({ en: ", including the Limited Use requirements.", ar: "." })}
        </p>

        <h3 className={H3}>{t({ en: "Revoking access", ar: "إلغاء الوصول" })}</h3>
        <p>
          {t({ en: "You can revoke access at any time from", ar: "يمكنك إلغاء الوصول في أي وقت من" })}{" "}
          <A href="https://myaccount.google.com/permissions">myaccount.google.com/permissions</A>.{" "}
          {t({ en: "Deleting the local token file also ends access.", ar: "وحذف ملف الرمز المحلي ينهي الوصول أيضاً." })}
        </p>

        <h2 className={H2}>{t({ en: "Contact", ar: "التواصل" })}</h2>
        <p>
          {t({ en: "Questions about this policy:", ar: "للأسئلة عن هذه السياسة:" })}{" "}
          <A href={`mailto:${CONTACT}`}>{CONTACT}</A>
        </p>
      </section>
    </main>
  );
}
