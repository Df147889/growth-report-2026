import type { Pillar } from "@/content/types";
import { CategoryChart } from "../charts/CategoryChart";
import { EntityTypeChart } from "../charts/EntityTypeChart";
import { QuarterTrendChart } from "../charts/QuarterTrendChart";
import { ServiceSatisfactionChart } from "../charts/ServiceSatisfactionChart";
import { CountUp, Reveal } from "../motion";
import { MapExplorer } from "./MapExplorer";
import { SupervisorLogos } from "./SupervisorLogos";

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
              {snapshot.intro ? (
                <Reveal delay={0.12}>
                  <p className="gsnap__intro">{snapshot.intro}</p>
                </Reveal>
              ) : null}
            </div>
          </div>

          {/* الوحدات الإشرافية: مربع مستقل بعرض الصفحة فوق الخريطة والتوزيع */}
          {snapshot.supervisors ? (
            <Reveal className="gsnap__sup">
              <SupervisorLogos data={snapshot.supervisors} id={`${sectionId}-supervisors`} />
            </Reveal>
          ) : null}

          <div
            // محطة لسهم التنقل عندما يسبقها مربع الوحدات الإشرافية
            id={snapshot.supervisors ? `${sectionId}-more` : undefined}
            className={`gsnap__pair gsnap__trio${snapshot.entityTypes || snapshot.trend || snapshot.services ? "" : " gsnap__trio--duo"}`}
          >
            {snapshot.entityTypes ? (
              <Reveal className="gsnap__types">
                <EntityTypeChart data={snapshot.entityTypes} id={`${sectionId}-types`} />
              </Reveal>
            ) : null}
            {snapshot.services ? (
              <Reveal className="gsnap__types">
                <ServiceSatisfactionChart data={snapshot.services} id={`${sectionId}-services`} />
              </Reveal>
            ) : null}
            {snapshot.regionGrowth ? (
              <Reveal className="gsnap__map" delay={0.08}>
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
                        {h.label ? <p className="gsnap__hero-label">{h.label}</p> : null}
                      </div>
                    ) : null
                  }
                />
              </Reveal>
            ) : null}
            {snapshot.trend ? (
              <Reveal delay={0.08}>
                <QuarterTrendChart data={snapshot.trend} id={`${sectionId}-trend`} />
              </Reveal>
            ) : null}
            {snapshot.categories ? (
              <Reveal className="gsnap__cats" delay={0.16}>
                <CategoryChart data={snapshot.categories} id={`${sectionId}-cats`} />
              </Reveal>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
