import type { Metadata } from "next";
import { MotionRoot } from "@/components/motion";
import { PrintReport } from "@/components/print/PrintReport";
import { meta } from "@/content/report";

export const metadata: Metadata = {
  title: `${meta.reportTitle} | PDF`,
  robots: { index: false, follow: false },
};

/** نسخة الطباعة: مصدر ملف PDF (A4 أفقي). */
export default function PrintPage() {
  return (
    <MotionRoot>
      <PrintReport />
    </MotionRoot>
  );
}
