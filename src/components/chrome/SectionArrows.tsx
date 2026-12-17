"use client";

import { useEffect, useState } from "react";
import { navItems } from "@/content/navigation";
import { IconArrowDown, IconArrowUp } from "../Icons";

/** محطات التنقل بترتيب التقرير: الأقسام الرئيسية ثم أقسام كل ركيزة. */
const STOPS = navItems.flatMap((n) => [n.id, ...(n.children?.map((c) => c.id) ?? [])]);

/** العنصر ظاهر إن لم يكن داخل ملف ركيزة مغلق. */
const isShown = (el: HTMLElement) => !el.closest(".folder:not(.is-open) .folder__content");

function readStops(): { prev: string | null; next: string | null } {
  const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const items = STOPS.map((id) => ({ id, el: document.getElementById(id) })).filter(
    (s): s is { id: string; el: HTMLElement } => !!s.el,
  );
  // أقسام الركائز المغلقة لا تُعدّ محطات، فلا يفتح السهم ركيزة أخرى ويقفز إليها
  // وقسمان يبدآن من الموضع نفسه (الركيزة وأول أقسامها) يُعدّان محطة واحدة
  const stops: { id: string; top: number }[] = [];
  for (const s of items) {
    if (!isShown(s.el)) continue;
    const top = s.el.getBoundingClientRect().top - pad;
    const last = stops[stops.length - 1];
    if (last && Math.abs(top - last.top) < 12) continue;
    stops.push({ id: s.id, top });
  }
  // القسم الحالي: آخر قسم بلغ أعلى الشاشة، أو ظهر قريبًا منه (فتح ملف قد يوقفه أدنى قليلًا)
  const near = Math.min(160, window.innerHeight * 0.2);
  let cur = -1;
  stops.forEach((s, i) => {
    if (s.top <= near) cur = i;
  });
  const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  const curTop = cur >= 0 ? stops[cur].top : 0;
  const prevIndex = cur >= 0 && curTop < -12 ? cur : cur - 1;
  return {
    prev: prevIndex >= 0 ? stops[prevIndex].id : null,
    next: !atEnd && cur + 1 < stops.length ? stops[cur + 1].id : null,
  };
}

/** سهمان في الزاوية للانتقال إلى القسم السابق أو التالي بدل التمرير. */
export function SectionArrows() {
  const [s, setS] = useState<{ prev: string | null; next: string | null }>({ prev: null, next: STOPS[1] ?? null });

  useEffect(() => {
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setS(readStops()));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    // فتح ملف أو إغلاقه يغيّر المواضع دون تمرير
    const t = window.setInterval(update, 800);
    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(t);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <nav className="sarrows" aria-label="التنقل بين الأقسام">
      {s.prev ? (
        <a href={`#${s.prev}`} className="sarrows__btn" aria-label="القسم السابق">
          <IconArrowUp width={20} height={20} />
        </a>
      ) : (
        <span className="sarrows__btn is-off" aria-hidden="true">
          <IconArrowUp width={20} height={20} />
        </span>
      )}
      {s.next ? (
        <a href={`#${s.next}`} className="sarrows__btn" aria-label="القسم التالي">
          <IconArrowDown width={20} height={20} />
        </a>
      ) : (
        <span className="sarrows__btn is-off" aria-hidden="true">
          <IconArrowDown width={20} height={20} />
        </span>
      )}
    </nav>
  );
}
