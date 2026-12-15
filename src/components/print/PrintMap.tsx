import geo from "@/content/geo/saudi-regions.json";
import type { RegionGrowth } from "@/content/types";
import { rampAt } from "../pillar/MapExplorer";

const fmt = new Intl.NumberFormat("en-US");

/** أبعاد اللوحة (بكسل) ومربعات البيانات حولها. */
const W = 960;
const H = 540;
const CW = 200;
const CH = 58;
const GAP = 40;

/** ترتيب المربعات من الأعلى إلى الأسفل في كل جانب حتى لا تتقاطع الخطوط. */
const LEFT = ["SA-12", "SA-07", "SA-06", "SA-03", "SA-02", "SA-11", "SA-09"];
const RIGHT = ["SA-08", "SA-05", "SA-01", "SA-04", "SA-14", "SA-10"];

type Geo = { viewBox: string; regions: { iso: string; d: string; cx: number; cy: number }[] };

/**
 * خريطة نسخة الطباعة: بيانات كل منطقة (الإجمالي وعدد آخر سنة ونسبة النمو) في مربع
 * بشكل التلميح على جانبي الخريطة، موصول بالمنطقة، بدل ظهورها عند التمرير.
 */
export function PrintMap({ data }: { data: RegionGrowth }) {
  const g = geo as Geo;
  const [, , vbW, vbH] = g.viewBox.split(" ").map(Number);
  const mapW = W - 2 * (CW + GAP);
  const s = mapW / vbW;
  const mapH = vbH * s;
  const mx = CW + GAP;
  const my = (H - mapH) / 2;
  const byIso = new Map(data.items.map((r) => [r.iso, r]));
  const vals = data.items.map((r) => r.growth?.value ?? r.total ?? 0);
  const lo = Math.floor(Math.min(...vals));
  const hi = Math.ceil(Math.max(...vals));
  const tOf = (v: number) => (v - lo) / (hi - lo || 1);
  const geoBy = new Map(g.regions.map((r) => [r.iso, r]));

  const place = (list: string[], side: "left" | "right") =>
    list.map((iso, i) => {
      const step = (H - CH) / (list.length - 1);
      const y = i * step;
      const x = side === "left" ? 0 : W - CW;
      const r = geoBy.get(iso)!;
      const ax = mx + r.cx * s;
      const ay = my + r.cy * s;
      const ex = side === "left" ? CW : W - CW;
      const ey = y + CH / 2;
      const kx = side === "left" ? ex + 14 : ex - 14;
      return { iso, x, y, side, line: `${ex},${ey} ${kx},${ey} ${ax},${ay}`, ax, ay };
    });
  const boxes = [...place(LEFT, "left"), ...place(RIGHT, "right")];

  return (
    <div className="pmap" style={{ width: W, height: H }}>
      <svg className="pmap__svg" width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        <g transform={`translate(${mx} ${my}) scale(${s})`}>
          {g.regions.map((r) => {
            const it = byIso.get(r.iso);
            return it ? <path key={r.iso} d={r.d} fill={rampAt(tOf(it.growth?.value ?? it.total ?? 0))} stroke="#fff" strokeWidth={1.4 / s} /> : null;
          })}
        </g>
        {boxes.map((b) => (
          <polyline key={b.iso} points={b.line} fill="none" stroke="#8FA3BC" strokeWidth={1} />
        ))}
        {boxes.map((b) => (
          <circle key={b.iso} cx={b.ax} cy={b.ay} r={3.2} fill="#202B45" stroke="#fff" strokeWidth={1.4} />
        ))}
      </svg>
      {boxes.map((b) => {
        const r = byIso.get(b.iso);
        if (!r) return null;
        return (
          <div key={b.iso} className="pmap__tip" style={{ left: b.x, top: b.y, width: CW, height: CH }}>
            <div className="pmap__row">
              <span className="pmap__name">{r.name}</span>
              <span className="pmap__pct num">{r.growth?.display}</span>
            </div>
            <div className="pmap__row pmap__row--sub">
              <span>
                الإجمالي <b className="num">{r.total != null ? fmt.format(r.total) : "—"}</b>
              </span>
              <span>
                <span className="num">{data.currentYear}</span> <b className="num">{r.current != null ? fmt.format(r.current) : "00"}</b>
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
