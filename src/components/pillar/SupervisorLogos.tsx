import { asset } from "@/lib/asset";
import { ChartHead } from "../charts/ChartTip";

/** شعارات الجهات المشرفة في شبكة مرتبة؛ الاسم نص بديل لكل شعار. */
export function SupervisorLogos({
  data,
  id,
}: {
  data: { title: string; source?: string; note?: string; items: { name: string; logo: string; count?: string }[] };
  id: string;
}) {
  // تعليق المراجعة: الترتيب حسب عدد المنظمات غير الربحية من الأعلى إلى الأقل، و«لا يوجد» في الآخر
  const n = (c?: string) => (c && /\d/.test(c) ? Number(c.replace(/[^\d]/g, "")) : -1);
  const items = [...data.items].sort((a, b) => n(b.count) - n(a.count));
  return (
    <figure className="gcard sup" aria-labelledby={id}>
      <ChartHead id={id} title={data.title} />
      {/* عدد الوحدات الإشرافية */}
      <div className="gsnap__hero sup__hero">
        <span className="gsnap__hero-value num">{data.items.length}</span>
        <span className="gsnap__hero-label">وحدة إشرافية</span>
      </div>
      <ul className="sup__grid">
        {items.map((s) => (
          <li key={s.name} className="sup__item" title={s.name}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(s.logo)!} alt={s.name} loading="lazy" decoding="async" />
            {/* عدد المنظمات غير الربحية التابعة للوحدة */}
            {s.count ? <span className={`sup__count ${/\d/.test(s.count) ? "num" : "is-none"}`}>{s.count}</span> : null}
          </li>
        ))}
      </ul>
      {data.note ? <figcaption className="sup__note">{data.note}</figcaption> : null}
    </figure>
  );
}
