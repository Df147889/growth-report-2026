"use client";

import { animate, motion, MotionConfig, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** يحترم تفضيل «تقليل الحركة» في النظام لكل حركات Motion. */
export function MotionRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** دخول خفيف مرة واحدة عند ظهور العنصر. */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "header";
}) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Comp>
  );
}

/**
 * عدّاد يبرز الرقم مرة واحدة عند دخول المشهد.
 * القيمة النهائية مكتوبة دائمًا في نص مخفي لقارئات الشاشة، وتظهر فورًا عند تقليل الحركة أو تعطيل JavaScript.
 */
export function CountUp({
  value,
  display,
  decimals = 0,
  suffix = "",
  className,
}: {
  value: number;
  display: string;
  decimals?: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const [text, setText] = useState(display);
  const [armed, setArmed] = useState(false);

  // جهّز العدّاد بعد التحميل فقط، حتى يبقى الرقم الحقيقي ظاهرًا في HTML المولّد
  useEffect(() => {
    if (!reduce) setArmed(true);
  }, [reduce]);

  useEffect(() => {
    if (!armed || !inView) return;
    const fmt = new Intl.NumberFormat("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setText(fmt.format(v) + suffix),
      onComplete: () => setText(display),
    });
    return () => controls.stop();
  }, [armed, inView, value, display, decimals, suffix]);

  return (
    <span ref={ref} className={`num ${className ?? ""}`}>
      <span aria-hidden="true">{armed && !inView ? fmtZero(decimals, suffix) : text}</span>
      <span className="sr-only">{display}</span>
    </span>
  );
}

function fmtZero(decimals: number, suffix: string) {
  return (decimals ? (0).toFixed(decimals) : "0") + suffix;
}

/** شريط يتمدد مرة واحدة عند الظهور (للأعمدة والمؤشرات). */
export function GrowBar({
  pct,
  className,
  style,
  delay = 0,
  vertical = false,
}: {
  pct: number;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  vertical?: boolean;
}) {
  const size = vertical ? {} : { width: `${Math.max(0, Math.min(100, pct))}%` };
  return (
    <motion.span
      className={className}
      style={{ ...size, ...style, display: "block", transformOrigin: vertical ? "bottom" : "right" }}
      initial={vertical ? { scaleY: 0 } : { scaleX: 0 }}
      whileInView={vertical ? { scaleY: 1 } : { scaleX: 1 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}
