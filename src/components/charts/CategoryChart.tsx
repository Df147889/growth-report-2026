"use client";

import { useMemo, useRef, useState, type ComponentType, type SVGProps } from "react";
import type { CategoryShares } from "@/content/types";
import { IconBook, IconBusiness, IconCoins, IconHome } from "../Icons";
import { ChartHead, ChartTip, useChartTip, YEAR_COLORS } from "./ChartTip";

type P = SVGProps<SVGSVGElement>;
const base = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true, focusable: false };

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
const IconCulture = (p: P) => (
  <svg {...base} {...p}>
    <path d="M9 18.5V6l10-2v12.5" />
    <circle cx="6.5" cy="18.5" r="2.5" />
    <circle cx="16.5" cy="16.5" r="2.5" />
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
  "الروابط المهنية": IconBusiness,
  "التأييد والمؤازرة": IconMegaphone,
};

const fmt = new Intl.NumberFormat("en-US");

/** التوزيع حسب تصنيف الكيان: بطاقة لكل تصنيف بأيقونته وعدد كيانات أحدث سنة؛ المرور أو اللمس يُبرز البطاقة ويعرض عدد السنتين داخلها. */
export function CategoryChart({ data, id }: { data: CategoryShares; id: string }) {
  const [active, setActive] = useState<string | null>(null);
  const boxRef = useRef<HTMLElement | null>(null);
  const { tip, showAtElement, hide } = useChartTip(boxRef);
  // تلميح بنمط تلميح الخريطة: اسم التصنيف وعدد السنتين
  const tipFor = (d: CategoryShares["items"][number]) => ({
    key: d.name,
    title: d.name,
    rows: data.years.map((y) => ({ label: y, value: fmt.format(d.counts[y]), color: YEAR_COLORS[y] })),
  });
  const open = (el: Element, d: CategoryShares["items"][number]) => {
    setActive(d.name);
    // فوق البطاقة، وتحتها في الصف الأول حتى لا يغطي عنوان الرسم أو البطاقة نفسها
    const box = boxRef.current?.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    if (!box) return;
    const x = r.left + r.width / 2 - box.left;
    const firstRow = r.top - box.top < 130;
    showAtElement(el, tipFor(d), firstRow ? { x, y: r.bottom - box.top + 4, place: "below" } : { x, y: r.top - box.top - 4, place: "above" });
  };
  const close = (name: string) => {
    setActive((v) => (v === name ? null : v));
    hide();
  };
  // من الأكبر عددًا إلى الأصغر؛ التصنيفات المميّزة تحتفظ بلونها
  const cards = useMemo(() => [...data.items].sort((a, b) => b.total - a.total), [data.items]);

  return (
    <figure ref={boxRef} className="gcard catcards" aria-labelledby={id}>
      <ChartHead id={id} title={data.title} />
      <ul className="catcards__list">
        {cards.map((d) => {
          const Icon = CATEGORY_ICONS[d.name] ?? IconHeartHand;
          const on = active === d.name;
          return (
            <li key={d.name} className={`catcard ${on ? "is-active" : ""} ${data.highlight?.includes(d.name) ? "is-key" : ""}`}>
              <div
                className="catcard__hit"
                tabIndex={0}
                aria-label={`${d.name}: ${data.years.map((y) => `${y} ${fmt.format(d.counts[y])}`).join("، ")}`}
                onPointerEnter={(e) => e.pointerType === "mouse" && open(e.currentTarget, d)}
                onPointerLeave={(e) => e.pointerType === "mouse" && close(d.name)}
                onPointerUp={(e) => e.pointerType !== "mouse" && (on ? close(d.name) : open(e.currentTarget, d))}
                onFocus={(e) => open(e.currentTarget, d)}
                onBlur={() => close(d.name)}
              >
                <span className="catcard__icon" aria-hidden="true">
                  <Icon width={22} height={22} />
                </span>
                <span className="catcard__count num">{fmt.format(d.total)}</span>
                <span className="catcard__name">{d.name}</span>
              </div>
            </li>
          );
        })}
      </ul>
      <ChartTip tip={tip} />
    </figure>
  );
}
