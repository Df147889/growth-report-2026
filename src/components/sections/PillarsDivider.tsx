"use client";

import { useEffect, useRef } from "react";
import { pillars, pillarsIntro } from "@/content/report";
import { getMedia } from "@/content/media";
import { IconArrowLeft } from "../Icons";
import { Reveal } from "../motion";
import { SectionHead } from "../SectionHead";

/**
 * فاصل الركائز: ثلاث بطاقات مفتوحة بالحجم نفسه، تعرض كل منها تعريفها وصورتها.
 * الركيزة المنشورة رابط لفصلها؛ البقية تعريف فقط في هذه المرحلة.
 */
// getMedia يضيف مسار الموقع (basePath) بنفسه
const coverSrc = getMedia("cover").src ?? "";

export function PillarsDivider() {
  const railRef = useRef<HTMLOListElement>(null);
  // كل بطاقة تعرض جزءها من صورة واحدة بمقاس الشريط كاملًا
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const place = () => {
      rail.querySelectorAll<HTMLElement>(".prail__item").forEach((li) => {
        const img = li.querySelector<HTMLElement>(".ptile__cover");
        if (!img) return;
        img.style.width = `${rail.clientWidth}px`;
        img.style.height = `${rail.clientHeight}px`;
        img.style.left = `${-li.offsetLeft}px`;
        img.style.top = `${-li.offsetTop}px`;
      });
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(rail);
    rail.querySelectorAll(".prail__item").forEach((li) => ro.observe(li));
    return () => ro.disconnect();
  }, []);
  return (
    <section id="pillars" className="scene scene--light pillars" data-nav-section="pillars" aria-labelledby="pillars-title">
      <div className="container">
        <SectionHead id="pillars-title" title={pillarsIntro.heading} lead={pillarsIntro.intro} />

        <ol ref={railRef} className="prail">
          {pillars.map((p, i) => {
            const body = (
              <>
                {/* الصورة ممتدة على البطاقة كاملة */}
                <div className="ptile__bg" aria-hidden="true">
                  {/* صورة الغلاف نفسها ممتدة على البطاقات الثلاث كأنها خلفية واحدة */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="ptile__cover" src={coverSrc} alt="" loading="lazy" decoding="async" />
                </div>
                <div className="ptile__shade" aria-hidden="true" />
                <div className="ptile__text">
                  <span className="ptile__num num">{p.number}</span>
                  <h3 className="ptile__name">{p.name}</h3>
                  <div className="ptile__more">
                    <div className="ptile__more-inner">
                      <p className="ptile__def">{p.definition}</p>
                      {p.available ? (
                        <span className="ptile__foot">
                          <span className="ptile__cta-label">ابدأ الفصل</span>
                          <span className="arrow-btn">
                            <IconArrowLeft width={20} height={20} />
                          </span>
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>
              </>
            );
            return (
              <Reveal as="li" key={p.id} delay={i * 0.08} className="prail__item is-active">
                <div className="prail__hit">
                  {p.available ? (
                    <a href={`#${p.id}`} className={`ptile ptile--${p.id}`}>
                      {body}
                    </a>
                  ) : (
                    <div className={`ptile ptile--${p.id}`} tabIndex={0}>
                      {body}
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
