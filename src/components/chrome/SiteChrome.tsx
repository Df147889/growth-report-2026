"use client";

import { sectionScrollY } from "@/lib/sectionTarget";
import { asset } from "@/lib/asset";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { navItems, type NavIcon } from "@/content/navigation";
import { meta } from "@/content/report";
import {
  IconBook,
  IconChart,
  IconClose,
  IconEnable,
  IconExperience,
  IconGrowth,
  IconHome,
  IconLayers,
  IconMenu,
  IconPin,
  IconSector,
  IconStar,
} from "../Icons";
import { SectionArrows } from "./SectionArrows";

export const navIcons: Record<NavIcon, typeof IconHome> = {
  home: IconHome,
  sector: IconSector,
  layers: IconLayers,
  growth: IconGrowth,
  enable: IconEnable,
  experience: IconExperience,
  map: IconPin,
  chart: IconChart,
  book: IconBook,
  star: IconStar,
};

interface ScrollState {
  section: string;
  sub: string | null;
  progress: number; // تقدم القسم الحالي
  total: number; // تقدم التقرير كاملًا
}

const ANCHOR = 0.35; // خط القراءة: 35% من ارتفاع الشاشة

function readScroll(): ScrollState {
  const vh = window.innerHeight;
  const line = vh * ANCHOR;
  let section = "cover";
  let progress = 0;
  document.querySelectorAll<HTMLElement>("[data-nav-section]").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top <= line) {
      section = el.dataset.navSection!;
      progress = Math.min(1, Math.max(0, (line - r.top) / Math.max(1, r.height - vh * (1 - ANCHOR))));
    }
  });
  let sub: string | null = null;
  document.querySelectorAll<HTMLElement>("[data-nav-sub]").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top <= line && r.bottom > line) sub = el.dataset.navSub!;
  });
  const max = document.documentElement.scrollHeight - vh;
  return { section, sub, progress, total: max > 0 ? Math.min(1, window.scrollY / max) : 0 };
}

function Toc({ state, onNavigate }: { state: ScrollState; onNavigate?: () => void }) {
  const activeIndex = navItems.findIndex((n) => n.id === state.section);
  return (
    <ol className="toc">
      {navItems.map((item, i) => {
        const current = i === activeIndex;
        const done = i < activeIndex;
        const Icon = navIcons[item.icon];
        return (
          <li key={item.id} className={`toc__item ${current ? "is-current" : ""} ${done ? "is-done" : ""}`}>
            <a href={`#${item.id}`} className="toc__link" title={item.label} aria-current={current ? "true" : undefined} onClick={onNavigate}>
              <span className="toc__icon" aria-hidden="true">
                <Icon width={20} height={20} />
              </span>
              <span className="toc__num num">{String(i).padStart(2, "0")}</span>
              <span className="toc__label">{item.label}</span>
            </a>
            <AnimatePresence initial={false}>
              {item.children && current ? (
                <motion.ol
                  className="toc__sub"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  {item.children.map((c) => {
                    const SubIcon = navIcons[c.icon];
                    return (
                    <li key={c.id}>
                      <a
                        href={`#${c.id}`}
                        className="toc__sublink"
                        aria-current={state.sub === c.id ? "true" : undefined}
                        onClick={onNavigate}
                      >
                        <span className="toc__icon" aria-hidden="true">
                          <SubIcon width={17} height={17} />
                        </span>
                        <span className="toc__label">{c.label}</span>
                      </a>
                    </li>
                    );
                  })}
                </motion.ol>
              ) : null}
            </AnimatePresence>
          </li>
        );
      })}
    </ol>
  );
}

/** تبويب «ملخص المؤشرات»: صفحة مستقلة، وحده على يسار الشريط العلوي. */
export function SummaryTab({ current = false }: { current?: boolean }) {
  return (
    <a
      href={asset("/summary/")!}
      target="_top"
      className={`rail__summary ${current ? "is-current" : ""}`}
      aria-current={current ? "page" : undefined}
    >
      <IconChart width={18} height={18} aria-hidden="true" />
      ملخص المؤشرات
    </a>
  );
}

