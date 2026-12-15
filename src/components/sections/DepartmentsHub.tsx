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

/*
 * مخطط دائري واحد: ثمانية مواضع متساوية على حلقة حول المركز (كل 45°)،
 * خمس للإدارات وثلاث لمن يخدمهم القطاع، فيبقى الشكل دائريًا.
 */
const VB_W = 600;
const VB_H = 560;
const CX = 300;
const CY = 280;
const RX = 214;
const RY = 214;
const at = (deg: number): [number, number] => {
  const a = (deg * Math.PI) / 180;
  return [Math.round(CX + RX * Math.cos(a)), Math.round(CY + RY * Math.sin(a))];
};
/** الإدارات: الأعلى، ثم اليمين، أسفل اليمين، أسفل اليسار، اليسار. */
const NODES: [number, number][] = [-90, 0, 45, 135, 180].map(at);
/** من يخدمهم القطاع: أعلى اليمين، الأسفل، أعلى اليسار. */
const AUD: [number, number][] = [-45, 90, -135].map(at);
/** نصف قطر هالة المركز: تنتهي الخطوط عند حافتها. */
const CORE_R = 84;

/** من المركز إلى الفئة المخدومة (اتجاه معاكس لخطوط الإدارات). */
function audiencePath([x, y]: [number, number]) {
  const dx = x - CX;
  const dy = y - CY;
  const len = Math.hypot(dx, dy);
  const sx = CX + (dx / len) * CORE_R;
  const sy = CY + (dy / len) * CORE_R;
  const mx = (x + sx) / 2 + (dy / len) * 22;
  const my = (y + sy) / 2 - (dx / len) * 22;
  return `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)}, ${x} ${y}`;
}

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
  const [aud, setAud] = useState<string | null>(null);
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
        </div>

        <Reveal className="sector__viz" y={32} delay={0.1}>
          <h3 id="departments-title" className="sector__viz-title">
            {about.departmentsHeading}
          </h3>
          <ul className="dmap__legend" aria-hidden="true">
            <li className="dmap__legend-item dmap__legend-item--dep">{about.departmentsHeading}</li>
            <li className="dmap__legend-item dmap__legend-item--aud">{about.audienceHeading}</li>
          </ul>
          <div className={`dmap ${dep ? "has-active" : ""} ${aud ? "has-aud" : ""}`}
            onMouseLeave={() => {
              setActive(null);
              setAud(null);
            }}
          >
            <svg className="dmap__links" viewBox={`0 0 ${VB_W} ${VB_H}`} aria-hidden="true" preserveAspectRatio="none">
              {departments.map((d, i) => (
                <g key={d.id} className={`dmap__link ${active === d.id ? "is-active" : ""}`}>
                  <path className="dmap__path" d={linkPath(NODES[i])} />
                  <path className="dmap__flow" d={linkPath(NODES[i])} pathLength={100} style={{ animationDelay: `${i * 0.55}s` }} />
                </g>
              ))}
              {about.audiences.map((a, i) => (
                <g key={a.id} className={`dmap__link dmap__link--aud ${aud === a.id ? "is-active" : ""}`}>
                  <path className="dmap__path" d={audiencePath(AUD[i])} />
                  <path className="dmap__flow" d={audiencePath(AUD[i])} pathLength={100} style={{ animationDelay: `${0.4 + i * 0.5}s` }} />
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

            {/* من يخدمهم القطاع: فروع من المركز إلى أسفل المخطط */}
            <div className="dmap__serve">
              <h3 className="dmap__serve-title">{about.audienceHeading}</h3>
              <ul className="dmap__auds">
                {about.audiences.map((a, i) => {
                  const Icon = audienceIcons[a.icon];
                  return (
                    <li
                      key={a.id}
                      className={`dmap__aud ${aud === a.id ? "is-active" : ""}`}
                      style={{ left: `${(AUD[i][0] / VB_W) * 100}%`, top: `${(AUD[i][1] / VB_H) * 100}%` }}
                      tabIndex={0}
                      onMouseEnter={() => setAud(a.id)}
                      onFocus={() => setAud(a.id)}
                      onBlur={() => setAud(null)}
                    >
                      <span className="dmap__aud-icon" aria-hidden="true">
                        <Icon />
                      </span>
                      <span className="dmap__aud-name">{a.name}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
