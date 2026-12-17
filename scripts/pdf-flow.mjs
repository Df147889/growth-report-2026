// يصدّر الموقع كملف PDF بصفحة واحدة طويلة متصلة، مطابقة تمامًا لعرض الكمبيوتر (عرض 1440):
// كل الركائز مفتوحة وبطاقات قصص النجاح تحت بعضها. تُلتقط الصفحة كما تظهر على الشاشة
// (بدقة مضاعفة) ثم تُجمع القطع في صفحة PDF واحدة عبر scripts/pdf-stitch.py.
// الاستخدام: node scripts/pdf-flow.mjs <رابط /report/> <مجلد القطع>
import { chromium } from "playwright-core";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [base = "http://localhost:3000/report/", dir = "pdf-tiles"] = process.argv.slice(2);
const executablePath = [process.env.CHROME_PATH, "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "/usr/bin/google-chrome"].filter(Boolean).find((p) => existsSync(p));
mkdirSync(dir, { recursive: true });

const browser = await chromium.launch({ executablePath });
const page = await browser.newPage({ viewport: { width: 1440, height: 810 }, deviceScaleFactor: 2 });
await page.goto(base + (base.includes("?") ? "&" : "?") + "pdf", { waitUntil: "networkidle" });
await page.waitForTimeout(1500);

// المرور على الصفحة كاملة لتشغيل حركات الظهور وتحميل الصور
for (let i = 0; i < 2; i++) {
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 400) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(90);
  }
}
await page.evaluate(() => Promise.all([...document.images].map((i) => (i.complete ? 0 : new Promise((r) => (i.onload = i.onerror = r))))));
await page.waitForTimeout(1200);

const height = await page.evaluate(() => Math.ceil(document.documentElement.scrollHeight));
const TILE = 1600;
const OVERLAP = 6;
const tiles = [];
for (let y = 0, i = 0; y < height; y += TILE, i++) {
  // كل قطعة تتداخل مع التالية ببضع بكسلات حتى لا يظهر خط فاصل بينها في قارئ PDF
  const h = Math.min(TILE + OVERLAP, height - y);
  await page.evaluate((v) => window.scrollTo(0, v), y);
  await page.waitForTimeout(250);
  const file = join(dir, `t${String(i).padStart(3, "0")}.jpg`);
  await page.screenshot({ path: file, type: "jpeg", quality: 88, fullPage: true, clip: { x: 0, y, width: 1440, height: h } });
  tiles.push({ file, y, h });
}
writeFileSync(join(dir, "tiles.json"), JSON.stringify({ width: 1440, height, tiles }));
await browser.close();
console.log(`tiles: ${tiles.length} (1440 x ${height})`);
