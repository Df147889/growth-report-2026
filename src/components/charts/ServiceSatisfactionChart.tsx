"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, type ComponentType, type SVGProps } from "react";
import type { ServiceSatisfaction } from "@/content/types";
import { IconCoins, IconLicense, IconShield, IconTeam } from "../Icons";
import { CountUp } from "../motion";
import { ChartHead } from "./ChartTip";

type P = SVGProps<SVGSVGElement>;
const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
};
const IconBranches = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 20.5h16M6 20.5V9l6-4.5L18 9v11.5" />
    <path d="M10 20.5v-5h4v5M9.5 11h.01M14.5 11h.01" />
  </svg>
);
const IconBoard = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="6" r="2.4" />
    <path d="M7.5 13a4.5 4.5 0 0 1 9 0M3.5 16.5h17M6 16.5V20M18 16.5V20" />
  </svg>
);
const IconDocs = (p: P) => (
  <svg {...base} {...p}>
    <path d="M8 3.5h6.5L19 8v10.5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2z" />
    <path d="M14.5 3.5V8H19M9.5 12.5h6M9.5 16h4" />
  </svg>
);
const IconKey = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="8" cy="15" r="4" />
    <path d="M11 12l8.5-8.5M16.5 6.5l2 2M14.5 8.5l1.5 1.5" />
  </svg>
);
const IconHandPlus = (p: P) => (
  <svg {...base} {...p}>
    <path d="M3 20.5h4.5l3-1.5h4l3.5-3a1.4 1.4 0 0 0-1.9-2L13.5 16H10M3 16.5h3l2.5-1.5h3" />
    <path d="M16 3.5v6M13 6.5h6" />
  </svg>
);

/** أيقونة لكل خدمة (تطابق اسم الخدمة كما في البيانات) */
const SERVICE_ICONS: Record<string, ComponentType<P>> = {
  "تأسيس منظمة غير ربحية": IconLicense,
  "التطوع - الانضمام للفرص التطوعية": IconTeam,
  "تأسيس الفروع والمكاتب": IconBranches,
  "الإفصاح وتقييم الامتثال": IconShield,
  "المجالس والقيادات التنفيذية": IconBoard,
  "خدمات إدارة وثائق الكيان": IconDocs,
  التبرعات: IconCoins,
  "التفاويض والصلاحيات": IconKey,
  "التطوع - إنشاء الفرص التطوعية": IconHandPlus,
};

/**
 * رضا المتعاملين حسب الخدمة: الإجمالي رقمًا كبيرًا، ثم صف لكل خدمة
 * (أيقونة واسم ونسبة وعمود من 0 إلى 100%) مرتبة من الأعلى.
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
        {items.map((it, i) => {
          const Icon = SERVICE_ICONS[it.name] ?? IconLicense;
          return (
            <li key={it.name} className="ssat__row">
              <span className="ssat__icon">
                <Icon width={17} height={17} />
              </span>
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
          );
        })}
      </ol>
    </figure>
  );
}
