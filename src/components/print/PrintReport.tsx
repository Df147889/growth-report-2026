"use client";

import { useEffect, type CSSProperties, type ReactNode } from "react";
import { asset } from "@/lib/asset";
import { about, cover, enablementPillar, growthPillar, meta, satisfactionPillar } from "@/content/report";
import type { Pillar } from "@/content/types";
import { Media } from "../Media";
import { About } from "../sections/About";
import { PillarsDivider } from "../sections/PillarsDivider";
import { PrintMap } from "./PrintMap";
import { EntityTypeChart } from "../charts/EntityTypeChart";
import { CategoryChart } from "../charts/CategoryChart";
import { IndicatorBoard } from "../pillar/IndicatorBoard";
import { StoryCardBody, type Card } from "../pillar/StoryStack";
import { FOLDER_COLORS } from "../pillar/PillarFolders";

const PILLARS: Pillar[] = [growthPillar, enablementPillar, satisfactionPillar];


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

/** شريحة المشهد العام: العنوان والمقدمة، والخريطة ببيانات كل منطقة، والتوزيع حسب النوع ببياناته. */
function SnapshotSlide({ pillar }: { pillar: Pillar }) {
  const s = pillar.snapshot!;
  const h = s.headline;
  return (
    <div className="pdf-snap">
      <header className="pdf-head">
        <h2 className="pdf-head__title">{pillar.name}</h2>
        <p className="pdf-head__q">{pillar.question}</p>
        <p className="pdf-head__lead">{s.intro}</p>
      </header>
      <div className="pdf-snap__grid">
        {s.regionGrowth ? (
          <figure className="gcard pdf-mapcard">
            <div className="pdf-mapcard__head">
              <h3 className="gcard__title">{s.regionGrowth.title}</h3>
              {h ? (
                <p className="pdf-mapcard__hero">
                  <span className="num">{h.display}</span> {h.label}
                </p>
              ) : null}
            </div>
            <PrintMap data={s.regionGrowth} />
          </figure>
        ) : null}
        {s.entityTypes ? <EntityTypeChart data={s.entityTypes} id={`${pillar.id}-print-types`} detailed /> : null}
      </div>
    </div>
  );
}

/** شريحة التوزيع حسب تصنيف المنظمة بعرض الصفحة، والأسماء كاملة. */
function CategoriesSlide({ pillar }: { pillar: Pillar }) {
  const cs = pillar.snapshot!.categories!;
  return (
    <div className="pdf-cats">
      <header className="pdf-stories__head">
        <p className="kicker">{pillar.name}</p>
        <h2 className="pdf-stories__title">{cs.title}</h2>
      </header>
      <CategoryChart data={cs} id={`${pillar.id}-print-cats`} />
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
      pages.push({ key: `${p.id}-snapshot`, toc: p.name, tone: "pillar", pillar: i, node: <SnapshotSlide pillar={p} /> });
      if (p.snapshot.categories)
        pages.push({ key: `${p.id}-cats`, toc: p.snapshot.categories.title, tocSub: true, tone: "pillar", pillar: i, node: <CategoriesSlide pillar={p} /> });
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
            {def.bare ? null : (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="pg__logo" src={asset(def.tone === "light" ? "/brand/logo-color.svg" : "/brand/logo-white.svg")!} alt="" width={128} height={63} />
            )}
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
