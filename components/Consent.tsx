"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import { readConsent, saveConsent, type ConsentState } from "@/lib/consent";

/**
 * لافتة موافقة على القياس. لا يبدأ أي تتبّع ولا تُضبط كوكي قياس قبل "موافق" —
 * هذا هو الترتيب الذي يتطلّبه GDPR فعليّاً (الموافقة قبل الجمع، لا بعده).
 */
export function Consent({ onChange }: { onChange: (state: ConsentState) => void }) {
  const { t } = useLang();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const saved = readConsent();
    if (saved) onChange(saved);
    else setVisible(true);
  }, [onChange]);

  const decide = (state: Exclude<ConsentState, null>) => {
    saveConsent(state);
    setVisible(false);
    onChange(state);
  };

  if (!visible) return null;

  // bg-bg-700 تحت تدرّج الزجاج: اللافتة تعلو نصّاً، فلو بقيت شفافة تداخل النصّان.
  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={t({ en: "Privacy", ar: "الخصوصية" })}
      className="fixed bottom-20 z-60 mx-4 max-w-[330px] sm:bottom-4 glass bg-bg-700 rounded-3xl p-4 ltr:left-4 rtl:right-4"
    >
      <p className="text-[12.5px] leading-relaxed text-fg">
        {t({
          en: "With your OK, I and Google Analytics record your visit: IP address, approximate location, device, and what you read and click. No ads.",
          ar: "بموافقتك أسجّل زيارتك أنا وGoogle Analytics: عنوان IP، والموقع التقريبي، والجهاز، وما تقرؤه وتنقره. بلا إعلانات.",
        })}{" "}
        <a href="/privacy" className="text-ink underline underline-offset-4">
          {t({ en: "Details", ar: "التفاصيل" })}
        </a>
      </p>
      <div className="mt-3.5 flex flex-wrap gap-2">
        <button
          onClick={() => decide("granted")}
          className="btn-primary rounded-lg px-3.5 py-1.5 text-[12.5px] font-semibold"
        >
          {t({ en: "Accept", ar: "موافق" })}
        </button>
        <button
          onClick={() => decide("denied")}
          className="btn-ghost rounded-lg px-3.5 py-1.5 text-[12.5px] text-ink"
        >
          {t({ en: "Decline", ar: "أرفض" })}
        </button>
      </div>
    </div>
  );
}
