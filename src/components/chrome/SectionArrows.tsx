"use client";

import { useEffect, useState } from "react";
import { navItems } from "@/content/navigation";
import { sectionScrollY } from "@/lib/sectionTarget";
import { IconArrowDown, IconArrowUp } from "../Icons";

/**
 * محطات التنقل بترتيب التقرير: الأقسام الرئيسية، ثم أقسام كل ركيزة (الركيزة تبدأ بأول أقسامها).
 * الترتيب ثابت: السهم ينتقل إلى القسم التالي أو السابق حتى لو كان في ركيزة مغلقة،
 * فيفتحها الرابط (SiteChrome) ويمرّر إليه.
 */
const STOPS = navItems.flatMap((n) => (n.children?.length ? n.children.map((c) => c.id) : [n.id]));

/** العنصر ظاهر إن لم يكن داخل ملف ركيزة مغلق. */
const isShown = (el: HTMLElement) => !el.closest(".folder:not(.is-open) .folder__content");

function readStops(): { prev: string | null; next: string | null } {
  const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const tops = STOPS.map((id) => {
    const el = document.getElementById(id);
    return el && isShown(el) ? sectionScrollY(el) - window.scrollY : null;
  });
  const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  // القسم الحالي: آخر قسم ظاهر بلغ أعلى الشاشة أو قاربه (فتح ملف قد يوقفه أدنى قليلًا)،
  // وفي نهاية الصفحة آخر قسم ظاهر على الشاشة، إذ لا يمكن التمرير إليه أكثر
  const near = Math.min(160, window.innerHeight * 0.2);
  const limit = atEnd ? window.innerHeight - pad - 40 : near;
  let cur = -1;
  tops.forEach((t, i) => {
    if (t != null && t <= limit) cur = i;
  });
  if (cur < 0) return { prev: null, next: STOPS[0] ?? null };
  const curTop = tops[cur]!;
  // داخل قسم طويل: السهم يرجع إلى بدايته أولًا (إلا في أعلى الصفحة)
  const prevIndex = curTop < -12 && window.scrollY > 2 ? cur : cur - 1;
  return {
    prev: prevIndex >= 0 ? STOPS[prevIndex] : null,
    next: cur + 1 < STOPS.length ? STOPS[cur + 1] : null,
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
