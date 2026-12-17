"use client";

import { asset } from "@/lib/asset";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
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

/* مخطط الإدارات: مساحة رسم 600×560؛ الإدارات حول المركز، ومن يخدمهم القطاع في الأسفل. */
const VB_W = 600;
const VB_H = 560;
const CX = 300;
const CY = 236;
/** مواضع الإدارات على مخمّس منتظم حول المركز: الأعلى ثم يمينًا مع عقارب الساعة. */
const NODES: [number, number][] = [0, 1, 2, 3, 4].map((i) => {
  const a = ((-90 + 72 * i) * Math.PI) / 180;
  return [Math.round(CX + 206 * Math.cos(a)), Math.round(CY + 196 * Math.sin(a))];
});
/** نصف قطر هالة المركز: تنتهي الخطوط عند حافتها. */
const CORE_R = 84;

/** من يخدمهم القطاع: صف في أسفل المخطط (الأول يمينًا)، يتفرع إليه جذع من المركز. */
const AUD_Y = 518;
const AUD_X = [496, 300, 104];
const TRUNK_Y = 452;
function audiencePath(x: number) {
  const top = CY + CORE_R;
  if (x === CX) return `M ${CX} ${top} L ${CX} ${AUD_Y}`;
  return `M ${CX} ${top} L ${CX} ${TRUNK_Y} C ${CX} ${TRUNK_Y + 36}, ${x} ${TRUNK_Y + 18}, ${x} ${AUD_Y}`;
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
  // المركز يعرض الإدارة المختارة؛ تعريف الفئة المخدومة يظهر في بطاقة فوقها
  const focus = dep ? { id: dep.id, name: dep.name, text: dep.role } : null;

  // بطاقات الشركاء تمتد أسفل المخطط: تُقاس حافتها السفلية وتُترك مسافة بقدرها، فلا تختفي الملاحظة تحتها
  const mapRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const fit = () => {
      map.style.removeProperty("margin-block-end");
      if (getComputedStyle(map.querySelector(".dmap__aud") ?? map).position !== "absolute") return;
      const bottom = Math.max(...Array.from(map.querySelectorAll<HTMLElement>(".dmap__aud")).map((a) => a.getBoundingClientRect().bottom));
      const over = bottom - map.getBoundingClientRect().bottom;
      if (over > 0) map.style.marginBlockEnd = `${Math.ceil(over + 8)}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(map);
    map.querySelectorAll(".dmap__aud").forEach((a) => ro.observe(a));
    return () => ro.disconnect();
  }, []);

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
          <div ref={mapRef} className={`dmap ${dep ? "has-active" : ""} ${aud ? "has-aud" : ""}`}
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
                  <path className="dmap__path" d={audiencePath(AUD_X[i])} />
                  <path className="dmap__flow" d={audiencePath(AUD_X[i])} pathLength={100} style={{ animationDelay: `${0.4 + i * 0.5}s` }} />
                </g>
              ))}
            </svg>

            <div className={`dmap__core ${focus ? "is-filled" : ""}`} aria-live="polite">
              <span className="dmap__halo" aria-hidden="true" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset("/brand/mark-white.svg")!} alt="" width={72} height={72} className="dmap__mark" />
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={focus ? focus.id : "core"}
                  className="dmap__core-text"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                >
                  {focus ? (
                    <>
                      <span className="dmap__core-name">{focus.name}</span>
                      <span className="dmap__core-role">{focus.text}</span>
                    </>
                  ) : (
                    <>
                      <span className="dmap__core-title">قطاع النمو</span>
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
                      onMouseEnter={() => {
                        setActive(d.id);
                        setAud(null);
                      }}
                      onFocus={() => {
                        setActive(d.id);
                        setAud(null);
                      }}
                      onClick={() => {
                        setActive(d.id);
                        setAud(null);
                      }}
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
              <h3 className="dmap__serve-title" style={{ top: `${(TRUNK_Y / VB_H) * 100}%` }}>
                {about.audienceHeading}
              </h3>
              <ul className="dmap__auds">
                {about.audiences.map((a, i) => {
                  const Icon = audienceIcons[a.icon];
                  return (
                    <li
                      key={a.id}
                      className={`dmap__aud ${aud === a.id ? "is-active" : ""}`}
                      style={{ left: `${(AUD_X[i] / VB_W) * 100}%`, top: `${(AUD_Y / VB_H) * 100}%` }}
                      tabIndex={0}
                      onMouseEnter={() => {
                        setAud(a.id);
                        setActive(null);
                      }}
                      onFocus={() => {
                        setAud(a.id);
                        setActive(null);
                      }}
                      onBlur={() => setAud(null)}
                      onClick={() => {
                        setAud(a.id);
                        setActive(null);
                      }}
                    >
                      <span className="dmap__aud-icon" aria-hidden="true">
                        <Icon />
                      </span>
                      <span className="dmap__aud-text">
                        <span className="dmap__aud-name">{a.name}</span>
                        <span className="dmap__aud-detail">{a.detail}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
          {/* تنبيه التمرير أسفل المخطط */}
          <p className="hint-note hint-note--dark">مرّر على العناصر لعرض التفاصيل.</p>
        </Reveal>
      </div>
    </div>
  );
}
