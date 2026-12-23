import { FixedStage } from "@/components/chrome/FixedStage";
import { meta } from "@/content/report";

export const metadata = { title: `ملخص المؤشرات | ${meta.reportTitle}` };

/** ملخص المؤشرات: صفحة مستقلة بالعرض الثابت نفسه للتقرير. */
export default function Summary() {
  return <FixedStage path="/indicators/" title="ملخص المؤشرات" />;
}
