"use client";

import { useMemo, type ComponentType, type SVGProps } from "react";
import type { CategoryShares } from "@/content/types";
import { IconBook, IconBusiness, IconCoins, IconHome } from "../Icons";
import { ChartHead } from "./ChartTip";

type P = SVGProps<SVGSVGElement>;
const base = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true, focusable: false };

/** علامة المجال ذي الأولوية: راية صغيرة في الزاوية العلوية اليسرى من البطاقة وفي المفتاح تحتها. */
const PriorityFlag = ({ className = "catcard__flag" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M5 21V4.2c0-.4.3-.7.7-.7h11.6c.6 0 .9.7.5 1.1L15.2 8l2.6 3.4c.4.5 0 1.1-.5 1.1H7V21z" />
  </svg>
);

const IconHeartHand = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 10.5c-1.2-2.4-5-2.2-5 .6 0 2 2.6 3.6 5 5.4 2.4-1.8 5-3.4 5-5.4 0-2.8-3.8-3-5-.6z" />
    <path d="M3 20.5h4.5l3-1.5h4l1-1.5M3 16.5h3" />
  </svg>
);
const IconLeaf = (p: P) => (
  <svg {...base} {...p}>
    <path d="M19.5 4.5c-8 0-13.5 3.5-13.5 9.5 0 3 2.2 5.5 5.5 5.5 6 0 8-6.5 8-15z" />
    <path d="M4.5 20c2.5-4.5 6-7.5 10-9.5" />
  </svg>
);
const IconCrescent = (p: P) => (
  <svg {...base} {...p}>
    <path d="M15.5 4.5A8 8 0 1 0 19.5 17a6.5 6.5 0 1 1-4-12.5z" />
    <path d="m17.5 8 .6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6z" />
  </svg>
);
const IconHealth = (p: P) => (
  <svg {...base} {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="4" />
    <path d="M12 8v8M8 12h8" />
  </svg>
);
/** الثقافة والترفيه: بوابة نجدية بشرفات مثلثة وباب مقوّس وفتحات مثلثة. */
const IconCulture = (p: P) => (
  <svg {...base} {...p}>
    <path d="M3.5 20.5V9.5l2.1-3 2.15 3 2.15-3L12 9.5l2.1-3 2.15 3 2.15-3 2.1 3v11" />
    <path d="M2.5 20.5h19" />
    <path d="M9.5 20.5v-4.5a2.5 2.5 0 0 1 5 0v4.5" />
    <path d="M6 14l1-1.6 1 1.6zM16 14l1-1.6 1 1.6z" />
  </svg>
);
const IconFund = (p: P) => (
  <svg {...base} {...p}>
    <rect x="3.5" y="5" width="17" height="14" rx="2.5" />
    <circle cx="12" cy="12" r="3" />
    <path d="M12 9v-.5M12 15.5V15M7 19v1.5M17 19v1.5" />
  </svg>
);

const IconMegaphone = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 10v4h3l8 4.5v-13L7 10z" />
    <path d="M7 14l1.5 5h2.5L10 15M18 9.5a3 3 0 0 1 0 5" />
  </svg>
);

/** أيقونة لكل تصنيف. */
const CATEGORY_ICONS: Record<string, ComponentType<P>> = {
  "الخدمات الاجتماعية": IconHeartHand,
  البيئة: IconLeaf,
  "الدعوة والإرشاد والتعليم الديني وخدمة ضيوف الرحمن": IconCrescent,
  الصحة: IconHealth,
  "التعليم والأبحاث": IconBook,
  "التنمية والإسكان": IconHome,
  "الثقافة والترفيه": IconCulture,
  "دعم العمل الخيري": IconCoins,
  الصناديق: IconFund,
  "الصناديق الأهلية": IconFund,
  "الروابط المهنية": IconBusiness,
  "التأييد والمؤازرة": IconMegaphone,
};

const fmt = new Intl.NumberFormat("en-US");

type Item = CategoryShares["items"][number];

/** نسبة بمنزلتين عشريتين دون أصفار زائدة بعد الفاصلة (24.00 ← 24، 18.50 ← 18.5). */
export const pctText = (v: number) => String(Number(v.toFixed(2)));

