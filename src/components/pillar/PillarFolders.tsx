"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { usePdfFlow } from "@/lib/pdfFlow";
import { pillars } from "@/content/report";

/** ألوان الملفات: تدرج من كحلي الركيزة الأولى نحو أزرق المنصة، والنص أبيض في الثلاثة. */
export const FOLDER_COLORS = [
  { bg: "#262B47", ink: "#FFFFFF", soft: "rgba(255,255,255,.78)", accent: "#99BDD3" },
  { bg: "#2C4068", ink: "#FFFFFF", soft: "rgba(255,255,255,.8)", accent: "#99BDD3" },
  { bg: "#2E5683", ink: "#FFFFFF", soft: "rgba(255,255,255,.82)", accent: "#B8D0E3" },
];

/**
 * الركائز الثلاث ملفات مغلقة متراكبة. يُفتح الملف بالنقر على لسانه أو بطاقته،
 * أو تلقائيًا للركيزة الأولى عند متابعة التمرير بعد الملفات.
 * لون اللسان يمتد على الملف كاملًا ويحيط بمحتوى الركيزة عند فتحها.
 */
export function PillarFolders({ chapters }: { chapters: Record<string, ReactNode> }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const flow = usePdfFlow(); // تصدير PDF: كل الركائز مفتوحة
  const [settled, setSettled] = useState<string | null>(null); // اكتمل الفتح: يُرفع القص ليعمل التثبيت داخل الفصل
  const autoDone = useRef(false);
  const rootRef = useRef<HTMLElement>(null);
  const firstOpenable = pillars.find((p) => p.available && chapters[p.id])?.id ?? null;

  const open = useCallback((id: string) => {
    autoDone.current = true;
    setOpenId(id);
  }, []);

  /**
   * فتح بالنقر: يبقى القارئ في بداية الركيزة. إغلاق ركيزة مفتوحة فوقها يقصّر الصفحة
   * أثناء الحركة، فنثبّت رأس الملف أسفل الشريط العلوي حتى تكتمل الحركة.
   */
  const openPinned = useCallback(
    (id: string) => {
      open(id);
      const el = rootRef.current?.querySelector<HTMLElement>(`[data-pillar="${id}"]`);
      if (!el) return;
      const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const until = performance.now() + 1000;
      const pin = () => {
        const top = el.getBoundingClientRect().top + window.scrollY - pad;
        if (Math.abs(window.scrollY - top) > 1) window.scrollTo({ top, behavior: "instant" });
        if (performance.now() < until) requestAnimationFrame(pin);
      };
      requestAnimationFrame(pin);
    },
    [open],
  );

  // بعد الفتح يُرفع القص (عند انتهاء الحركة، أو فورًا مع «تقليل الحركة»)
  useEffect(() => {
    if (!openId) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = window.setTimeout(() => setSettled(openId), reduce ? 0 : 900);
    return () => window.clearTimeout(t);
  }, [openId]);

  // فتح من الفهرس أو أي رابط داخلي: يرسل SiteChrome حدث «folder-open» قبل التمرير
  useEffect(() => {
    const onOpen = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (id && chapters[id]) open(id);
    };
    window.addEventListener("folder-open", onOpen);
    return () => window.removeEventListener("folder-open", onOpen);
  }, [chapters, open]);

  // متابعة التمرير بعد الملفات تفتح الركيزة الأولى
  useEffect(() => {
    if (!firstOpenable) return;
    let lastY = window.scrollY;
    const tryOpen = () => {
      if (autoDone.current || openId) return;
      const el = rootRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      // يُفتح بعد أن يرى القارئ الملفات كاملة ويتابع التمرير بعدها
      if (r.bottom < window.innerHeight * 0.8) open(firstOpenable);
    };
    const onScroll = () => {
      const y = window.scrollY;
      if (y > lastY) tryOpen();
      lastY = y;
    };
    const onWheel = (e: WheelEvent) => {
      if (e.deltaY <= 0 || autoDone.current || openId) return;
      const el = rootRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom && r.top < window.innerHeight * 0.5) open(firstOpenable);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
    };
  }, [firstOpenable, openId, open]);

  return (
    <section ref={rootRef} id="folders" className={`folders ${openId ? "has-open" : ""}`} aria-label="ركائز قطاع النمو">
      {pillars.map((p, i) => {
        const c = FOLDER_COLORS[i % FOLDER_COLORS.length];
        const content = chapters[p.id];
        const isOpen = flow || openId === p.id;
        const style = {
          "--fc": c.bg,
          "--fc-ink": c.ink,
          "--fc-soft": c.soft,
          "--fc-accent": c.accent,
          "--tab-i": i,
          zIndex: i + 1,
        } as CSSProperties;
        const tabInner = (
          <>
            <span className="folder__tab-num num">{p.number}</span>
            <span className="folder__tab-name">{p.name}</span>
          </>
        );
        return (
          <div
            key={p.id}
            data-pillar={p.id}
            className={`folder ${isOpen ? "is-open" : ""} ${(flow || settled === p.id) && isOpen ? "is-settled" : ""} ${content ? "is-openable" : ""}`}
            style={style}
          >
            {content ? (
              <button
                type="button"
                className="folder__tab"
                aria-expanded={isOpen}
                aria-controls={`${p.id}-folder`}
                onClick={() => {
                  if (isOpen) {
                    setOpenId(null);
                    setSettled(null);
                  } else openPinned(p.id);
                }}
              >
                {tabInner}
              </button>
            ) : (
              <div className="folder__tab">{tabInner}</div>
            )}
            <div className="folder__body">
              <div
                className="folder__head"
                onClick={content && !isOpen ? () => openPinned(p.id) : undefined}
                aria-hidden={isOpen || undefined}
              >
                <h3 className="folder__name">{p.name}</h3>
                <p className="folder__def">{p.definition}</p>
              </div>
              {content ? (
                <div
                  id={`${p.id}-folder`}
                  className="folder__content"
                  inert={!isOpen}
                  onTransitionEnd={(e) => {
                    if (e.target === e.currentTarget && isOpen) setSettled(p.id);
                  }}
                >
                  <div className="folder__content-inner">{content}</div>
                </div>
              ) : null}
            </div>
          </div>
        );
      })}
    </section>
  );
}
