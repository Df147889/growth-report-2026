import { IndicatorsSummary } from "@/components/summary/IndicatorsSummary";
import { MotionRoot } from "@/components/motion";
import { meta } from "@/content/report";

export const metadata = { title: `ملخص المؤشرات | ${meta.reportTitle}` };

export default function IndicatorsPage() {
  return (
    <MotionRoot>
      <IndicatorsSummary />
    </MotionRoot>
  );
}
