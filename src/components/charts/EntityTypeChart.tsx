"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import type { EntityTypeGrowth } from "@/content/types";
import { TrendTriangle } from "../Trend";
import { ChartHead, ChartTip, useChartTip, YEAR_COLORS } from "./ChartTip";

const fmt = new Intl.NumberFormat("en-US");
const pctFmt = new Intl.NumberFormat("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
/** ألوان أنواع الكيانات: من الكحلي إلى الأزرق الفاتح (ثابتة لكل نوع في الدائرتين). */
const TYPE_COLORS = ["#202B45", "#6F93B8", "#B8D0E3", "#69B2B0"];
/** لون العدد فوق كل شريحة بما يقرأ عليها. */
const LABEL_INK = ["#FFFFFF", "#FFFFFF", "#202B45", "#202B45"];
/** الشرائح الأصغر من هذه النسبة لا تتسع لعددها: يظهر عند المرور فقط. */
const MIN_LABEL_PCT = 4;

type Item = EntityTypeGrowth["items"][number];

/** الرسم الأول: دائرة 2026 لتوزيع الكيانات حسب النوع، وعدد كل نوع على شريحته، والمجموع في الوسط، ومفتاح الألوان تحتها. */
export function EntityTypeChart({ data, id }: { data: EntityTypeGrowth; id: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const { tip, showAtPointer, showAtElement, hide } = useChartTip(boxRef);
  const [hot, setHot] = useState<string | null>(null);
  const inView = useInView(boxRef, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();

  const years = [
    { year: data.previousYear, key: "previous" as const },
    { year: data.currentYear, key: "current" as const },
  ];
  const totals = Object.fromEntries(years.map((y) => [y.key, data.items.reduce((s, d) => s + d[y.key], 0)])) as Record<"previous" | "current", number>;
  const share = (d: Item, k: "previous" | "current") => (d[k] / totals[k]) * 100;
  const active = tip?.key ?? hot;

  const content = (d: Item) => ({
    key: d.name,
    title: d.name,
    rows: [
      { label: data.previousYear, value: `${fmt.format(d.previous)}  (${pctFmt.format(share(d, "previous"))}%)`, color: YEAR_COLORS[data.previousYear] },
      { label: data.currentYear, value: `${fmt.format(d.current)}  (${pctFmt.format(share(d, "current"))}%)`, color: YEAR_COLORS[data.currentYear] },
      { label: data.addedLabel, value: `+${fmt.format(d.added)}` },
    ],
  });

  const pointer = (d: Item) => ({
    onPointerEnter: () => setHot(d.name),
    onPointerMove: (e: React.PointerEvent) => e.pointerType === "mouse" && showAtPointer(e, content(d)),
    onPointerLeave: (e: React.PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      setHot(null);
      hide();
    },
    onPointerUp: (e: React.PointerEvent<Element>) => {
      if (e.pointerType === "mouse") return;
      if (tip?.key === d.name) {
        hide();
        setHot(null);
      } else {
        setHot(d.name);
        showAtElement(e.currentTarget, content(d), { x: e.clientX - (boxRef.current?.getBoundingClientRect().left ?? 0), y: e.clientY - (boxRef.current?.getBoundingClientRect().top ?? 0) });
      }
    },
  });

  return (
    <figure className="gcard pie" aria-labelledby={id}>
      <ChartHead id={id} title={data.title} description={data.description} />
      <div className="pie__plot" ref={boxRef}>
        <div className="pie__pair">
          {years.filter((y) => y.key === "current").map(({ year, key }, yi) => {
            let start = 0;
            return (
              <div key={year} className="pie__one">
                <span className="pie__year num" style={{ background: YEAR_COLORS[year] }}>
                  {year}
                </span>
                <div className="pie__ring">
                  <svg viewBox="0 0 120 120" className="pie__svg" role="img" aria-label={`${year}: ${data.items.map((d) => `${d.name} ${fmt.format(d[key])}`).join("، ")}`}>
                    <g transform="rotate(-90 60 60)">
                      {data.items.map((d, i) => {
                        const pct = share(d, key);
                        const len = Math.max(0.4, pct - 0.7); // فاصل أبيض صغير بين الشرائح
                        const off = -start;
                        start += pct;
                        const dim = active && active !== d.name;
                        return (
                          <motion.circle
                            key={d.name}
                            cx="60"
                            cy="60"
                            r="46"
                            fill="none"
                            pathLength={100}
                            stroke={TYPE_COLORS[i]}
                            strokeWidth={active === d.name ? 22 : 18}
                            strokeDashoffset={off}
                            className="pie__seg"
                            initial={reduce ? false : { strokeDasharray: "0 100" }}
                            animate={{ strokeDasharray: inView || reduce ? `${len} ${100 - len}` : "0 100", opacity: dim ? 0.3 : 1 }}
                            transition={{ strokeDasharray: { duration: 1.1, delay: 0.2 + yi * 0.25, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: 0.2 } }}
                            {...pointer(d)}
                          />
                        );
                      })}
                    </g>
                    {(() => {
                      let acc = 0;
                      return data.items.map((d, i) => {
                        const pct = share(d, key);
                        const mid = acc + pct / 2;
                        acc += pct;
                        if (pct < MIN_LABEL_PCT) return null;
                        const ang = ((mid * 3.6 - 90) * Math.PI) / 180;
                        return (
                          <text
                            key={d.name}
                            x={60 + 46 * Math.cos(ang)}
                            y={60 + 46 * Math.sin(ang)}
                            className="pie__seg-label num"
                            textAnchor="middle"
                            dominantBaseline="central"
                            fill={LABEL_INK[i]}
                            opacity={active && active !== d.name ? 0.35 : 1}
                          >
                            {fmt.format(d[key])}
                          </text>
                        );
                      });
                    })()}
                  </svg>
                  <div className="pie__center">
                    <span className="pie__total num">{fmt.format(totals[key])}</span>
                    <span className="pie__total-label">{data.totalLabel}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* نمو الرصيد: في المنتصف تحت الدائرتين */}
        {data.growthNote ? (
          <span className="pie__growth">
            <TrendTriangle up />
            {/* النسبة باتجاه LTR حتى تظهر علامة + قبلها */}
            <span>
              <bdi dir="ltr" className="num">
                {data.growthNote.split(" ")[0]}
              </bdi>{" "}
              {data.growthNote.split(" ").slice(1).join(" ")}
            </span>
          </span>
        ) : null}

        {/* مفتاح الألوان: النوع ولونه */}
        <ul className="pie__legend">
          {data.items.map((d, i) => (
            <li
              key={d.name}
              className={`pie__key ${active === d.name ? "is-on" : ""} ${active && active !== d.name ? "is-dim" : ""}`}
              onMouseEnter={() => setHot(d.name)}
              onMouseLeave={() => setHot(null)}
            >
              <span className="pie__swatch" style={{ background: TYPE_COLORS[i] }} aria-hidden="true" />
              {d.name}
              <span className="pie__key-num num">{fmt.format(d.current)}</span>
            </li>
          ))}
        </ul>
        <ChartTip tip={tip} />
      </div>
    </figure>
  );
}