/** عدد آخر سنة ونسبة الزيادة فيها: عددها مقارنةً بالرصيد قبلها (الكلي ناقص عددها). */
function MetaParts({ d, year }: { d: Item; year: string }) {
  // بيانات غير النمو (مثل عدد المنظمات): العنوان والقيمة
  if (d.stats)
    return (
      <>
        {d.stats.slice(0, 1).map((x) => (
          <span key={x.label} className="catcard__statpart">
            {x.label}:{" "}<b className="num">{x.display ?? fmt.format(x.value)}</b>
          </span>
        ))}
      </>
    );
  const added = d.counts[year] ?? 0;
  const base = d.total - added;
  const pct = d.growth ? `${d.growth}%` : base > 0 ? `${pctText((added / base) * 100)}%` : "";
  return (
    <>
      <span className="catcard__statpart">
        <span className="num">{year}</span>:{" "}<b className="num">{fmt.format(added)}</b>
      </span>
      {pct ? (
        <span className="catcard__statpart catcard__statpct num">
          <span className="catcard__tri">▲</span>
          {pct}
        </span>
      ) : null}
    </>
  );
}

function Meta({ d, year }: { d: Item; year: string }) {
  return (
    <span className="catcard__meta catcard__meta--stat" aria-hidden="true">
      <span className={`catcard__statpill${d.stats ? "" : " catcard__statpill--growth"}`}>
        <MetaParts d={d} year={year} />
      </span>
    </span>
  );
}

const label = (d: Item, year: string) => {
  if (d.display) return `${d.name}: ${d.display}`;
  if (d.stats) return `${d.name}: ${fmt.format(d.total)}، ${d.stats.map((x) => `${x.label} ${fmt.format(x.value)}`).join("، ")}`;
  const added = d.counts[year] ?? 0;
  const base = d.total - added;
  return `${d.name}: ${fmt.format(d.total)}، ${year}: ${fmt.format(added)}${d.growth ? `، زيادة ${d.growth}%` : base > 0 ? `، زيادة ${pctText((added / base) * 100)}%` : ""}`;
};

/** التوزيع حسب تصنيف المنظمة: بطاقة لكل تصنيف بأيقونته وعدد كل السنوات، وتحته عدد آخر سنة ونسبة الزيادة فيها ظاهرة دون تمرير. */
export function CategoryChart({ data, id }: { data: CategoryShares; id: string }) {
  const year = data.years[data.years.length - 1];
  // من الأكبر عددًا إلى الأصغر؛ التصنيفات المميّزة تحتفظ بلونها
  const cards = useMemo(() => [...data.items].sort((a, b) => b.total - a.total), [data.items]);

  return (
    <figure className="gcard catcards" aria-labelledby={id}>
      <ChartHead id={id} title={data.title} />
      <ul className="catcards__list">
        {cards.map((d) => {
          const Icon = CATEGORY_ICONS[d.name] ?? IconHeartHand;
          const key = data.highlight?.includes(d.name);
          return (
            <li key={d.name} className={`catcard ${key ? "is-priority" : ""}`}>
              <div className="catcard__hit" aria-label={`${label(d, year)}${key ? "، مجال ذو أولوية" : ""}`}>
                {key ? <PriorityFlag /> : null}
                <span className="catcard__icon" aria-hidden="true">
                  <Icon width={22} height={22} />
                </span>
                <span className="catcard__count num">
                  {d.display ?? fmt.format(d.total)}
                </span>
                <span className="catcard__name" title={d.name}>{d.name}</span>
                {d.display ? null : <Meta d={d} year={year} />}
              </div>
            </li>
          );
        })}
      </ul>
      {data.extra ? (
        <div className="catcards__extra" aria-label={label(data.extra, year)}>
          <span className="catcard__statpill catcards__extrapill" aria-hidden="true">
            <span className="catcard__statpart">
              {data.extra.name}:{" "}<b className="num">{fmt.format(data.extra.total)}</b>
            </span>
            <MetaParts d={data.extra} year={year} />
          </span>
        </div>
      ) : null}
      {data.highlight?.length ? (
        <p className="catcards__legend">
          <PriorityFlag className="catcard__flag catcard__flag--key" />
          مجالات ذات أولوية
        </p>
      ) : null}
      {data.note ? <p className="catcards__note">{data.note}</p> : null}
    </figure>
  );
}
