const pct = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });

/** مثلث الاتجاه كما في شرائح التقرير: أزرق للارتفاع وأصفر للانخفاض */
export function TrendTriangle({ up }: { up: boolean }) {
  return (
    <svg className={`tri ${up ? "tri--up" : "tri--down"}`} width="18" height="11" viewBox="0 0 18 11" aria-hidden="true">
      <path d={up ? "M9 0.5 17.5 10.5H0.5Z" : "M0.5 0.5H17.5L9 10.5Z"} />
    </svg>
  );
}

/** شارة التغير بين عامين: مثلث + النسبة بصيغة التقرير (%12.5) */
export function TrendBadge({
  current,
  previous,
  previousYear,
  className = "",
}: {
  current: number;
  previous: number;
  previousYear?: number | string;
  className?: string;
}) {
  const up = current >= previous;
  const ratio = previous ? (Math.abs(current - previous) / previous) * 100 : 0;
  return (
    <span className={`trend ${up ? "trend--up" : "trend--down"} ${className}`}>
      <TrendTriangle up={up} />
      <span className="num">%{pct.format(ratio)}</span>
      <span className="sr-only">
        {up ? "ارتفاع" : "انخفاض"}
        {previousYear ? ` عن ${previousYear}` : ""}
      </span>
    </span>
  );
}
