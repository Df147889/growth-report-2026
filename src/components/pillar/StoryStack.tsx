"use client";

import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Achievement, Story } from "@/content/types";
import { IconArrowLeft, IconArrowRight } from "../Icons";
import { isWoman, personPhoto } from "@/content/media";
import { Media } from "../Media";
import { SectionHead } from "../SectionHead";
import { usePdfFlow } from "@/lib/pdfFlow";

const SWIPE = 70;

/**
 * قصص النجاح ثم أبرز المنجزات كبطاقات متراكبة: البطاقة الحالية في الأمام، وحواف التالية خلفها.
 * التنقل بالأزرار أو لوحة المفاتيح أو السحب الأفقي. كل بطاقة تعرض القصة كاملة مع صورتها والمساهمين فيها.
 */
export type Card = {
  id: string;
  kicker: string;
  kickerLead?: string;
  kickerLeadUnit?: string;
  kickerSuffix?: string;
  indexLabel?: string;
  title: string;
  whatWasDone: string;
  result: string;
  emphasis?: string;
  list?: string[];
  media?: string;
  figure?: string;
  contributors?: string[];
};

export function StoryStack({
  stories: storyItems,
  achievements = [],
  sectionId,
  pillarName,
}: {
  stories: Story[];
  achievements?: Achievement[];
  sectionId: string;
  pillarName: string;
}) {
  // المنجزات دائمًا بعد قصص النجاح
  const stories: Card[] = [
    ...storyItems,
    ...achievements.map((a) => ({ ...a, kicker: a.figure, figure: a.figure })),
  ];
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const deckRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const flow = usePdfFlow(); // تصدير PDF: كل البطاقات تحت بعضها
  const n = stories.length;

  const go = useCallback(
    (to: number) => {
      const next = Math.max(0, Math.min(n - 1, to));
      if (next === index) return;
      setDir(next > index ? 1 : -1);
      setIndex(next);
    },
    [index, n],
  );

  // ارتفاع المجموعة يتبع أطول بطاقة حتى لا يقفز المحتوى أسفلها
  useEffect(() => {
    const deck = deckRef.current;
    if (!deck) return;
    // كل البطاقات في الركائز الثلاث بارتفاع واحد = أطول بطاقة (يُقاس الارتفاع الطبيعي أولًا ثم يُثبّت)
    const measure = () => {
      const root = document.documentElement;
      root.style.removeProperty("--scard-h");
      const cards = Array.from(document.querySelectorAll<HTMLElement>(".stack__deck .scard"));
      const h = Math.max(0, ...cards.map((c) => c.offsetHeight));
      if (!h) return;
      root.style.setProperty("--scard-h", `${h}px`);
      document.querySelectorAll<HTMLElement>(".stack__deck").forEach((d) => {
        d.style.setProperty("--stack-h", `${h}px`);
        d.closest<HTMLElement>(".stories__layout")?.style.setProperty("--stories-h", `${h}px`);
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    deck.querySelectorAll(".scard").forEach((c) => ro.observe(c));
    return () => ro.disconnect();
  }, [index]);

  // القائمة الجانبية تتمرر داخليًا: يبقى عنوان البطاقة الحالية ظاهرًا فيها دون تحريك الصفحة
  useEffect(() => {
    const list = indexRef.current;
    const item = list?.children[index] as HTMLElement | undefined;
    if (!list || !item) return;
    const top = item.offsetTop; // القائمة هي الأصل الموضعي (position: relative)
    if (top < list.scrollTop) list.scrollTop = top;
    else if (top + item.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = top + item.offsetHeight - list.clientHeight;
  }, [index]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    // في الواجهة العربية: السحب لليسار = التالي، ولليمين = السابق
    if (info.offset.x < -SWIPE || info.velocity.x < -500) go(index + 1);
    else if (info.offset.x > SWIPE || info.velocity.x > 500) go(index - 1);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(index + 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(index - 1);
    }
  };

  const visible = stories.slice(index, index + 3);

  return (
    <section id={sectionId} className="scene scene--dark stories" aria-labelledby={`${sectionId}-title`}>
      <div className="container">
        <SectionHead
          id={`${sectionId}-title`}
          kicker={pillarName}
          title="قصص النجاح"
          aside={
            flow ? undefined : <div className="stories__controls">
              <button type="button" className="arrow-btn arrow-btn--glass" onClick={() => go(index - 1)} disabled={index === 0} aria-label="القصة السابقة">
                <IconArrowRight width={20} height={20} />
              </button>
              <span className="stories__counter num" aria-live="polite">
                {String(index + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
              </span>
              <button type="button" className="arrow-btn arrow-btn--glass" onClick={() => go(index + 1)} disabled={index === n - 1} aria-label="القصة التالية">
                <IconArrowLeft width={20} height={20} />
              </button>
            </div>
          }
        />

        {flow ? (
          <div className="stories__flow">
            {stories.map((s) => (
              <article key={s.id} className="scard scard--flow" data-front="true">
                <StoryCardBody s={s} />
              </article>
            ))}
          </div>
        ) : (
        <div className="stories__layout">
          <ol className="stories__index" aria-label="قائمة القصص" ref={indexRef}>
            {stories.map((s, i) => (
              <li key={s.id}>
                <button type="button" aria-current={i === index} onClick={() => go(i)}>
                  <span className="stories__idx num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="stories__idx-title">{s.indexLabel ?? [s.kickerLead, s.kickerLeadUnit, s.kicker].filter(Boolean).join(" ")}</span>
                  <span className="stories__idx-bar" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ol>

          <div className="stack" role="region" aria-roledescription="مجموعة بطاقات" aria-label="قصص النجاح" onKeyDown={onKeyDown}>
            <div className="stack__deck" ref={deckRef}>
              <AnimatePresence initial={false} custom={dir}>
                {visible
                  .map((s, depth) => {
                    const front = depth === 0;
                    return (
                      <motion.article
                        key={s.id}
                        className="scard"
                        data-front={front}
                        aria-hidden={!front}
                        inert={!front}
                        aria-roledescription="بطاقة"
                        aria-label={`${index + depth + 1} من ${n}: ${s.kickerLead ? `${s.kickerLead} ${s.kickerLeadUnit ? `${s.kickerLeadUnit} ` : ""}` : ""}${s.kicker}`}
                        custom={dir}
                        style={{ zIndex: 10 - depth }}
                        initial={reduce ? false : { opacity: 0, x: -60, scale: 0.92 }}
                        animate={{
                          opacity: depth > 1 ? 0.5 : depth === 1 ? 0.8 : 1,
                          x: -depth * 34,
                          y: depth * 14,
                          scale: 1 - depth * 0.06,
                          rotate: 0,
                        }}
                        variants={{
                          exit: (d: number) =>
                            reduce || d < 0
                              ? { opacity: 0, scale: 0.9, transition: { duration: 0.25 } }
                              : { x: -420, opacity: 0, rotate: -5, transition: { duration: 0.4 } },
                        }}
                        exit="exit"
                        transition={{ type: "spring", stiffness: 240, damping: 28 }}
                        drag={front && n > 1 ? "x" : false}
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.6}
                        onDragEnd={front ? onDragEnd : undefined}
                      >
                        <StoryCardBody s={s} />
                      </motion.article>
                    );
                  })
                  .reverse()}
              </AnimatePresence>
            </div>
            <p className="stack__hint">اسحب البطاقة أو استخدم الأسهم للتنقل بين القصص</p>
          </div>
        </div>
        )}
      </div>

    </section>
  );
}

/** محتوى بطاقة القصة أو المنجز: النص والمساهمون ثم الصورة. يُستخدم في الموقع وفي نسخة PDF. */
export function StoryCardBody({ s, priority = false }: { s: Card; priority?: boolean }) {
  return (
    <>
    <div className="scard__text">
      {/* العنوان الرئيسي وحده (هو نفسه في القائمة الجانبية)، دون عنوان فرعي */}
      <h3 className="scard__kicker">
        {s.kickerLead ? (
          <span className={`scard__kicker-lead${/^[\d+]/.test(s.kickerLead) ? "" : " scard__kicker-lead--text"}`}>
            {/^[\d+]/.test(s.kickerLead) ? <span className="num">{s.kickerLead}</span> : s.kickerLead}
            {s.kickerLeadUnit ? <span className="scard__kicker-unit">{s.kickerLeadUnit}</span> : null}
          </span>
        ) : null}
        {s.kicker}
        {s.kickerSuffix ? <small> {s.kickerSuffix}</small> : null}
      </h3>
      {/* المنجز: ما الذي تم والنتيجة في نص واحد، والنتيجة بارزة */}
      <div className="scard__block scard__block--impact">
        <h4 className="scard__h">المنجز</h4>
        {s.whatWasDone || s.result ? (
        <p className="scard__p">
          {s.whatWasDone ? <>{s.whatWasDone} </> : null}
          {s.emphasis && s.result.includes(s.emphasis) ? (
            // النتيجة بخط عادي، والجزء المهم منها فقط بخط عريض
            <>
              {s.result.slice(0, s.result.indexOf(s.emphasis))}
              <strong className="scard__impact">{s.emphasis}</strong>
              {s.result.slice(s.result.indexOf(s.emphasis) + s.emphasis.length)}
            </>
          ) : s.result ? (
            <strong className="scard__impact">{s.result}</strong>
          ) : null}
        </p>
        ) : null}
        {s.list?.length ? (
          <ul className={`scard__list ${s.list.length >= 6 ? "scard__list--cols" : ""}`}>
            {s.list.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        ) : null}
      </div>
      {s.contributors?.length ? (
        <div className="scard__people">
          <h4 className="scard__h">صنّاع النجاح</h4>
          <ul className={`scard__people-list ${s.contributors.length > 2 ? "scard__people-list--many" : ""}`}>
            {s.contributors.map((c) => {
              const photo = personPhoto(c);
              return (
                <li key={c} className="scard__person">
                  <span className={`scard__avatar ${photo ? "has-photo" : isWoman(c) ? "is-woman" : ""}`} aria-hidden="true">
                    {photo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={photo} alt="" width={160} height={160} loading={priority ? "eager" : "lazy"} />
                    ) : isWoman(c) ? (
                      // امرأة بحجاب (من ملف Asset 1.svg) بلون أيقونة الشخص نفسه
                      <svg className="scard__woman" viewBox="0 0 42.71 45" width="22" height="22" fill="currentColor">
                        <path d="M22.2,40.87c-3.42-.74-6.81-1.9-9.45-4.25-1.95-1.74-3.06-4.18-3.04-6.81,0-1.12.36-2.17,1.05-3.08,1.85,3.07,4.54,4.99,7.69,6.44l3.28,1.51c.79.36,1.52.83,2.13,1.42.36.35.85.43,1.18.06.31-.34.21-.85-.16-1.18-1.02-.94-2.22-1.55-3.5-2.12-1.6-.71-3.14-1.4-4.64-2.29-5.06-3-6.81-7.98-7.16-13.65s1.07-11.19,5.71-14.82c3.67-2.87,8.75-2.8,12.34.16,2.39,1.97,4.07,4.56,4.87,7.6,1.55,5.92.34,11.36-2.19,16.81-.42.9-.88,1.7-1.42,2.53-.16.24-.21.64-.04.9.12.19.43.35.73.33.28-.02.53-.31.7-.63,6.72.43,12.24,6.32,12.37,12.95l.05,2.26h-12.65c-1.3-2.48-5.13-3.53-7.87-4.12ZM30.8,18.11c-.94-5.62-4.26-9.29-9.91-10.61.73-.38,1.42-.61,2.14-.86.4-.13.55-.6.43-.93-.13-.36-.54-.6-.97-.46-5.85,1.86-9.7,6.88-10.61,12.93.26,2.95,1.13,6.08,3,8.37,1.64,2.01,4.12,3.28,6.75,3.17,2.34-.09,4.42-1.18,5.94-2.89,2.06-2.32,3-5.67,3.24-8.73Z" />
                        <path d="M21.71,42.3c2.19.47,4.92,1.16,6.5,2.69H0c.12-4.68,1.29-8.84,5.68-11,.97-.46,1.95-.79,3.01-1.05,1.68,5.64,7.7,8.19,13.02,9.35Z" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                        <circle cx="12" cy="8.5" r="4" />
                        <path d="M4 20.5c.8-4 4-6 8-6s7.2 2 8 6z" />
                      </svg>
                    )}
                  </span>
                  <span className="scard__person-name">{c}</span>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </div>
    <div className="scard__media">
      {s.media ? (
        <Media id={s.media} sizes="(min-width: 1000px) 420px, 90vw" priority={priority} />
      ) : (
        <div className="scard__figure num">{s.figure}</div>
      )}
    </div>
    </>
  );
}
