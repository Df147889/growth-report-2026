"use client";

import { useEffect, useRef, useState } from "react";
import { navItems } from "@/content/navigation";
import { sectionScrollY } from "@/lib/sectionTarget";
import { IconArrowDown, IconArrowUp } from "../Icons";

/**
 * محطات التنقل بترتيب التقرير: الأقسام الرئيسية، ثم أقسام كل ركيزة (الركيزة تبدأ بأول أقسامها).
 * الترتيب ثابت: السهم ينتقل إلى القسم التالي أو السابق حتى لو كان في ركيزة مغلقة،
 * فيفتحها الرابط (SiteChrome) ويمرّر إليه. وآخر محطة التذييل.
 */
const STOPS = [
  // بعد كل قسم محطة اختيارية «-more» (مثل الخريطة تحت مربع الوحدات الإشرافية)، تُتجاهل إن لم توجد
  ...navItems.flatMap((n) => (n.children?.length ? n.children.flatMap((c) => [c.id, `${c.id}-more`]) : [n.id])),
  "footer", // آخر محطة: بعد قصص نجاح آخر ركيزة ينزل السهم إلى التذييل
];

/** العنصر ظاهر إن لم يكن داخل ملف ركيزة مغلق. */
const isShown = (el: HTMLElement) => !el.closest(".folder:not(.is-open) .folder__content");

function readStops(): { prev: string | null; next: string | null; cur: string | null } {
  const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const ids = STOPS.filter((id) => document.getElementById(id));
  const tops = ids.map((id) => {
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
  if (cur < 0) return { prev: null, next: ids[0] ?? null, cur: null };
  const curTop = tops[cur]!;
  // داخل قسم طويل: السهم يرجع إلى بدايته أولًا (إلا في أعلى الصفحة)
  const prevIndex = curTop < -12 && window.scrollY > 2 ? cur : cur - 1;
  return {
    prev: prevIndex >= 0 ? ids[prevIndex] : null,
    next: cur + 1 < ids.length ? ids[cur + 1] : null,
    cur: ids[cur],
  };
}

/* ───── حفظ موضع القارئ: التحديث يعيده إلى المكان نفسه ───── */
const POS_KEY = "report-pos";
type SavedPos = { id: string; off: number };

/** يحدّث الرابط (#القسم) في الصفحة نفسها وفي الصفحة الرئيسية إن كان التقرير داخل إطارها. */
function setHash(id: string | null) {
  const hash = id ? `#${id}` : "";
  const wins: Window[] = [window];
  try {
    if (window.parent !== window && window.parent.location.origin === window.location.origin) wins.push(window.parent);
  } catch {
    /* إطار من نطاق آخر: يُكتفى بالصفحة نفسها */
  }
  for (const w of wins) {
    if (w.location.hash === hash) continue;
    w.history.replaceState(w.history.state, "", w.location.pathname + w.location.search + hash);
  }
}

function savePosition(cur: string | null) {
  const id = cur && cur !== STOPS[0] ? cur : null;
  const el = id ? document.getElementById(id) : null;
  const pos: SavedPos = el ? { id: id!, off: Math.round(window.scrollY - sectionScrollY(el)) } : { id: "", off: Math.round(window.scrollY) };
  setHash(el ? id : null);
  try {
    sessionStorage.setItem(POS_KEY, JSON.stringify(pos));
  } catch {
    /* التخزين غير متاح */
  }
}

/** سهمان في الزاوية للانتقال إلى القسم السابق أو التالي بدل التمرير. */
export function SectionArrows() {
  const [s, setS] = useState<{ prev: string | null; next: string | null; cur?: string | null }>({ prev: null, next: STOPS[1] ?? null });
  // على الغلاف تُخفى الأسهم، وتظهر بعد النزول منه (بزر «استكشف التقرير» أو التمرير)
  const [onCover, setOnCover] = useState(true);

  // أثناء إعادة الموضع بعد التحديث لا يُحفظ موضع مؤقت
  const restoring = useRef(false);

  // بعد التحديث: افتح الركيزة التي كان فيها القارئ وارجع إلى الموضع نفسه داخل القسم
  useEffect(() => {
    history.scrollRestoration = "manual";
    let saved: SavedPos | null = null;
    try {
      saved = JSON.parse(sessionStorage.getItem(POS_KEY) ?? "null");
    } catch {
      saved = null;
    }
    const id = decodeURIComponent(window.location.hash.slice(1));
    const el = id ? document.getElementById(id) : null;
    if (!el) return;
    const off = saved && saved.id === id ? saved.off : 0;
    restoring.current = true;
    let raf = requestAnimationFrame(() => {
      const folder = el.closest<HTMLElement>("[data-pillar]");
      if (folder && !folder.classList.contains("is-open")) {
        window.dispatchEvent(new CustomEvent("folder-open", { detail: folder.dataset.pillar }));
      }
      // فتح الملف يغيّر طول الصفحة لنحو ثانية: يُثبَّت الموضع حتى تنتهي الحركة
      const until = performance.now() + 1500;
      const pin = () => {
        window.scrollTo({ top: Math.max(0, sectionScrollY(el) + off), behavior: "instant" });
        if (performance.now() < until) raf = requestAnimationFrame(pin);
        else restoring.current = false;
      };
      raf = requestAnimationFrame(pin);
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = readStops();
        setS(r);
        {
          // ارتفاع الصفحة: 810 داخل العرض الثابت (حتى لو كان الإطار أطول في الجوال)، وإلا ارتفاع النافذة
          const vh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--vh")) * 100 || window.innerHeight;
          setOnCover(window.scrollY < vh * 0.5);
        }
        if (!restoring.current) savePosition(r.cur);
      });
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
    <nav className={`sarrows ${onCover ? "is-hidden" : ""}`} aria-label="التنقل بين الأقسام" aria-hidden={onCover || undefined}>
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
