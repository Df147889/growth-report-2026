"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";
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

/**
 * تلميح صغير، نصه محاذى لبداية السطر (يمين).
 * يُرسم فوق الصفحة (خارج بطاقة الرسم) حتى لا تقصّه حواف البطاقة،
 * ويُوضع فوق نقطة الارتكاز أو تحتها حسب المساحة المتاحة، ويبقى كاملًا داخل الشاشة مهما كان حجمها.
 */
export function ChartTip({ tip }: { tip: TipState | null }) {
  const anchor = useRef<HTMLSpanElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useLayoutEffect(() => {
    if (!tip) {
      setPos(null);
      return;
    }
    const place = () => {
      const a = anchor.current?.getBoundingClientRect();
      const b = box.current;
      if (!a || !b) return;
      const m = 8;
      const gap = 12;
      const bw = b.offsetWidth;
      const bh = b.offsetHeight;
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const roomAbove = a.top - gap - m;
      const roomBelow = vh - a.top - gap - m;
      const preferBelow = tip.place === "below";
      const below = preferBelow ? roomBelow >= bh || roomBelow >= roomAbove : roomAbove < bh && roomBelow > roomAbove;
      let top = below ? a.top + gap : a.top - gap - bh;
      top = Math.max(m, Math.min(top, vh - bh - m));
      const left = Math.max(m, Math.min(a.left - bw / 2, vw - bw - m));
      setPos((p) => (p && Math.abs(p.left - left) < 0.5 && Math.abs(p.top - top) < 0.5 ? p : { left, top }));
    };
    place();
    // الصورة تغيّر ارتفاع التلميح بعد تحميلها
    const ro = new ResizeObserver(place);
    if (box.current) ro.observe(box.current);
    window.addEventListener("scroll", place, true);
    window.addEventListener("resize", place);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", place, true);
      window.removeEventListener("resize", place);
    };
  }, [tip]);

  return (
    <>
      {tip ? <span ref={anchor} className="ctip" style={{ left: tip.x, top: tip.y }} aria-hidden="true" /> : null}
      {mounted
        ? createPortal(
            <AnimatePresence>
              {tip ? (
                <motion.div
                  key="tip"
                  ref={box}
                  className="ctip-float"
                  style={{ left: pos?.left ?? 0, top: pos?.top ?? 0, visibility: pos ? "visible" : "hidden" }}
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
            </AnimatePresence>,
            document.body,
          )
        : null}
    </>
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
