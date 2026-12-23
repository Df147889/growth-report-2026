import { asset } from "@/lib/asset";
import { meta } from "@/content/report";
import { IconArrowDown } from "../Icons";

/** ملف PDF يُولَّد عند كل نشر من الموقع نفسه (scripts/pdf-flow.mjs + scripts/pdf-stitch.py). */
const PDF_FILE = "/growth-report-2026.pdf";

export function SiteFooter({
  pdfFile = PDF_FILE,
  pdfName = `${meta.reportTitle}.pdf`,
  pdfLabel = "تحميل التقرير PDF",
}: { pdfFile?: string; pdfName?: string; pdfLabel?: string } = {}) {
  return (
    <footer id="footer" className="site-footer">
      <div className="container site-footer__row">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/brand/logo-white.svg")!} alt={meta.org} width={150} height={74} />
        <a href={asset(pdfFile)!} download={pdfName} className="btn btn--light site-footer__pdf">
          {pdfLabel}
          <span className="arrow-btn arrow-btn--sm" aria-hidden="true">
            <IconArrowDown width={16} height={16} />
          </span>
        </a>
        <span>{meta.footer}</span>
      </div>
      <p className="site-footer__word" aria-hidden="true">
        {meta.sector}
      </p>
    </footer>
  );
}
