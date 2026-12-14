"use client";

import { useState } from "react";
import { pillars, pillarsIntro } from "@/content/report";
import { IconArrowLeft } from "../Icons";
import { Media } from "../Media";
import { Reveal } from "../motion";
import { SectionHead } from "../SectionHead";

/**
 * فاصل الركائز: ثلاث بطاقات تتسع البطاقة النشطة منها لتعرض تعريفها وصورتها.
 * الركيزة المنشورة رابط لفصلها؛ البقية تعريف فقط في هذه المرحلة.
 */
export function PillarsDivider() {
  const [active, setActive] = useState(pillars.find((p) => p.available)?.id ?? pillars[0].id);

  return (
    <section id="pillars" className="scene scene--light pillars" data-nav-section="pillars" aria-labelledby="pillars-title">
      <div className="container">
        <SectionHead id="pillars-title" kicker={pillarsIntro.kicker} title={pillarsIntro.heading} lead={pillarsIntro.intro} />

        <ol className="prail">
          {pillars.map((p, i) => {
            const isActive = active === p.id;
            const body = (
              <>
                {/* الصورة ممتدة على البطاقة كاملة: مضبّبة وهي مغلقة، وواضحة عند فتحها */}
                <div className="ptile__bg" aria-hidden="true">
                  <Media id={p.media} sizes="(min-width: 900px) 60vw, 100vw" tone="dark" />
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
              <Reveal as="li" key={p.id} delay={i * 0.08} className={`prail__item ${isActive ? "is-active" : ""}`}>
                <div
                  className="prail__hit"
                  onMouseEnter={() => setActive(p.id)}
                  onFocusCapture={() => setActive(p.id)}
                  onClick={() => setActive(p.id)}
                >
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
