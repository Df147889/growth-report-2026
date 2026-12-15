"use client";

import { useEffect, type CSSProperties, type ReactNode } from "react";
import { asset } from "@/lib/asset";
import { about, cover, enablementPillar, growthPillar, meta, satisfactionPillar } from "@/content/report";
import type { Pillar } from "@/content/types";
import { Media } from "../Media";
import { About } from "../sections/About";
import { PillarsDivider } from "../sections/PillarsDivider";
import { SnapshotScene } from "../pillar/SnapshotScene";
import { IndicatorBoard } from "../pillar/IndicatorBoard";
import { StoryCardBody, type Card } from "../pillar/StoryStack";
import { FOLDER_COLORS } from "../pillar/PillarFolders";
import { pctText } from "../charts/CategoryChart";

const fmt = new Intl.NumberFormat("en-US");
const PILLARS: Pillar[] = [growthPillar, enablementPillar, satisfactionPillar];

/** نسبة النمو: عدد آخر سنة مقارنةً بالرصيد قبله (الإجمالي ناقص عدد آخر سنة). */
const growth = (total: number, added: number) => (total - added > 0 ? `+${pctText((added / (total - added)) * 100)}%` : "—");

type PageDef = {
  key: string;
  /** عنوان الصفحة في المحتويات (يُترك فارغًا لصفحات لا تُذكر فيها). */
  toc?: string;
  /** عنوان فرعي في المحتويات (أقسام الركيزة). */
  tocSub?: boolean;
  tone: "cover" | "light" | "dark" | "pillar";
  pillar?: number;
  /** صفحة بلا ترقيم ولا تذييل. */
  bare?: boolean;
  node: ReactNode;
};

function chunk<T>(a: T[], n: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < a.length; i += n) out.push(a.slice(i, i + n));
  return out;
}

type Row = { key: string; name: string; total?: number | null; added?: number | null; growth: string; extra?: boolean };

