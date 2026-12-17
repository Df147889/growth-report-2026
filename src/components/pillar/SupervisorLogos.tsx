import { asset } from "@/lib/asset";
import { ChartHead } from "../charts/ChartTip";

/** شعارات الجهات المشرفة في شبكة مرتبة؛ الاسم نص بديل لكل شعار. */
export function SupervisorLogos({
  data,
  id,
}: {
  data: { title: string; source?: string; items: { name: string; logo: string }[] };
  id: string;
}) {
  return (
    <figure className="gcard sup" aria-labelledby={id}>
      <ChartHead id={id} title={data.title} />
      {/* عدد الوحدات الإشرافية */}
      <div className="gsnap__hero sup__hero">
        <span className="gsnap__hero-value num">{data.items.length}</span>
        <span className="gsnap__hero-label">وحدة إشرافية</span>
      </div>
      <ul className="sup__grid">
        {data.items.map((s) => (
          <li key={s.name} className="sup__item" title={s.name}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(s.logo)!} alt={s.name} loading="lazy" decoding="async" />
          </li>
        ))}
      </ul>
    </figure>
  );
}
