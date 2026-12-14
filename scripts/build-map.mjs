// يحوّل حدود المناطق (GeoJSON) إلى مسارات SVG جاهزة، مرة واحدة وقت التطوير.
// المصدر: geoBoundaries (gbOpen, SAU ADM1) — https://www.geoboundaries.org
// الاستخدام: npm run map
import { readFile, writeFile } from "node:fs/promises";
import { geoMercator, geoPath } from "d3-geo";

const SRC = new URL("../data/geo/geoBoundaries-SAU-ADM1_simplified.geojson", import.meta.url);
const OUT = new URL("../src/content/geo/saudi-regions.json", import.meta.url);
const W = 600, H = 520;

const geo = JSON.parse(await readFile(SRC, "utf8"));
// geoBoundaries يحفظ الحلقات بعكس اتجاه d3 (يمين اليد)؛ نعكسها حتى لا يُرسم المضلّع كمكمّل للكرة.
for (const f of geo.features) {
  const polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
  for (const p of polys) for (const ring of p) ring.reverse();
}
const projection = geoMercator().fitExtent([[8, 8], [W - 8, H - 8]], geo);
const path = geoPath(projection).digits(1);

const regions = geo.features.map((f) => {
  const [cx, cy] = path.centroid(f);
  return {
    iso: f.properties.shapeISO,
    sourceName: f.properties.shapeName,
    d: path(f),
    cx: Math.round(cx * 10) / 10,
    cy: Math.round(cy * 10) / 10,
  };
});

await import("node:fs").then((fs) => fs.mkdirSync(new URL("../src/content/geo/", import.meta.url), { recursive: true }));
await writeFile(
  OUT,
  JSON.stringify({ viewBox: `0 0 ${W} ${H}`, source: "geoBoundaries gbOpen SAU ADM1 (simplified)", regions }),
);
console.log(`wrote ${regions.length} regions`);
