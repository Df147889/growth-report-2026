"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { QuarterTrend } from "@/content/types";
import { CountUp } from "../motion";
import { ChartHead } from "./ChartTip";


/** أبعاد الرسم بوحدات SVG (يتمدد بعرض البطاقة). */
const W = 280;
const H_MIN = 200;
const PAD = { top: 30, right: 12, bottom: 28, left: 34 };

/**
 * مؤشر ربعي: بطاقات صغيرة (القيمة والمستهدف والاتجاه)، ثم خط يربط نتائج الأرباع
 * من الربع الأول (يسار) إلى الرابع (يمين) كما في المصدر، مع خط متقطع للمستهدف.
 */
export function QuarterTrendChart({ data, id }: { data: QuarterTrend; id: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const plotRef = useRef<HTMLDivElement>(null);
  // ارتفاع الرسم يتبع المساحة المتاحة في البطاقة (عرض الشريحة)، فيملأ الفراغ تحت المستهدف والمحقق
  const [H, setH] = useState(H_MIN);
  useEffect(() => {
    const el = plotRef.current;
    if (!el) return;
    const fit = () => {
      const { clientWidth: w, clientHeight: h } = el;
      if (!w || !h || getComputedStyle(el).position !== "relative") return setH(H_MIN);
      setH(Math.max(H_MIN, Math.round((W * h) / w)));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();

  const n = data.points.length;
  const x = (i: number) => PAD.left + ((W - PAD.left - PAD.right) * (i + 0.5)) / n;
  const y = (v: number) => PAD.top + ((data.yMax - v) / (data.yMax - data.yMin)) * (H - PAD.top - PAD.bottom);
  const line = data.points.map((p, i) => `${i ? "L" : "M"}${x(i)},${y(p.value)}`).join(" ");
  const area = `${line} L${x(n - 1)},${y(data.yMin)} L${x(0)},${y(data.yMin)} Z`;
  const step = (data.yMax - data.yMin) / 4;
  const ticks = Array.from({ length: 5 }, (_, i) => data.yMin + i * step);
  const show = inView || !!reduce;

  return (
    <figure className="gcard qtrend" aria-labelledby={id}>
      <ChartHead id={id} title={data.title} description={data.description} />

      {/* النسبة المحققة رقمًا كبيرًا مثل رقم بطاقة الخريطة */}
      <div className="gsnap__hero qtrend__hero">
        <CountUp
          className="gsnap__hero-value"
          value={data.headline.value}
          display={data.headline.display}
          decimals={data.headline.decimals ?? 0}
          suffix="%"
        />
      </div>

      <div className="qtrend__plot" ref={plotRef}>
        <svg
          ref={ref}
          viewBox={`0 0 ${W} ${H}`}
          className="qtrend__svg"
          role="img"
          aria-label={`${data.title}: ${data.points.map((p) => `${p.label} ${p.display}`).join("، ")}${data.target ? `، ${data.target.label} ${data.target.value}%` : ""}`}
        >
          {ticks.map((t) => (
            <g key={t} className="qtrend__grid">
              <line x1={PAD.left} x2={W - PAD.right} y1={y(t)} y2={y(t)} />
              <text x={PAD.left - 6} y={y(t)} dy="0.32em" textAnchor="end">
                {Math.round(t)}%
              </text>
            </g>
          ))}
          {/* سنة الأرباع أعلى الرسم فوق المحور */}
          {data.year ? (
            <text x={PAD.left - 6} y={PAD.top - 16} textAnchor="start" className="qtrend__year">
              {data.year}
            </text>
          ) : null}
          {data.target ? (
            <g className="qtrend__target">
              <line x1={PAD.left} x2={W - PAD.right} y1={y(data.target.value)} y2={y(data.target.value)} />
              {/* القيمة والعنوان نصّان منفصلان حتى تبقى «85%» بترتيبها الصحيح بجانب «المستهدف» */}
              <text x={W - PAD.right} y={y(data.target.value)} dy="-0.45em" textAnchor="end">
                {data.target.value}%
              </text>
              <text x={W - PAD.right - 24} y={y(data.target.value)} dy="-0.45em" textAnchor="end">
                {data.target.label}
              </text>
            </g>
          ) : null}
          <motion.path
            d={area}
            className="qtrend__area"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: show ? 1 : 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          />
          <motion.path
            d={line}
            className="qtrend__line"
            initial={reduce ? false : { pathLength: 0 }}
            animate={{ pathLength: show ? 1 : 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          />
          {data.points.map((p, i) => (
            <motion.g
              key={p.label}
              className="qtrend__point"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: show ? 1 : 0 }}
              transition={{ duration: 0.3, delay: 0.25 + i * 0.18 }}
            >
              <circle cx={x(i)} cy={y(p.value)} r={4.2} />
              <text x={x(i)} y={y(p.value)} dy="-0.85em" textAnchor="middle" className="qtrend__value">
                {p.display}
              </text>
              <text x={x(i)} y={H - 8} textAnchor="middle" direction="rtl" className="qtrend__x">
                {p.label}
              </text>
            </motion.g>
          ))}
        </svg>
      </div>
    </figure>
  );
}
