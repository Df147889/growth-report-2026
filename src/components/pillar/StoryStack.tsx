"use client";

import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Achievement, Story } from "@/content/types";
import { IconArrowLeft, IconArrowRight } from "../Icons";
import { isWoman, personPhoto } from "@/content/media";
import { Media } from "../Media";
import { SectionHead } from "../SectionHead";

const SWIPE = 70;

/**
 * قصص النجاح ثم أبرز المنجزات كبطاقات متراكبة: البطاقة الحالية في الأمام، وحواف التالية خلفها.
 * التنقل بالأزرار أو لوحة المفاتيح أو السحب الأفقي. كل بطاقة تعرض القصة كاملة مع صورتها والمساهمين فيها.
 */
export type Card = {
  id: string;
  kicker: string;
  kickerSuffix?: string;
  title: string;
  whatWasDone: string;
  result: string;
  emphasis?: string;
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
    const measure = () => {
      const h = Math.max(...Array.from(deck.querySelectorAll<HTMLElement>(".scard")).map((c) => c.offsetHeight));
      deck.style.setProperty("--stack-h", `${h}px`);
      deck.closest<HTMLElement>(".stories__layout")?.style.setProperty("--stories-h", `${h}px`);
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
            <div className="stories__controls">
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

        <div className="stories__layout">
          <ol className="stories__index" aria-label="قائمة القصص" ref={indexRef}>
            {stories.map((s, i) => (
              <li key={s.id}>
                <button type="button" aria-current={i === index} onClick={() => go(i)}>
                  <span className="stories__idx num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="stories__idx-title">{s.title}</span>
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
                        aria-label={`${index + depth + 1} من ${n}: ${s.title}`}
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
      </div>

    </section>
  );
}

/** محتوى بطاقة القصة أو المنجز: النص والمساهمون ثم الصورة. يُستخدم في الموقع وفي نسخة PDF. */
export function StoryCardBody({ s, priority = false }: { s: Card; priority?: boolean }) {
  return (
    <>
    <div className="scard__text">
      <p className="scard__kicker">
        {s.kicker}
        {s.kickerSuffix ? <small> {s.kickerSuffix}</small> : null}
      </p>
      <h3 className="scard__title">{s.title}</h3>
      {/* ما الذي تم والنتيجة في نص واحد، والنتيجة بارزة */}
      <div className="scard__block scard__block--impact">
        <p className="scard__p">
          {s.whatWasDone ? <>{s.whatWasDone} </> : null}
          {s.emphasis && s.result.includes(s.emphasis) ? (
            // النتيجة بخط عادي، والجزء المهم منها فقط بخط عريض
            <>
              {s.result.slice(0, s.result.indexOf(s.emphasis))}
              <strong className="scard__impact">{s.emphasis}</strong>
              {s.result.slice(s.result.indexOf(s.emphasis) + s.emphasis.length)}
            </>
          ) : (
            <strong className="scard__impact">{s.result}</strong>
          )}
        </p>
      </div>
      {s.contributors?.length ? (
        <div className="scard__people">
          <h4 className="scard__h">صنّاع النجاح</h4>
          <ul className={`scard__people-list ${s.contributors.length > 2 ? "scard__people-list--many" : ""}`}>
            {s.contributors.map((c) => {
              const photo = personPhoto(c);
              return (
                <li key={c} className="scard__person">
                  <span className={`scard__avatar ${photo ? "has-photo" : ""}`} aria-hidden="true">
                    {photo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={photo} alt="" width={160} height={160} loading={priority ? "eager" : "lazy"} />
                    ) : isWoman(c) ? (
                      // امرأة بحجاب: الحجاب يلف الوجه وينسدل على الكتفين، والوجه بلون فاتح من ألوان التقرير
                      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                        <path d="M12 2.6C7.9 2.6 5.4 5.8 5.4 9.6c0 2.4.4 3.9-.6 5.4C3.6 16.6 2.9 18.6 2.7 21h18.6c-.2-2.4-.9-4.4-2.1-6-1-1.5-.6-3-.6-5.4 0-3.8-2.5-7-6.6-7z" />
                        <ellipse cx="12" cy="9.8" rx="3.4" ry="4" fill="#C9DDEB" />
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
