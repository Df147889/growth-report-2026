"use client";

import { asset } from "@/lib/asset";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { about, departments } from "@/content/report";
import { audienceIcons, departmentIcons } from "../Icons";
import { Reveal } from "../motion";

/** يبرز «قطاع النمو» داخل جملة التعريف من دون تغيير صياغتها. */
function highlight(text: string, term: string) {
  const i = text.indexOf(term);
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <mark>{term}</mark>
      {text.slice(i + term.length)}
    </>
  );
}

/* مخطط الإدارات: مساحة رسم 600×500، والمركز في المنتصف. */
const VB_W = 600;
const VB_H = 500;
const CX = 300;
const CY = 250;
/** مواضع الإدارات على مخمّس منتظم حول المركز: الأعلى ثم يمينًا مع عقارب الساعة. */
const NODES: [number, number][] = [0, 1, 2, 3, 4].map((i) => {
  const a = ((-90 + 72 * i) * Math.PI) / 180;
  return [Math.round(CX + 206 * Math.cos(a)), Math.round(CY + 212 * Math.sin(a))];
});
/** نصف قطر هالة المركز: تنتهي الخطوط عند حافتها. */
const CORE_R = 84;

/** منحنى خفيف من الإدارة إلى حافة المركز، بانحناء واحد مع عقارب الساعة. */
function linkPath([x, y]: [number, number]) {
  const dx = x - CX;
  const dy = y - CY;
  const len = Math.hypot(dx, dy);
  const ex = CX + (dx / len) * CORE_R;
  const ey = CY + (dy / len) * CORE_R;
  const mx = (x + ex) / 2 - (dy / len) * 26;
  const my = (y + ey) / 2 + (dx / len) * 26;
  return `M ${x} ${y} Q ${mx.toFixed(1)} ${my.toFixed(1)}, ${ex.toFixed(1)} ${ey.toFixed(1)}`;
}

/**
 * التمهيد وإدارات القطاع في مشهد واحد: التعريف في جانب،
 * ومخطط يربط الإدارات الخمس بقطاع النمو في الجانب الآخر.
 * اختيار إدارة (مرور أو تركيز أو نقر) يضيء مسارها ويعرض دورها في المركز.
 */
export function DepartmentsHub() {
  const [active, setActive] = useState<string | null>(null);
  const dep = departments.find((d) => d.id === active) ?? null;

  return (
    <div className="scene scene--dark hub-scene sector">
      <div className="container sector__grid">
        <div className="sector__text">
          <Reveal>
            <h2 id="about-title" className="kicker">
              {about.kicker}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="sector__def">{highlight(about.definition, "قطاع النمو")}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="sector__role">{about.role}</p>
          </Reveal>

          {/* من يخدمهم القطاع: قائمة مختصرة ضمن التمهيد */}
          <Reveal delay={0.2} className="serve">
            <h3 className="serve__title">{about.audienceHeading}</h3>
            <ul className="serve__list">
              {about.audiences.map((a) => {
                const Icon = audienceIcons[a.icon];
                return (
                  <li key={a.id} className="serve__item">
                    <span className="serve__icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <span className="serve__text">
                      <span className="serve__name">{a.name}</span>
                      <span className="serve__detail">{a.detail}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>

        <Reveal className="sector__viz" y={32} delay={0.1}>
          <h3 id="departments-title" className="sector__viz-title">
            {about.departmentsHeading}
          </h3>
          <div className={`dmap ${dep ? "has-active" : ""}`} onMouseLeave={() => setActive(null)}>
            <svg className="dmap__links" viewBox={`0 0 ${VB_W} ${VB_H}`} aria-hidden="true" preserveAspectRatio="none">
              {departments.map((d, i) => (
                <g key={d.id} className={`dmap__link ${active === d.id ? "is-active" : ""}`}>
                  <path className="dmap__path" d={linkPath(NODES[i])} />
                  <path className="dmap__flow" d={linkPath(NODES[i])} pathLength={100} style={{ animationDelay: `${i * 0.55}s` }} />
                </g>
              ))}
            </svg>

            <div className={`dmap__core ${dep ? "is-filled" : ""}`} aria-live="polite">
              <span className="dmap__halo" aria-hidden="true" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset("/brand/mark-white.svg")!} alt="" width={72} height={72} className="dmap__mark" />
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={dep ? dep.id : "core"}
                  className="dmap__core-text"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                >
                  {dep ? (
                    <>
                      <span className="dmap__core-name">{dep.name}</span>
                      <span className="dmap__core-role">{dep.role}</span>
                    </>
                  ) : (
                    <>
                      <span className="dmap__core-title">قطاع النمو</span>
                      <span className="dmap__core-count">
                        <span className="num">{departments.length}</span> إدارات
                      </span>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <ol className="dmap__nodes">
              {departments.map((d, i) => {
                const Icon = departmentIcons[d.icon];
                const [x, y] = NODES[i];
                return (
                  <li
                    key={d.id}
                    className="dmap__item"
                    style={{ left: `${(x / VB_W) * 100}%`, top: `${(y / VB_H) * 100}%` }}
                  >
                    <button
                      type="button"
                      className={`deplist__btn dmap__node ${active === d.id ? "is-active" : ""}`}
                      aria-pressed={active === d.id}
                      onMouseEnter={() => setActive(d.id)}
                      onFocus={() => setActive(d.id)}
                      onClick={() => setActive(d.id)}
                    >
                      <span className="dmap__icon">
                        <Icon />
                      </span>
                      <span className="dmap__text">
                        <span className="dmap__name">{d.name}</span>
                        <span className="dmap__role">{d.role}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
