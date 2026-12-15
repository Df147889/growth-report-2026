"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { Media } from "../Media";

export interface TipRow {
  label: string;
  value: string;
  /** لون مفتاح السلسلة (خط قصير). */
  color?: string;
  /** القيمة الأبرز في التلميح. */
  strong?: boolean;
}

export interface TipState {
  key: string;
  title: string;
  rows: TipRow[];
  /** صورة اختيارية أعلى التلميح (معرّف من سجل الوسائط). */
  media?: string;
  /** موضع نقطة الارتكاز بالبكسل داخل الحاوية. */
  x: number;
  y: number;
  /** عرض الحاوية، لإبقاء التلميح داخلها. */
  w: number;
  /** فرض موضع التلميح فوق نقطة الارتكاز أو تحتها. */
  place?: "above" | "below";
}

type TipContent = Omit<TipState, "x" | "y" | "w">;

/**
 * حالة تلميح مشتركة للرسوم: يُعرض عند المرور أو التركيز أو اللمس.
 * الموضع يُحسب بالنسبة لحاوية الرسم (position: relative).
 */
export function useChartTip(boxRef: RefObject<HTMLElement | null>) {
  const [tip, setTip] = useState<TipState | null>(null);
  const last = useRef<string | null>(null);

  const showAtPointer = useCallback(
    (e: { clientX: number; clientY: number }, t: TipContent) => {
      const box = boxRef.current?.getBoundingClientRect();
      if (!box) return;
      last.current = t.key;
      setTip({ ...t, x: e.clientX - box.left, y: e.clientY - box.top, w: box.width });
    },
    [boxRef],
  );

  /** للتركيز بلوحة المفاتيح واللمس: يرتكز التلميح على العنصر نفسه. */
  const showAtElement = useCallback(
    (el: Element, t: TipContent, at?: { x: number; y: number; place?: "above" | "below" }) => {
      const box = boxRef.current?.getBoundingClientRect();
      if (!box) return;
      const r = el.getBoundingClientRect();
      last.current = t.key;
      const x = at ? at.x : r.left + r.width / 2 - box.left;
      const y = at ? at.y : r.top - box.top + 6;
      setTip({ ...t, x, y, w: box.width, place: at?.place });
    },
    [boxRef],
  );

  const hide = useCallback(() => {
    last.current = null;
    setTip(null);
  }, []);

  // اللمس أو النقر خارج الرسم يغلق التلميح
  useEffect(() => {
    if (!tip) return;
    const onDown = (e: PointerEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) hide();
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [tip, boxRef, hide]);

  return { tip, showAtPointer, showAtElement, hide };
}

/** تلميح صغير، نصه محاذى لبداية السطر (يمين). */
export function ChartTip({ tip }: { tip: TipState | null }) {
  // يبقى التلميح داخل حدود الحاوية: يُزاح عن الحافة القريبة
  const w = tip?.w ?? 0;
  const side = tip && w ? (tip.x < 110 ? "left" : tip.x > w - 110 ? "right" : "mid") : "mid";
  const below = tip ? (tip.place ? tip.place === "below" : tip.y < (tip.media ? 200 : 96)) : false;
  return (
    <AnimatePresence>
      {tip ? (
        <motion.div
          key="tip"
          className={`ctip ctip--${side} ${below ? "ctip--below" : ""}`}
          style={{ left: tip.x, top: tip.y }}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          role="status"
          aria-live="polite"
        >
          <div className={`ctip__box ${tip.media ? "ctip__box--media" : ""}`}>
            {tip.media ? <Media id={tip.media} className="ctip__media" sizes="200px" /> : null}
            <p className="ctip__title">{tip.title}</p>
            {tip.rows.length ? (
              <dl className="ctip__rows">
                {tip.rows.map((r) => (
                  <div key={r.label} className={`ctip__row ${r.strong ? "is-strong" : ""}`}>
                    <dt>
                      {r.color ? <span className="ctip__key" style={{ background: r.color }} aria-hidden="true" /> : null}
                      {r.label}
                    </dt>
                    <dd className="num" dir="ltr">
                      {r.value}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

/** عنوان بطاقة الرسم: عنوان + وصف اختياري + عناصر جانبية (مفتاح أو مبدّل). */
export function ChartHead({ id, title, description, hint, aside }: { id: string; title: string; description?: string; hint?: string; aside?: ReactNode }) {
  return (
    <div className="gcard__head">
      <div className="gcard__titles">
        <h3 id={id} className="gcard__title">
          {title}
        </h3>
        {description ? <p className="gcard__desc">{description}</p> : null}
        {/* تنبيه أن البيانات تظهر بالتمرير */}
        {hint ? <p className="hint-note">{hint}</p> : null}
      </div>
      {aside ? <div className="gcard__aside">{aside}</div> : null}
    </div>
  );
}

/** ألوان السنتين في الرسوم: الأفتح للسنة السابقة والأزرق الرئيسي للسنة الحالية. */
export const YEAR_COLORS: Record<string, string> = {
  "2025": "#69B2B0",
  "2026": "#337BA8",
};
