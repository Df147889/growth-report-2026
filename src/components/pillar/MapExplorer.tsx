"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { RegionGrowth } from "@/content/types";
import { ChartHead, ChartTip, YEAR_COLORS, type TipRow, type TipState } from "../charts/ChartTip";
import { Media } from "../Media";

interface GeoRegion {
  iso: string;
  d: string;
  cx: number;
  cy: number;
}
interface GeoData {
  viewBox: string;
  regions: GeoRegion[];
}

const fmt = new Intl.NumberFormat("en-US");

/**
 * تدرّج أزرق واحد من الفاتح (أقل نمو) إلى الغامق (أعلى نمو)، مبني على أزرق التقرير #337BA8.
 * القيم بين المحطات تُستكمل خطيًا.
 */
const RAMP = ["#D4E5F1", "#A6C9E1", "#6FA4CC", "#337BA8", "#1D527D"];

function hexToRgb(h: string) {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function mix(a: string, b: string, t: number) {
  const A = hexToRgb(a);
  const B = hexToRgb(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(",")})`;
}
export function rampAt(t: number) {
  const x = Math.max(0, Math.min(1, t)) * (RAMP.length - 1);
  const i = Math.min(RAMP.length - 2, Math.floor(x));
  return mix(RAMP[i], RAMP[i + 1], x - i);
}
/** نص أبيض على الدرجات الغامقة، وكحلي على الفاتحة. */
function inkOn(t: number) {
  return t > 0.55 ? "#FFFFFF" : "#202B45";
}

/**
 * موضع اسم المنطقة وعددها (بوحدات الخريطة): أوسع نقطة فارغة داخل شكل المنطقة تتسع لاسم عريض
 * (محسوبة من حدود المناطق). المناطق الصغيرة جدًا يُكتب اسمها خارج الخريطة ويصلها خط من شكلها:
 * out = الطرف الأيمن للاسم (يمتد الاسم إلى يساره)، و lineTo = نهاية الخط قبله.
 */
const LABEL_POS: Record<string, { x: number; y: number; wrap?: boolean; out?: { x: number; y: number; lineTo: [number, number] } }> = {
  "SA-01": { x: 316, y: 257 },
  "SA-02": { x: 197, y: 344 },
  "SA-03": { x: 161, y: 267, wrap: true },
  "SA-04": { x: 431, y: 288 },
  "SA-05": { x: 243, y: 222 },
  "SA-06": { x: 200, y: 162 },
  "SA-07": { x: 82, y: 141 },
  "SA-10": { x: 333, y: 444 },
  "SA-12": { x: 157, y: 93 },
  "SA-14": { x: 244, y: 415 },
  "SA-08": { x: 259, y: 116, out: { x: 425, y: 62, lineTo: [392, 90] } },
  "SA-11": { x: 196.5, y: 392.5, out: { x: 150, y: 410, lineTo: [155, 410] } },
  "SA-09": { x: 236.5, y: 471.5, out: { x: 196, y: 496, lineTo: [201, 496] } },
};

function useWidth(ref: React.RefObject<HTMLElement | null>) {
  const [w, setW] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return w;
}

type Region = RegionGrowth["items"][number];
/** قيمة التلوين والترتيب: نسبة النمو، أو العدد عند غيابها. */
const valueOf = (r: Region) => r.growth?.value ?? r.total ?? 0;

/** خريطة نمو الكيانات حسب المنطقة: الاسم والعدد على كل منطقة، والتلوين بنسبة النمو. */
export function MapExplorer({ data, id, lead }: { data: RegionGrowth; id: string; lead?: React.ReactNode }) {
  const [geo, setGeo] = useState<GeoData | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLElement>(null);
  const inView = useInView(stageRef, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const stageW = useWidth(stageRef);

  const items = useMemo(() => [...data.items].sort((a, b) => valueOf(b) - valueOf(a)), [data.items]);
  const byIso = useMemo(() => new Map(items.map((r) => [r.iso, r])), [items]);
  const lo = Math.floor(Math.min(...items.map(valueOf)));
  const hi = Math.ceil(Math.max(...items.map(valueOf)));
  const tOf = (v: number) => (v - lo) / (hi - lo || 1);

  // تحميل حدود المناطق عند اقتراب المشهد أو وقت الخمول، أيهما أسبق
  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return;
    let done = false;
    const load = () => {
      if (done) return;
      done = true;
      io.disconnect();
      import("@/content/geo/saudi-regions.json").then((m) => setGeo(m.default as GeoData));
    };
    const io = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && load(), { rootMargin: "900px 0px" });
    io.observe(el);
    const idle = window.requestIdleCallback ? window.requestIdleCallback(load, { timeout: 2500 }) : window.setTimeout(load, 1200);
    return () => {
      io.disconnect();
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
    };
  }, []);

  // النقر خارج الخريطة يلغي الاختيار
  useEffect(() => {
    if (!pinned) return;
    const onDown = (e: PointerEvent) => {
      if (sceneRef.current && !sceneRef.current.contains(e.target as Node)) setPinned(null);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [pinned]);

  const focusIso = hover ?? pinned;
  const [vbW, vbH] = geo ? geo.viewBox.split(" ").slice(2).map(Number) : [600, 520];
  const k = stageW / vbW;
  const focusGeo = focusIso && geo ? geo.regions.find((g) => g.iso === focusIso) : null;
  const focusItem = focusIso ? byIso.get(focusIso) : null;

  // التلميح: الاسم، والإجمالي، وعدد آخر سنة، ونسبة النمو (عدد آخر سنة مقارنةً بالرصيد قبله)
  const tipRows = (r: Region): TipRow[] =>
    r.stats
      ? r.stats.map((x, i) => ({ label: x.label, value: x.display ?? fmt.format(x.value), strong: i === 0 }))
      : [
    ...(r.total != null ? [{ label: "الإجمالي", value: fmt.format(r.total) }] : []),
    // العدد غير المتوفر يُكتب «00» كما في التقرير حتى يُستكمل
    { label: data.currentYear, value: r.current != null ? fmt.format(r.current) : "00", color: YEAR_COLORS[data.currentYear] },
    ...(r.growth ? [{ label: data.legendTitle, value: r.growth.display, strong: true }] : []),
  ];
  const tip: TipState | null =
    focusGeo && focusItem && stageW
      ? {
          key: focusItem.iso,
          title: focusItem.name,
          media: `region-${focusItem.iso}`,
          rows: tipRows(focusItem),
          x: focusGeo.cx * k,
          y: focusGeo.cy * k - 10,
          w: stageW,
        }
      : null;

  // الاختيار (نقر أو لمس أو قائمة) يلغي أثر المرور حتى يظهر المختار مباشرة
  const toggle = (iso: string) => {
    setHover(null);
    setPinned((p) => (p === iso ? null : iso));
  };

  return (
    <figure className="gcard gmap" ref={sceneRef} aria-labelledby={id}>
      <ChartHead id={id} title={data.title} />
      {lead}

      {/* الجوال: اختيار المنطقة من قائمة مرتبطة بالخريطة */}
      <label className="gmap__pick">
        <span className="sr-only">{data.pickLabel}</span>
        <select
          value={pinned ?? ""}
          onChange={(e) => {
            setHover(null);
            setPinned(e.target.value || null);
          }}
        >
          <option value="">{data.pickLabel}</option>
          {items.map((r) => (
            <option key={r.iso} value={r.iso}>
              {r.name}
            </option>
          ))}
        </select>
      </label>

      <div className="gmap__stage" ref={stageRef} onMouseLeave={() => setHover(null)}>
        {geo ? (
          <svg viewBox={geo.viewBox} className="gmap__svg" role="group" aria-label={data.title}>
            <defs>
              <filter id={`${id}-lift`} x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="#202B45" floodOpacity="0.28" />
              </filter>
            </defs>
            {geo.regions.map((g) => {
              const r = byIso.get(g.iso);
              if (!r) return null;
              const rank = items.indexOf(r);
              const dim = !!focusIso && focusIso !== g.iso;
              return (
                <motion.path
                  key={g.iso}
                  d={g.d}
                  data-iso={g.iso}
                  className={`gregion ${focusIso === g.iso ? "is-focus" : ""}`}
                  fill={rampAt(tOf(valueOf(r)))}
                  initial={reduce ? false : { opacity: 0 }}
                  animate={inView || reduce ? { opacity: dim ? 0.45 : 1 } : { opacity: 0 }}
                  transition={{ duration: 0.5, delay: inView && !focusIso ? 0.2 + rank * 0.05 : 0 }}
                  role="button"
                  tabIndex={0}
                  aria-pressed={pinned === g.iso}
                  aria-label={`${r.name}: ${(r.total ?? r.current) != null ? `${fmt.format((r.total ?? r.current)!)}، ` : ""}${r.growth?.display ?? (r.stats ?? []).map((x) => `${x.label} ${fmt.format(x.value)}`).join("، ")}`}
                  onMouseEnter={() => setHover(g.iso)}
                  onFocus={() => setHover(g.iso)}
                  onBlur={() => setHover(null)}
                  onClick={() => toggle(g.iso)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggle(g.iso);
                    } else if (e.key === "Escape") setPinned(null);
                  }}
                />
              );
            })}
            {/* خط من شكل المنطقة الصغيرة إلى اسمها خارج الخريطة */}
            {geo.regions.map((g) => {
              const o = LABEL_POS[g.iso]?.out;
              if (!o || !byIso.get(g.iso)) return null;
              const pos = LABEL_POS[g.iso];
              return (
                <g key={`lead-${g.iso}`} className="glead" aria-hidden="true">
                  <polyline points={`${pos.x},${pos.y} ${o.lineTo[0]},${o.lineTo[1]}`} />
                  <circle cx={pos.x} cy={pos.y} r={2.6} />
                </g>
              );
            })}
            {/* المنطقة المختارة ترتفع فوق البقية */}
            {focusGeo && focusItem ? (
              <path d={focusGeo.d} fill={rampAt(tOf(valueOf(focusItem)))} className="gregion-lift" filter={`url(#${id}-lift)`} />
            ) : null}
          </svg>
        ) : (
          <div className="gmap__svg gmap__svg--loading" aria-hidden="true" />
        )}

        {/* اسم المنطقة وعدد الكيانات في 2026 */}
        {geo ? (
          <div className="gmap__labels" aria-hidden="true">
            {geo.regions.map((g) => {
              const r = byIso.get(g.iso);
              if (!r) return null;
              const pos = LABEL_POS[g.iso] ?? { x: g.cx, y: g.cy };
              const at = pos.out ?? pos;
              const out = !!pos.out;
              const t = tOf(valueOf(r));
              return (
                <span
                  key={g.iso}
                  className={`glabel ${out ? "glabel--out" : ""} ${pos.wrap ? "glabel--wrap" : ""} ${focusIso === g.iso ? "is-focus" : ""} ${focusIso && focusIso !== g.iso ? "is-dim" : ""}`}
                  style={{
                    left: `${(at.x / vbW) * 100}%`,
                    top: `${(at.y / vbH) * 100}%`,
                    color: out ? "#202B45" : inkOn(t),
                  }}
                >
                  <span className="glabel__name">{r.name}</span>
                  {(r.total ?? r.current) != null ? (
                    <span className="glabel__count num">{fmt.format((r.total ?? r.current)!)}</span>
                  ) : r.growth ? (
                    <span className="glabel__count num">{r.growth.display}</span>
                  ) : null}
                </span>
              );
            })}
          </div>
        ) : null}

        <ChartTip tip={tip} />

        {/* تحميل صور المناطق مسبقًا حتى تظهر فور المرور */}
        {inView ? (
          <div className="gmap__preload" aria-hidden="true">
            {items.map((r) => (
              <Media key={r.iso} id={`region-${r.iso}`} sizes="200px" priority />
            ))}
          </div>
        ) : null}
      </div>
      {/* تنبيه التمرير أسفل الخريطة */}
      <p className="hint-note hint-note--below">مرّر على المنطقة لعرض البيانات.</p>
    </figure>
  );
}
