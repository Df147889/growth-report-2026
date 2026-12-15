import { asset } from "@/lib/asset";
import { meta } from "@/content/report";
import { IconDownload } from "../Icons";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__row">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/brand/logo-white.svg")!} alt={meta.org} width={150} height={74} />
        <a href={asset("/report-2026.pdf")!} download className="site-footer__pdf">
          <IconDownload width={18} height={18} />
          تحميل التقرير PDF
        </a>
        <span>{meta.footer}</span>
      </div>
      <p className="site-footer__word" aria-hidden="true">
        {meta.sector}
      </p>
    </footer>
  );
}
