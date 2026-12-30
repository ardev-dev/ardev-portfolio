import type { Metadata } from "next";
import { Backdrop } from "@/components/site/Backdrop";
import { PrivacyContent } from "@/components/PrivacyContent";

/*
 * قسمان: زوّار الموقع، ثم أداة Gmail الشخصيّة (شرطٌ من Google لنشر تطبيق OAuth —
 * لا يُحذف، والإنجليزية هي الافتراضية لأن مراجع Google يقرؤها).
 */
export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "What ardev.dev records about visitors, who receives it, how to turn it off, and how AR Dev's personal tools handle Google user data.",
  // بلا languages: عنوان واحد، والعربية اختيار داخل الصفحة.
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <Backdrop />
      <PrivacyContent />
    </>
  );
}
