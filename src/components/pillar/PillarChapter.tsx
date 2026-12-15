import type { Pillar } from "@/content/types";
import { IndicatorBoard } from "./IndicatorBoard";
import { SnapshotScene } from "./SnapshotScene";
import { StoryStack } from "./StoryStack";

/**
 * فصل ركيزة كامل بترتيب ثابت: افتتاحية ← المشهد العام (خريطة ومقارنات) ← مؤشرات ← قصص النجاح ثم المنجزات في مجموعة بطاقات واحدة.
 * يكفي تمرير كائن Pillar جديد من src/content/report.ts لإضافة الركيزتين التاليتين.
 */
export function PillarChapter({ pillar }: { pillar: Pillar }) {
  const ids = {
    snapshot: `${pillar.id}-snapshot`,
    indicators: `${pillar.id}-indicators`,
    stories: `${pillar.id}-stories`,
  };
  return (
    <article
      id={pillar.id}
      className={`chapter chapter--${pillar.id}`}
      data-nav-section={pillar.id}
      aria-labelledby={`${pillar.id}-title`}
    >
      {pillar.snapshot ? (
        <div data-nav-sub={ids.snapshot}>
          <SnapshotScene pillar={pillar} sectionId={ids.snapshot} />
        </div>
      ) : null}
      <div data-nav-sub={ids.indicators}>
        {/* بلا مشهد عام: تبدأ الركيزة بمؤشراتها، وعنوانها اسم الركيزة وسؤالها كما في الركيزة الأولى */}
        <IndicatorBoard pillar={pillar} sectionId={ids.indicators} opensChapter={!pillar.snapshot} />
      </div>
      <div data-nav-sub={ids.stories}>
        <StoryStack stories={pillar.stories} achievements={pillar.achievements} sectionId={ids.stories} pillarName={pillar.name} />
      </div>
    </article>
  );
}
