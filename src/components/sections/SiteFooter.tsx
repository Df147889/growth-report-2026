import { asset } from "@/lib/asset";
import { meta } from "@/content/report";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__row">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/brand/logo-white.svg")!} alt={meta.org} width={150} height={74} />
        <span>{meta.footer}</span>
      </div>
      <p className="site-footer__word" aria-hidden="true">
        {meta.sector}
      </p>
    </footer>
  );
}
