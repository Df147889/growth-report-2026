import type { ReactNode } from "react";
import { Reveal } from "./motion";

/**
 * رأس موحّد لكل الأقسام: وسم صغير ← عنوان ← مقدمة.
 * المسافات والأحجام ثابتة في globals.css (.shead) لضمان تناسق الإيقاع في الموقع كله.
 */
export function SectionHead({
  id,
  kicker,
  title,
  lead,
  aside,
  size = "l",
  as: H = "h2",
}: {
  id?: string;
  kicker?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  aside?: ReactNode;
  size?: "m" | "l" | "xl";
  as?: "h2" | "h3";
}) {
  return (
    <Reveal className={`shead shead--${size}`}>
      <div className="shead__main">
        {kicker ? <p className="kicker">{kicker}</p> : null}
        <H id={id} className="shead__title">
          {title}
        </H>
        {lead ? <p className="shead__lead">{lead}</p> : null}
      </div>
      {aside ? <div className="shead__aside">{aside}</div> : null}
    </Reveal>
  );
}
