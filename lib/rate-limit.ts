/**
 * ─── سقف الطلبات لكل عنوان ──────────────────────────────────────────────────
 * مسار التتبّع مفتوح بطبيعته (يكتب فيه متصفّح الزائر)، فبلا سقف يستطيع سكربت
 * واحد أن يملأ الإحصاءات ويستنزف حصّة Firestore.
 *
 * ⚠️ العدّ في ذاكرة النسخة لا في قاعدة مشتركة: يكبح المصدر الواحد بلا كلفة ولا
 * تأخير، ولا يصدّ هجوماً موزّعاً على عناوين كثيرة — ذاك عمل جدار Vercel.
 */
const MAX_KEYS = 5_000;

export function createLimiter(max: number, windowMs: number) {
  const hits = new Map<string, { count: number; resetAt: number }>();

  /** true = مسموح. */
  return (key: string, now = Date.now()): boolean => {
    const cur = hits.get(key);
    if (cur && cur.resetAt > now) return ++cur.count <= max;
    if (hits.size >= MAX_KEYS) {
      for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);
      if (hits.size >= MAX_KEYS) hits.clear();
    }
    hits.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  };
}
