import type { Pillar } from "@/content/types";
import { AchievementRows } from "./AchievementRows";
import { IndicatorBoard } from "./IndicatorBoard";
import { PillarOpener } from "./PillarOpener";
import { SnapshotScene } from "./SnapshotScene";
import { StoryStack } from "./StoryStack";

/**
 * فصل ركيزة كامل بترتيب ثابت: افتتاحية ← المشهد العام (خريطة ومقارنات) ← مؤشرات ← قصص ← منجزات.
 * يكفي تمرير كائن Pillar جديد من src/content/report.ts لإضافة الركيزتين التاليتين.
 */
export function PillarChapter({ pillar }: { pillar: Pillar }) {
  const ids = {
    snapshot: `${pillar.id}-snapshot`,
    indicators: `${pillar.id}-indicators`,
    stories: `${pillar.id}-stories`,
    achievements: `${pillar.id}-achievements`,
  };
  return (
    <article
      id={pillar.id}
      className={`chapter chapter--${pillar.id}`}
      data-nav-section={pillar.id}
      aria-labelledby={`${pillar.id}-title`}
    >
      {/* عند وجود خريطة يأتي العنوان والسؤال داخل المشهد العام بجانب الخريطة */}
      {pillar.snapshot.regionGrowth ? null : <PillarOpener pillar={pillar} />}
      <div data-nav-sub={ids.snapshot}>
        <SnapshotScene pillar={pillar} sectionId={ids.snapshot} />
      </div>
      <div data-nav-sub={ids.indicators}>
        <IndicatorBoard pillar={pillar} sectionId={ids.indicators} />
      </div>
      <div data-nav-sub={ids.stories}>
        <StoryStack stories={pillar.stories} sectionId={ids.stories} pillarName={pillar.name} />
      </div>
      <div data-nav-sub={ids.achievements}>
        <AchievementRows items={pillar.achievements} sectionId={ids.achievements} pillarName={pillar.name} />
      </div>
    </article>
  );
}
