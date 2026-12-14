import type { ComponentType, SVGProps } from "react";
import type { Indicator, Pillar } from "@/content/types";
import { IconBank, IconCoins, IconGrowth, IconHandshake, IconLicense, IconTarget, IconTeam } from "../Icons";
import { Reveal } from "../motion";
import { SectionHead } from "../SectionHead";
import { TrendTriangle } from "../Trend";

/** أيقونة مختلفة لكل مؤشر. */
const ICONS: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  "npo-growth": IconGrowth,
  "priority-npos": IconTarget,
  "gdp-share": IconBank,
  "specialized-npos": IconLicense,
  "family-funds": IconTeam,
  "community-funds": IconHandshake,
};
const FALLBACK_ICONS = [IconGrowth, IconTarget, IconBank, IconLicense, IconTeam, IconHandshake, IconCoins];

const pct = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** نسبة الاختلاف عن المستهدف: كما وردت في التقرير، وإلا تُحسب. */
function difference(ind: Indicator) {
  if (ind.deviationDisplay) return ind.deviationDisplay;
  const t = ind.target;
  if (!t) return null;
  const v = ind.reportedDeviation != null ? parseFloat(ind.reportedDeviation) : ((ind.value - t.value) / t.value) * 100;
  if (Number.isNaN(v)) return null;
  return { dir: v > 0 ? "up" : v < 0 ? "down" : "same", text: `${pct.format(Math.abs(v))}%` } as const;
}

/** بطاقة المؤشر: أيقونة، الاسم، المحقق، المستهدف، ونسبة الاختلاف مع سهم (أو شرطة رمادية إن لم يتغير). */
function IndicatorCard({ ind, delay, index }: { ind: Indicator; delay: number; index: number }) {
  const Icon = ICONS[ind.id] ?? FALLBACK_ICONS[index % FALLBACK_ICONS.length];
  const diff = difference(ind);
  return (
    <Reveal as="li" className="kpi" delay={delay}>
      <div className="kpi__head">
        <span className="kpi__icon" aria-hidden="true">
          <Icon width={28} height={28} />
        </span>
        <p className="kpi__label">{ind.label}</p>
      </div>
      {diff ? (
        <span className={`kpi__diff kpi__diff--${diff.dir}`}>
          {diff.dir === "same" ? <span className="kpi__dash" aria-hidden="true" /> : <TrendTriangle up={diff.dir === "up"} />}
          <span className="num" dir="ltr">
            {diff.text}
          </span>
          <span className="sr-only">{diff.dir === "up" ? "أعلى من المستهدف" : diff.dir === "down" ? "أقل من المستهدف" : "مطابق للمستهدف"}</span>
        </span>
      ) : null}
      {/* المستهدف والمحقق جنبًا إلى جنب وبالحجم نفسه */}
      <dl className="kpi__pair">
        {ind.target ? (
          <div className="kpi__cell">
            <dt className="kpi__tag">المستهدف</dt>
            <dd className="kpi__num num">{ind.target.display}</dd>
          </div>
        ) : null}
        <div className="kpi__cell kpi__cell--done">
          <dt className="kpi__tag">المحقق</dt>
          <dd className="kpi__num num">{ind.display}</dd>
        </div>
      </dl>
    </Reveal>
  );
}

export function IndicatorBoard({ pillar, sectionId }: { pillar: Pillar; sectionId: string }) {
  const { indicators } = pillar;
  return (
    <section id={sectionId} className="scene scene--light indicators" aria-labelledby={`${sectionId}-title`}>
      <div className="container">
        <SectionHead id={`${sectionId}-title`} kicker={pillar.name} title="المؤشرات" lead={indicators.heading} />

        <div className="indicators__grid">
          <Reveal className="ibrief">
            <p className="ibrief__intro">{indicators.intro}</p>
            <ol className="ibrief__list">
              {indicators.bullets.map((b, i) => (
                <li key={b.lead}>
                  <span className="ibrief__n num">{String(i + 1).padStart(2, "0")}</span>
                  <p>
                    <strong>{b.lead}</strong>
                    {b.rest}
                  </p>
                </li>
              ))}
            </ol>
            <div className="ibrief__meta">
              <div>
                <span className="ibrief__meta-title">أصحاب المصلحة الرئيسيون</span>
                <div className="chips">
                  {indicators.stakeholders.map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <span className="ibrief__meta-title">الإدارات المساهمة</span>
                <div className="chips">
                  {indicators.departments.map((s) => (
                    <span key={s} className="chip chip--outline">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <ul className="icards kpis">
            {indicators.items.map((ind, i) => (
              <IndicatorCard key={ind.id} ind={ind} index={i} delay={(i % 3) * 0.08} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