function DataTable({ title, head, year, rows }: { title: string; head: string; year: string; rows: Row[] }) {
  return (
    <section className="pdf-table-card">
      <h3 className="pdf-table-card__title">{title}</h3>
      <table className="pdf-table">
        <thead>
          <tr>
            <th>{head}</th>
            <th className="num">الإجمالي</th>
            <th className="num">{year}</th>
            <th className="num">نسبة النمو</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.key} className={r.extra ? "is-extra" : undefined}>
              <td>{r.name}</td>
              <td className="num">{r.total != null ? fmt.format(r.total) : "—"}</td>
              <td className="num">{r.added != null ? fmt.format(r.added) : "—"}</td>
              <td className="num pdf-table__pct">{r.growth}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

/** جداول بيانات الخريطة والدائرة والتصنيفات (ما يظهر في الموقع عند التمرير أو مختصرًا). */
function SnapshotData({ pillar }: { pillar: Pillar }) {
  const s = pillar.snapshot!;
  const rg = s.regionGrowth;
  const et = s.entityTypes;
  const cs = s.categories;
  const csYear = cs ? cs.years[cs.years.length - 1] : "";
  const catRow = (d: { name: string; counts: Record<string, number>; total: number }, extra?: boolean): Row => {
    const added = d.counts[csYear] ?? 0;
    return { key: d.name, name: d.name, total: d.total, added, growth: growth(d.total, added), extra };
  };
  return (
    <div className="pdf-data">
      <header className="pdf-data__head">
        <p className="kicker">{pillar.name}</p>
        <h2 className="pdf-data__title">بيانات المشهد العام</h2>
      </header>
      <div className="pdf-data__grid">
        {rg ? (
          <DataTable
            title={rg.title}
            head="المنطقة"
            year={rg.currentYear ?? "2026"}
            rows={[...rg.items]
              .sort((a, b) => (b.total ?? 0) - (a.total ?? 0))
              .map((r) => ({ key: r.iso, name: r.name, total: r.total, added: r.current, growth: r.growth.display }))}
          />
        ) : null}
        <div className="pdf-data__col">
          {et ? (
            <DataTable
              title={et.title}
              head="النوع"
              year={et.currentYear}
              rows={et.items.map((t) => {
                const added = t.yearly?.[et.currentYear] ?? t.added;
                return { key: t.name, name: t.name, total: t.current, added, growth: growth(t.current, added) };
              })}
            />
          ) : null}
          {cs ? (
            <DataTable
              title={cs.title}
              head="التصنيف"
              year={csYear}
              rows={[...cs.items.map((d) => catRow(d)), ...(cs.extra ? [catRow(cs.extra, true)] : [])]}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}

function StoriesPage({ pillar, cards, part, parts }: { pillar: Pillar; cards: Card[]; part: number; parts: number }) {
  return (
    <div className="pdf-stories">
      <header className="pdf-stories__head">
        <p className="kicker">{pillar.name}</p>
        <h2 className="pdf-stories__title">
          قصص النجاح
          {parts > 1 ? <span className="pdf-stories__part num"> {part} / {parts}</span> : null}
        </h2>
      </header>
      <div className="pdf-stories__grid">
        {cards.map((c) => (
          <article key={c.id} className="scard pdf-card">
            <StoryCardBody s={c} priority />
          </article>
        ))}
      </div>
    </div>
  );
}

function buildPages(): PageDef[] {
  const pages: PageDef[] = [];
  pages.push({
    key: "cover",
    tone: "cover",
    bare: true,
    node: (
      <div className="pdf-cover">
        <div className="pdf-cover__media">
          <Media id={cover.media} priority sizes="1200px" showTempBadge={false} tone="dark" />
        </div>
        <div className="cover__shade" aria-hidden="true" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="pdf-cover__logo" src={asset("/brand/logo-white.svg")!} alt={meta.org} width={190} height={94} />
        <div className="pdf-cover__body">
          <h1 className="cover__title">
            {cover.title}
            <span className="cover__year num">{cover.year}</span>
          </h1>
          <p className="cover__org">{cover.org}</p>
        </div>
      </div>
    ),
  });
  pages.push({ key: "toc", tone: "light", node: null });
  pages.push({ key: "about", toc: about.kicker, tone: "dark", node: <About /> });
  pages.push({ key: "pillars", toc: "ركائز قطاع النمو", tone: "light", node: <PillarsDivider /> });

  PILLARS.forEach((p, i) => {
    const cards: Card[] = [...p.stories, ...(p.achievements ?? []).map((a) => ({ ...a, kicker: a.figure, figure: a.figure }))];
    if (p.snapshot) {
      pages.push({ key: `${p.id}-snapshot`, toc: p.name, tone: "pillar", pillar: i, node: <SnapshotScene pillar={p} sectionId={`${p.id}-snapshot`} /> });
      pages.push({ key: `${p.id}-data`, toc: "بيانات المشهد العام", tocSub: true, tone: "pillar", pillar: i, node: <SnapshotData pillar={p} /> });
      pages.push({ key: `${p.id}-indicators`, toc: "المؤشرات", tocSub: true, tone: "pillar", pillar: i, node: <IndicatorBoard pillar={p} sectionId={`${p.id}-indicators`} /> });
    } else {
      pages.push({ key: `${p.id}-indicators`, toc: p.name, tone: "pillar", pillar: i, node: <IndicatorBoard pillar={p} sectionId={`${p.id}-indicators`} opensChapter /> });
    }
    const groups = chunk(cards, 2);
    groups.forEach((g, gi) =>
      pages.push({
        key: `${p.id}-stories-${gi}`,
        toc: gi === 0 ? "قصص النجاح" : undefined,
        tocSub: true,
        tone: "pillar",
        pillar: i,
        node: <StoriesPage pillar={p} cards={g} part={gi + 1} parts={groups.length} />,
      }),
    );
  });

  pages.push({
    key: "back",
    tone: "cover",
    bare: true,
    node: (
      <div className="pdf-back">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/brand/logo-white.svg")!} alt={meta.org} width={230} height={114} />
        <p className="pdf-back__title">{meta.reportTitle}</p>
        <p className="pdf-back__org">{meta.org}</p>
      </div>
    ),
  });

  return pages;
}

/**
 * نسخة الطباعة: صفحات A4 أفقية، كل قسم في صفحة، وكل البيانات ظاهرة دون تمرير.
 * يحوّلها scripts/pdf.mjs إلى ملف PDF عند كل نشر.
 */
export function PrintReport() {
  const real = buildPages().map((def, i) => ({ def, no: i + 1 }));
  const tocGroups: (typeof real)[] = [];
  real.filter((x) => x.def.toc).forEach((x) => (x.def.tocSub && tocGroups.length ? tocGroups[tocGroups.length - 1].push(x) : tocGroups.push([x])));

  // تصغير محتوى أي صفحة يزيد عن ارتفاعها حتى لا يُقص
  useEffect(() => {
    const fit = () => {
      document.querySelectorAll<HTMLElement>(".pg__inner").forEach((el) => {
        el.style.zoom = "1";
        const box = el.parentElement!;
        const avail = box.clientHeight - (box.querySelector(".pg__foot")?.clientHeight ?? 0);
        const need = el.scrollHeight;
        if (need > avail) el.style.zoom = String(Math.max(0.6, avail / need));
      });
      document.documentElement.dataset.pdfReady = "1";
    };
    (window as unknown as { __fitPages: () => void }).__fitPages = fit;
    document.fonts.ready.then(() => setTimeout(fit, 400));
  }, []);

  return (
    <div className="pdf" dir="rtl">
      {real.map(({ def, no: n }) => {
        const c = def.pillar != null ? FOLDER_COLORS[def.pillar % FOLDER_COLORS.length] : null;
        const style = c
          ? ({ "--fc": c.bg, "--fc-ink": c.ink, "--fc-soft": c.soft, "--fc-accent": c.accent } as CSSProperties)
          : undefined;
        const inner =
          def.key === "toc" ? (
            <div className="pdf-toc">
              <h2 className="pdf-toc__title">المحتويات</h2>
              <ol className="pdf-toc__list">
                {tocGroups.map((g) => (
                  <li key={g[0].def.key} className="pdf-toc__group">
                    {g.map(({ def: t, no: tn }) => (
                      <div key={t.key} className={`pdf-toc__item ${t.tocSub ? "is-sub" : ""}`}>
                        <span className="pdf-toc__label">{t.toc}</span>
                        <span className="pdf-toc__no num">{tn}</span>
                      </div>
                    ))}
                  </li>
                ))}
              </ol>
            </div>
          ) : (
            def.node
          );
        return (
          <section key={def.key} className={`pg pg--${def.tone} ${c ? "folder is-open" : ""}`} style={style}>
            <div className={`pg__inner ${c ? "folder__content-inner" : ""}`}>{inner}</div>
            {def.bare ? null : (
              <footer className="pg__foot">
                <span>{meta.footer}</span>
                <span className="num">{n}</span>
              </footer>
            )}
          </section>
        );
      })}
    </div>
  );
}
