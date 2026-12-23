"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import type { ServiceSatisfaction } from "@/content/types";
import { CountUp } from "../motion";
import { ChartHead } from "./ChartTip";

/**
 * رضا المتعاملين حسب الخدمة: الإجمالي رقمًا كبيرًا، ثم عمود أفقي لكل خدمة
 * (مرتبة من الأعلى) يمتد بنسبة الرضا من 0 إلى 100%.
 */
export function ServiceSatisfactionChart({ data, id }: { data: ServiceSatisfaction; id: string }) {
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const show = inView || !!reduce;
  const items = [...data.items].sort((a, b) => b.value - a.value);

  return (
    <figure className="gcard ssat" aria-labelledby={id}>
      <ChartHead id={id} title={data.title} description={data.description} />
      <div className="gsnap__hero ssat__hero">
        <CountUp className="gsnap__hero-value" value={data.total.value} display={data.total.display} decimals={2} suffix="%" />
        <p className="gsnap__hero-label">{data.total.label}</p>
      </div>
      <ol className="ssat__list" ref={ref}>
        {items.map((it, i) => (
          <li key={it.name} className="ssat__row">
            <span className="ssat__name">{it.name}</span>
            <span className="ssat__val num">{it.display}</span>
            <span className="ssat__track" aria-hidden="true">
              <motion.span
                className="ssat__bar"
                initial={false}
                animate={{ width: show ? `${it.value}%` : "0%" }}
                transition={{ duration: reduce ? 0 : 0.9, delay: reduce ? 0 : 0.05 * i, ease: [0.22, 1, 0.36, 1] }}
              />
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
