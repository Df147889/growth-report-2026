"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useMemo, useRef } from "react";
import type { CategoryShares } from "@/content/types";
import { ChartHead, ChartTip, useChartTip, YEAR_COLORS } from "./ChartTip";

/** الرسم الأخير: نسب التصنيفات الرئيسية للسنتين معًا، شريطان لكل تصنيف بلونين مختلفين. */
export function CategoryChart({ data, id }: { data: CategoryShares; id: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const { tip, showAtPointer, showAtElement, hide } = useChartTip(boxRef);
  const inView = useInView(boxRef, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const last = data.years[data.years.length - 1];

  // مقياس واحد للسنتين، والترتيب تنازلي بحسب أحدث سنة
  const max = useMemo(() => Math.max(...data.items.flatMap((d) => data.years.map((y) => d.shares[y].value))), [data]);
  const rows = useMemo(() => [...data.items].sort((a, b) => b.shares[last].value - a.shares[last].value), [data.items, last]);

  const content = (d: CategoryShares["items"][number]) => ({
    key: d.name,
    title: d.name,
    rows: data.years.map((y) => ({ label: y, value: d.shares[y].display, color: YEAR_COLORS[y] })),
  });

  return (
    <figure className="gcard cchart" aria-labelledby={id}>
      <ChartHead
        id={id}
        title={data.title}
        aside={
          <ul className="legend" aria-label="السنة">
            {data.years.map((y) => (
              <li key={y}>
                <span className="legend__swatch" style={{ background: YEAR_COLORS[y] }} aria-hidden="true" />
                <span className="num">{y}</span>
              </li>
            ))}
          </ul>
        }
      />
      <div className="cchart__plot" ref={boxRef} onPointerLeave={(e) => e.pointerType === "mouse" && hide()}>
        <ol className="cchart__rows">
          {rows.map((d, i) => {
            const active = tip?.key === d.name;
            return (
              <li
                key={d.name}
                className={`cchart__row ${active ? "is-active" : ""} ${tip && !active ? "is-dim" : ""}`}
                tabIndex={0}
                aria-label={`${d.name}: ${data.years.map((y) => `${y} ${d.shares[y].display}`).join("، ")}`}
                onPointerMove={(e) => e.pointerType === "mouse" && showAtPointer(e, content(d))}
                onPointerUp={(e) => {
                  if (e.pointerType === "mouse") return;
                  if (active) hide();
                  else showAtElement(e.currentTarget.querySelector(".cchart__track") ?? e.currentTarget, content(d));
                }}
                onFocus={(e) => {
                  if (e.currentTarget.matches(":focus-visible")) showAtElement(e.currentTarget.querySelector(".cchart__track") ?? e.currentTarget, content(d));
                }}
                onBlur={hide}
              >
                <span className="cchart__name">{d.name}</span>
                <span className="cchart__track" aria-hidden="true">
                  {data.years.map((y, j) => {
                    const w = `${(d.shares[y].value / max) * 100}%`;
                    return (
                      <span key={y} className="cchart__area">
                        <motion.span
                          className="cchart__bar"
                          style={{ backgroundColor: YEAR_COLORS[y] }}
                          initial={reduce ? false : { width: "0%" }}
                          animate={{ width: inView || reduce ? w : "0%" }}
                          transition={{ duration: 0.9, delay: 0.1 + i * 0.04 + j * 0.08, ease: [0.22, 1, 0.36, 1] }}
                        />
                        <motion.span
                          className="cchart__value num"
                          dir="ltr"
                          initial={reduce ? false : { right: "0%", opacity: 0 }}
                          animate={{ right: inView || reduce ? w : "0%", opacity: inView || reduce ? 1 : 0 }}
                          transition={{ duration: 0.9, delay: 0.1 + i * 0.04 + j * 0.08, ease: [0.22, 1, 0.36, 1] }}
                        >
                          {d.shares[y].display}
                        </motion.span>
                      </span>
                    );
                  })}
                </span>
              </li>
            );
          })}
        </ol>
        <ChartTip tip={tip} />
      </div>
      {data.note ? <p className="gcard__note">{data.note}</p> : null}
    </figure>
  );
}
