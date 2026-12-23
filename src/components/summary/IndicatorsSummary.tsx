"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/lib/asset";
import { getMedia } from "@/content/media";
import { usePdfFlow } from "@/lib/pdfFlow";
import { navItems } from "@/content/navigation";
import { enablementPillar, growthPillar, meta, satisfactionPillar, summaryExtra } from "@/content/report";
import type { Indicator } from "@/content/types";
import { navIcons, SummaryTab } from "../chrome/SiteChrome";
import { DiffLegend, difference, IndicatorCard } from "../pillar/IndicatorBoard";
import { SiteFooter } from "../sections/SiteFooter";
import { IconArrowDown } from "../Icons";

/** ملف PDF الملخص يُولَّد عند كل نشر من هذه الصفحة (scripts/pdf-flow.mjs). */
const PDF_FILE = "/indicators-summary-2026.pdf";
const PDF_NAME = `ملخص المؤشرات - ${meta.reportTitle}.pdf`;

const groups: { id: string; number: string; name: string; items: Indicator[] }[] = [
  ...[growthPillar, enablementPillar, satisfactionPillar].map((p) => ({ id: p.id, number: p.number, name: p.name, items: p.indicators.items })),
  { id: "corporate", number: "04", name: summaryExtra.title, items: summaryExtra.items },
];
const all = groups.flatMap((g) => g.items);
const count = (dir: "up" | "same" | "down") => all.filter((i) => difference(i)?.dir === dir).length;
const coverSrc = getMedia("cover").src ?? "";

/** تمييز العدد في العربية: مؤشر واحد، مؤشران، 3–10 مؤشرات، 11 فأكثر مؤشرًا. */
const countLabel = (n: number) => (n === 1 ? "مؤشر" : n === 2 ? "مؤشران" : n <= 10 ? "مؤشرات" : "مؤشرًا");

/** بطاقات الركائز بتصميم بطاقات الصفحة الرئيسية: صورة الغلاف ممتدة على البطاقات كأنها خلفية واحدة. */
function PillarCounts() {
  const railRef = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const place = () => {
      rail.querySelectorAll<HTMLElement>(".isum__ptile").forEach((li) => {
        const img = li.querySelector<HTMLElement>(".isum__pcover");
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
    return () => ro.disconnect();
  }, []);
  return (
    <ol ref={railRef} className="isum__prail">
      {groups.map((g) => (
        <li key={g.id} className="isum__ptile">
          <a href={`#sum-${g.id}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="isum__pcover" src={coverSrc} alt="" aria-hidden="true" decoding="async" />
            <span className="isum__pshade" aria-hidden="true" />
            <span className="isum__pnum num">{g.number}</span>
            <span className="isum__pname">{g.name}</span>
            <span className="isum__pcount">
              <span className="num">{g.items.length}</span> {countLabel(g.items.length)}
            </span>
          </a>
        </li>
      ))}
    </ol>
  );
}

/** الشريط العلوي: أقسام التقرير على اليمين (تفتح التقرير)، و«ملخص المؤشرات» وحده على اليسار. */
function SummaryNav() {
  const home = asset("/")!;
  return (
    <>
      <nav className="rail" aria-label="فهرس التقرير">
        <a href={home} target="_top" className="rail__mark" aria-label={meta.org}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset("/brand/mark-white.svg")!} alt="" width={26} height={26} />
        </a>
        <ol className="toc">
          {navItems.map((item) => {
            const Icon = navIcons[item.icon];
            return (
              <li key={item.id} className="toc__item">
                <a href={`${home}#${item.id}`} target="_top" className="toc__link" title={item.label}>
                  <span className="toc__icon" aria-hidden="true">
                    <Icon width={20} height={20} />
                  </span>
                  <span className="toc__label">{item.label}</span>
                </a>
              </li>
            );
          })}
        </ol>
        <SummaryTab current />
      </nav>
      {/* الشاشات الضيقة: رابط العودة للتقرير */}
      <div className="isum__mhead">
        <a href={home} target="_top">العودة إلى التقرير</a>
      </div>
    </>
  );
}

export function IndicatorsSummary() {
  usePdfFlow();
  const stats = [
    { n: count("up"), label: "تجاوزت المستهدف" },
    { n: count("same"), label: "حققت المستهدف" },
    { n: count("down"), label: "لم تحقق المستهدف" },
  ];
  return (
    <>
      <SummaryNav />
      <main id="main" className="isum">
        <header className="isum__hero">
          <div className="isum__hero-text">
            <p className="isum__kicker">{meta.reportTitle}</p>
            <h1 className="isum__title">ملخص المؤشرات</h1>
          </div>
          <a href={asset(PDF_FILE)!} download={PDF_NAME} className="btn btn--light isum__pdf">
            تحميل ملخص المؤشرات PDF
            <span className="arrow-btn arrow-btn--sm" aria-hidden="true">
              <IconArrowDown width={16} height={16} />
            </span>
          </a>
          <div className="isum__overview">
            {/* الرقم الرئيسي: عدد المؤشرات، وتحته حالتها */}
            <div className="isum__total">
              <span className="isum__total-n num">{all.length}</span>
              <span className="isum__total-l">{countLabel(all.length)}</span>
              <ul className="isum__status">
                {stats.map((s) => (
                  <li key={s.label}>
                    <span className="num">{s.n}</span> {s.label}
                  </li>
                ))}
              </ul>
            </div>
            <PillarCounts />
          </div>
        </header>

        <DiffLegend />

        {groups.map((g) => (
          <section key={g.id} className="isum__group" aria-labelledby={`sum-${g.id}`}>
            <h2 id={`sum-${g.id}`} className="isum__gname">
              <span className="isum__gnum num">{g.number}</span>
              {g.name}
            </h2>
            <ul className="icards kpis isum__grid">
              {g.items.map((ind, i) => (
                <IndicatorCard key={ind.id} ind={ind} index={i} delay={(i % 4) * 0.05} />
              ))}
            </ul>
          </section>
        ))}
      </main>
      <SiteFooter pdfFile={PDF_FILE} pdfName={PDF_NAME} pdfLabel="تحميل ملخص المؤشرات PDF" />
    </>
  );
}
