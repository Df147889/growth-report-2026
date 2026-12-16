import type { Pillar } from "@/content/types";
import { CategoryChart } from "../charts/CategoryChart";
import { EntityTypeChart } from "../charts/EntityTypeChart";
import { QuarterTrendChart } from "../charts/QuarterTrendChart";
import { CountUp, Reveal } from "../motion";
import { MapExplorer } from "./MapExplorer";

/**
 * بداية فصل الركيزة و«المشهد العام» (اسمه في الفهرس الجانبي فقط):
 * العنوان والسؤال والمقدمة بعرض الصفحة، ثم ثلاث بطاقات:
 * الخريطة (ومعها الرقم الرئيسي)، والتوزيع حسب النوع، والتوزيع حسب التصنيف.
 */
export function SnapshotScene({ pillar, sectionId }: { pillar: Pillar; sectionId: string }) {
  const snapshot = pillar.snapshot;
  if (!snapshot) return null;
  const h = snapshot.headline;
  return (
    <section id={sectionId} className="snapshot gsnap" aria-label={snapshot.kicker}>
      <div className="scene gsnap__scene">
        <div className="container gsnap__inner">
          <div className="gsnap__top">
            <div className="gsnap__lead">
              <Reveal>
                <h2 id={`${pillar.id}-title`} className="opener__name gsnap__name">
                  {pillar.name}
                </h2>
              </Reveal>
              <Reveal delay={0.06}>
                <p className="opener__question gsnap__question">{pillar.question}</p>
              </Reveal>
              {snapshot.intro ? (
                <Reveal delay={0.12}>
                  <p className="gsnap__intro">{snapshot.intro}</p>
                </Reveal>
              ) : null}
            </div>
          </div>

          <div className={`gsnap__pair gsnap__trio${snapshot.entityTypes || snapshot.trend ? "" : " gsnap__trio--duo"}`}>
            {snapshot.regionGrowth ? (
              <Reveal className="gsnap__map">
                <MapExplorer
                  data={snapshot.regionGrowth}
                  id={`${sectionId}-map`}
                  lead={
                    h ? (
                      <div className="gsnap__hero">
                        {/* القيمة غير المتوفرة بعد (مثل «00%») تُكتب كما هي دون عدّاد */}
                        {h.value ? (
                          <CountUp className="gsnap__hero-value" value={h.value} display={h.display} />
                        ) : (
                          <span className="gsnap__hero-value num">{h.display}</span>
                        )}
                        <p className="gsnap__hero-label">{h.label}</p>
                      </div>
                    ) : null
                  }
                />
              </Reveal>
            ) : null}
            {snapshot.entityTypes ? (
              <Reveal delay={0.08}>
                <EntityTypeChart data={snapshot.entityTypes} id={`${sectionId}-types`} />
              </Reveal>
            ) : null}
            {snapshot.trend ? (
              <Reveal delay={0.08}>
                <QuarterTrendChart data={snapshot.trend} id={`${sectionId}-trend`} />
              </Reveal>
            ) : null}
            {snapshot.categories ? (
              <Reveal delay={0.16}>
                <CategoryChart data={snapshot.categories} id={`${sectionId}-cats`} />
              </Reveal>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
