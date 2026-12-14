import type { Pillar } from "@/content/types";
import { CategoryChart } from "../charts/CategoryChart";
import { EntityTypeChart } from "../charts/EntityTypeChart";
import { CountUp, Reveal } from "../motion";
import { MapExplorer } from "./MapExplorer";

/**
 * بداية فصل الركيزة و«المشهد العام» (اسمه في الفهرس الجانبي فقط):
 * العنوان والسؤال والمقدمة والرقم الرئيسي يمينًا، والخريطة يسارًا،
 * ثم التوزيع حسب النوع والتصنيفات الرئيسية متجاورين.
 */
export function SnapshotScene({ pillar, sectionId }: { pillar: Pillar; sectionId: string }) {
  const snapshot = pillar.snapshot;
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
              <Reveal delay={0.12}>
                <p className="gsnap__intro">{snapshot.intro}</p>
              </Reveal>
              {h ? (
                <Reveal className="gsnap__hero" delay={0.18}>
                  <CountUp className="gsnap__hero-value" value={h.value} display={h.display} />
                  <p className="gsnap__hero-label">{h.label}</p>
                </Reveal>
              ) : null}
            </div>

            {snapshot.regionGrowth ? (
              <Reveal className="gsnap__map" delay={0.1}>
                <MapExplorer data={snapshot.regionGrowth} id={`${sectionId}-map`} />
              </Reveal>
            ) : null}
          </div>

          <div className="gsnap__pair">
            {snapshot.entityTypes ? (
              <Reveal>
                <EntityTypeChart data={snapshot.entityTypes} id={`${sectionId}-types`} />
              </Reveal>
            ) : null}
            {snapshot.categories ? (
              <Reveal delay={0.1}>
                <CategoryChart data={snapshot.categories} id={`${sectionId}-cats`} />
              </Reveal>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
