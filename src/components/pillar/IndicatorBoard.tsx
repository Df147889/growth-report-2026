import type { ComponentType, SVGProps } from "react";
import { about } from "@/content/report";
import type { Indicator, Pillar } from "@/content/types";
import { IconBank, IconCoins, IconGrowth, IconHandshake, IconLicense, IconTarget, IconTeam } from "../Icons";
import { Reveal } from "../motion";
import { SectionHead } from "../SectionHead";
import { TrendTriangle } from "../Trend";

/** قيمة فيها كلمة (مثل «8 أيام»): تُقرأ من اليمين فيأتي الرقم قبل الكلمة. */
const numDir = (v: string) => (/[\u0600-\u06FF]/.test(v) ? "rtl" : undefined);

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
export function difference(ind: Indicator) {
  if (ind.deviationDisplay) return ind.deviationDisplay;
  const t = ind.target;
  if (!t) return null;
  const v = ind.reportedDeviation != null ? parseFloat(ind.reportedDeviation) : ((ind.value - t.value) / t.value) * 100;
  if (Number.isNaN(v)) return null;
  return { dir: v > 0 ? "up" : v < 0 ? "down" : "same", text: `${pct.format(Math.abs(v))}%` } as const;
}

/** معنى الرموز كما في مفتاح التقرير. */
const DIR_LABEL = { up: "تجاوز المستهدف", down: "لم يحقق المستهدف", same: "حقق المستهدف" } as const;

function DirMark({ dir }: { dir: "up" | "down" | "same" }) {
  return dir === "same" ? <span className="kpi__dash" aria-hidden="true" /> : <TrendTriangle up={dir === "up"} />;
}

/** مفتاح الرموز فوق البطاقات. */
export function DiffLegend() {
  return (
    <ul className="kpi-legend" aria-label="مفتاح الرموز">
      {(["up", "same", "down"] as const).map((d) => (
        <li key={d} className={`kpi-legend__item kpi-legend__item--${d}`}>
          <DirMark dir={d} />
          {DIR_LABEL[d]}
        </li>
      ))}
    </ul>
  );
}

/** بطاقة المؤشر: أيقونة واسم، ثم المستهدف والمحقق في خانتين متطابقتين، ونسبة الاختلاف شارة صغيرة بجانب المحقق. */
export function IndicatorCard({ ind, delay, index }: { ind: Indicator; delay: number; index: number }) {
  const Icon = ICONS[ind.id] ?? FALLBACK_ICONS[index % FALLBACK_ICONS.length];
  const diff = difference(ind);
  return (
    <Reveal as="li" className="kpi" delay={delay}>
      <div className="kpi__head">
        <span className="kpi__icon" aria-hidden="true">
          <Icon width={24} height={24} />
        </span>
        <p className="kpi__label">
          {ind.label}
          {ind.labelNote ? <small className="kpi__label-note">{ind.labelNote}</small> : null}
        </p>
      </div>
      <dl className="kpi__pair">
        {ind.target ? (
          <div className="kpi__cell kpi__cell--target">
            <dt className="kpi__tag">المستهدف</dt>
            <dd className="kpi__num num" style={numDir(ind.target.display) ? { direction: "rtl" } : undefined}>{ind.target.display}</dd>
          </div>
        ) : null}
        <div className={`kpi__cell kpi__cell--actual ${diff ? `kpi__cell--${diff.dir}` : ""}`}>
          <dt className="kpi__tag">
            المحقق
            {diff ? (
              <span className={`kpi__diff kpi__diff--${diff.dir}`}>
                <DirMark dir={diff.dir} />
                <span className="num" dir="ltr">
                  {diff.text}
                </span>
                <span className="sr-only">{DIR_LABEL[diff.dir]}</span>
              </span>
            ) : null}
          </dt>
          <dd className="kpi__num num" style={numDir(ind.display) ? { direction: "rtl" } : undefined}>{ind.display}</dd>
        </div>
      </dl>
      {ind.note ? <p className="kpi__note">{ind.note}</p> : null}
    </Reveal>
  );
}

export function IndicatorBoard({ pillar, sectionId, opensChapter = false }: { pillar: Pillar; sectionId: string; opensChapter?: boolean }) {
  const { indicators } = pillar;
  const titleId = opensChapter ? `${pillar.id}-title` : `${sectionId}-title`;
  return (
    <section id={sectionId} className={`scene scene--light indicators ${opensChapter ? "indicators--opens" : ""}`} aria-labelledby={titleId}>
      <div className="container">
        {opensChapter ? (
          <div className="gsnap__lead indicators__lead">
            <Reveal>
              <h2 id={titleId} className="opener__name gsnap__name">
                {pillar.name}
              </h2>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="opener__question gsnap__question">{pillar.question}</p>
            </Reveal>
          </div>
        ) : (
          <SectionHead id={titleId} kicker={pillar.name} title="أبرز المؤشرات" />
        )}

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
                  {indicators.stakeholders.map((s) => {
                    const detail = about.audiences.find((a) => a.name === s)?.detail;
                    return (
                      <span key={s} className="chip chip--aud">
                        <span className="chip__name">{s}</span>
                        {detail && <span className="chip__detail">{detail}</span>}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>

          <div className="kpis-wrap">
            <ul className="icards kpis">
              {indicators.items.map((ind, i) => (
                <IndicatorCard key={ind.id} ind={ind} index={i} delay={(i % 3) * 0.08} />
              ))}
            </ul>
            <DiffLegend />
          </div>
        </div>
      </div>
    </section>
  );
}