export function SiteChrome() {
  const [state, setState] = useState<ScrollState>({ section: "cover", sub: null, progress: 0, total: 0 });
  const [menuOpen, setMenuOpen] = useState(false);
  const sheetRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setState(readScroll()));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // تمرير سلس لكل روابط الأقسام (#...) — يعيد قراءة موضع الهدف في كل إطار،
  // فلا يتوقف قبل الهدف إذا تغيّر الفهرس أو التخطيط أثناء التمرير، ويحترم «تقليل الحركة».
  useEffect(() => {
    let raf = 0;
    const stop = () => cancelAnimationFrame(raf);
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="#"]');
      const id = a ? decodeURIComponent(a.hash.slice(1)) : "";
      const el = id ? document.getElementById(id) : null;
      if (!el) return;
      e.preventDefault();
      stop();
      // الهدف داخل ملف ركيزة مغلق؟ افتحه أولًا (يتتبع التمرير موضع الهدف في كل إطار)
      const folder = el.closest<HTMLElement>("[data-pillar]");
      if (folder && !folder.classList.contains("is-open")) {
        window.dispatchEvent(new CustomEvent("folder-open", { detail: folder.dataset.pillar }));
      }
      const target = () =>
        Math.max(0, Math.min(sectionScrollY(el), document.documentElement.scrollHeight - window.innerHeight));
      // فتح ملف أو إغلاق آخر يغيّر طول الصفحة لنحو ثانية: يبقى الهدف متتبَّعًا حتى تنتهي الحركة
      const settleUntil = performance.now() + (folder ? 1000 : 0);
      const finish = () => {
        window.scrollTo({ top: target(), behavior: "instant" });
        if (performance.now() < settleUntil) {
          raf = requestAnimationFrame(finish);
          return;
        }
        if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
        el.focus({ preventScroll: true });
      };
      history.pushState(null, "", `#${id}`);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return finish();
      const start = window.scrollY;
      const dur = Math.min(1100, Math.max(500, 350 + Math.abs(target() - start) * 0.12));
      const t0 = performance.now();
      const ease = (t: number) => 1 - Math.pow(1 - t, 4);
      const step = (now: number) => {
        const t = Math.min(1, (now - t0) / dur);
        window.scrollTo({ top: start + (target() - start) * ease(t), behavior: "instant" });
        if (t < 1) raf = requestAnimationFrame(step);
        else finish();
      };
      raf = requestAnimationFrame(step);
    };
    document.addEventListener("click", onClick);
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    return () => {
      stop();
      document.removeEventListener("click", onClick);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
    };
  }, []);

  useEffect(() => {
    const d = sheetRef.current;
    if (!d) return;
    if (menuOpen && !d.open) d.showModal();
    if (!menuOpen && d.open) d.close();
  }, [menuOpen]);

  const onCover = state.section === "cover";
  const currentItem = navItems.find((n) => n.id === state.section);
  const currentSub = currentItem?.children?.find((c) => c.id === state.sub);

  return (
    <>
      <a href="#about" className="skip-link">
        تخطَّ إلى المحتوى
      </a>

      <nav className="rail" aria-label="فهرس التقرير" data-hidden={onCover}>
        <a href="#cover" className="rail__mark" aria-label={meta.org}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset("/brand/mark-white.svg")!} alt="" width={26} height={26} />
        </a>
        <Toc state={state} />
        <SummaryTab />
      </nav>

      <div className="topbar" data-hidden={onCover}>
        <span className="topbar__current" aria-live="polite">
          <span className="topbar__chapter">{currentItem?.label}</span>
          {currentSub ? <span className="topbar__sub">{currentSub.label}</span> : null}
        </span>
        <button
          type="button"
          className="topbar__menu"
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          <IconMenu width={20} height={20} />
          الفهرس
        </button>
      </div>

      <dialog
        ref={sheetRef}
        className="sheet"
        aria-label="فهرس التقرير"
        onClose={() => setMenuOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) sheetRef.current?.close();
        }}
      >
        <div className="sheet__panel">
          <div className="sheet__head">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("/brand/logo-white.svg")!} alt={meta.org} width={130} height={64} />
            <button
              type="button"
              className="arrow-btn arrow-btn--glass"
              aria-label="إغلاق الفهرس"
              onClick={() => sheetRef.current?.close()}
            >
              <IconClose width={20} height={20} />
            </button>
          </div>
          <Toc state={state} onNavigate={() => sheetRef.current?.close()} />
          <SummaryTab />
        </div>
      </dialog>

      <SectionArrows />
    </>
  );
}
