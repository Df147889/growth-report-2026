"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import type { EntityTypeGrowth } from "@/content/types";
import { TrendTriangle } from "../Trend";
import { pctText } from "./CategoryChart";
import { ChartHead, ChartTip, useChartTip, YEAR_COLORS } from "./ChartTip";

const fmt = new Intl.NumberFormat("en-US");
/** ألوان أنواع المنظمات: من الكحلي إلى الأزرق الفاتح (ثابتة لكل نوع في الدائرتين). */
const TYPE_COLORS = ["#202B45", "#6F93B8", "#B8D0E3", "#69B2B0"];
/** الأعداد خارج الحلقة بجانب شرائحها، حتى تُقرأ كلها بوضوح مهما صغرت الشريحة. */
const LABEL_R = 66;

type Item = EntityTypeGrowth["items"][number];

/** الرسم الأول: دائرة 2026 لتوزيع المنظمات حسب النوع، وعدد كل نوع على شريحته، والمجموع في الوسط، ومفتاح الألوان تحتها. */
/** detailed: نسخة الطباعة، يصبح مفتاح الألوان جدولًا فيه بيانات كل نوع بدل التمرير. */
export function EntityTypeChart({ data, id, detailed = false }: { data: EntityTypeGrowth; id: string; detailed?: boolean }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const { tip, showAtPointer, showAtElement, hide } = useChartTip(boxRef);
  const [hot, setHot] = useState<string | null>(null);
  const inView = useInView(boxRef, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();

  const years = [
    { year: data.previousYear, key: "previous" as const },
    { year: data.currentYear, key: "current" as const },
  ];
  const totals = Object.fromEntries(years.map((y) => [y.key, data.items.reduce((s, d) => s + (d[y.key] ?? 0), 0)])) as Record<"previous" | "current", number>;
  const share = (d: Item, k: "previous" | "current") => ((d[k] ?? 0) / totals[k]) * 100;
  const active = tip?.key ?? hot;

  const content = (d: Item) => ({
    key: d.name,
    title: d.name,
    // الإجمالي، وعدد آخر سنة، ونسبة النمو: عدد آخر سنة مقارنةً بالرصيد قبله (الإجمالي ناقص عددها)
    rows: (() => {
      if (d.stats) return d.stats.map((x, i) => ({ label: x.label, value: fmt.format(x.value), strong: i === 0 }));
      const added = d.yearly?.[data.currentYear] ?? d.added ?? 0;
      const base = d.current - added;
      return [
        { label: "الإجمالي", value: fmt.format(d.current) },
        { label: data.currentYear, value: fmt.format(added), color: YEAR_COLORS[data.currentYear] },
        ...(d.growth || base > 0 ? [{ label: "نسبة النمو", value: `+${d.growth ?? pctText((added / base) * 100)}%`, strong: true }] : []),
      ];
    })(),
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
                        const ang = ((mid * 3.6 - 90) * Math.PI) / 180;
                        const cos = Math.cos(ang);
                        return (
                          <text
                            key={d.name}
                            x={60 + LABEL_R * cos}
                            y={60 + LABEL_R * Math.sin(ang)}
                            className="pie__seg-label num"
                            textAnchor={cos > 0.35 ? "start" : cos < -0.35 ? "end" : "middle"}
                            dominantBaseline="central"
                            opacity={active && active !== d.name ? 0.35 : 1}
                          >
                            {fmt.format(d[key])}
                          </text>
                        );
                      });
                    })()}
                  </svg>
                  <div className="pie__center">
                    <span className={`pie__total num ${totals[key] >= 10000 ? "pie__total--long" : ""}`}>{fmt.format(totals[key])}</span>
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

        {/* مفتاح الألوان: النوع ولونه (وبياناته في نسخة الطباعة) */}
        {detailed ? (
          <table className="pie__table">
            <thead>
              <tr>
                <th>النوع</th>
                <th className="num">الإجمالي</th>
                <th className="num">{data.currentYear}</th>
                <th className="num">نسبة النمو</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((d, i) => {
                const added = d.yearly?.[data.currentYear] ?? d.added ?? 0;
                const base = d.current - added;
                return (
                  <tr key={d.name}>
                    <td>
                      <span className="pie__swatch" style={{ background: TYPE_COLORS[i] }} aria-hidden="true" />
                      {d.name}
                    </td>
                    <td className="num">{fmt.format(d.current)}</td>
                    <td className="num">{fmt.format(added)}</td>
                    <td className="num pie__table-pct">{d.growth ? `+${d.growth}%` : base > 0 ? `+${pctText((added / base) * 100)}%` : "—"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : null}
        <ul className="pie__legend" hidden={detailed}>
          {data.items.map((d, i) => (
            <li
              key={d.name}
              className={`pie__key ${active === d.name ? "is-on" : ""} ${active && active !== d.name ? "is-dim" : ""}`}
              onMouseEnter={() => setHot(d.name)}
              onMouseLeave={() => setHot(null)}
            >
              <span className="pie__swatch" style={{ background: TYPE_COLORS[i] }} aria-hidden="true" />
              {d.name}
            </li>
          ))}
        </ul>
        <ChartTip tip={tip} />
      </div>
      {/* تنبيه التمرير أسفل الدائرة */}
      <p className="hint-note hint-note--below">مرّر على الرسم البياني لعرض البيانات.</p>
    </figure>
  );
}
