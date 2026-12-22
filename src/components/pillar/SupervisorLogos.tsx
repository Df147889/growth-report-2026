import { asset } from "@/lib/asset";
import { ChartHead } from "../charts/ChartTip";

/** شعارات الجهات المشرفة في شبكة مرتبة؛ الاسم نص بديل لكل شعار. */
export function SupervisorLogos({
  data,
  id,
}: {
  data: { title: string; source?: string; items: { name: string; logo: string; count?: string }[] };
  id: string;
}) {
  return (
    <figure className="gcard sup" aria-labelledby={id}>
      <ChartHead id={id} title={data.title} />
      {/* عدد الوحدات الإشرافية */}
      <div className="gsnap__hero sup__hero">
        <span className="gsnap__hero-value num">{data.items.length}</span>
        
      </div>
      <ul className="sup__grid">
        {data.items.map((s) => (
          <li key={s.name} className="sup__item" title={s.name}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(s.logo)!} alt={s.name} loading="lazy" decoding="async" />
            {/* عدد المنظمات غير الربحية التابعة للوحدة */}
            {s.count ? <span className={`sup__count ${/\d/.test(s.count) ? "num" : "is-none"}`}>{s.count}</span> : null}
          </li>
        ))}
      </ul>
      {data.items.some((s) => s.count) ? <p className="hint-note">الرقم تحت كل شعار: عدد المنظمات غير الربحية التابعة</p> : null}
    </figure>
  );
}
