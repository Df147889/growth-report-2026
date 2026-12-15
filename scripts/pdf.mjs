// يحوّل صفحة /print إلى ملف PDF (شرائح 16:9) بمتصفح Chromium.
// الاستخدام: node scripts/pdf.mjs <رابط صفحة print> <مسار الملف الناتج>
// المتصفح: CHROME_PATH، وإلا Chrome على Linux أو Edge على Windows.
import { chromium } from "playwright-core";
import { existsSync } from "node:fs";

const [url = "http://localhost:3000/print", out = "report-2026.pdf"] = process.argv.slice(2);
const candidates = [
  process.env.CHROME_PATH,
  "/usr/bin/google-chrome",
  "/usr/bin/chromium-browser",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
].filter(Boolean);
const executablePath = candidates.find((p) => existsSync(p));
if (!executablePath) throw new Error("No Chrome/Edge found; set CHROME_PATH");

const browser = await chromium.launch({ executablePath });
const page = await browser.newPage({ viewport: { width: 1440, height: 810 } });
await page.goto(url, { waitUntil: "networkidle" });

// المرور على الصفحة كاملة لتشغيل الحركات المرتبطة بالظهور وتحميل الصور
const height = await page.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0; y < height; y += 500) {
  await page.evaluate((v) => window.scrollTo(0, v), y);
  await page.waitForTimeout(100);
}
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(1200);
await page.evaluate(() => Promise.all([...document.images].map((i) => (i.complete ? 0 : new Promise((r) => (i.onload = i.onerror = r))))));

await page.emulateMedia({ media: "print" });
await page.evaluate(() => window.__fitPages());
await page.waitForTimeout(300);
const count = await page.locator(".pg").count();

// يُمرَّر المقاس صراحةً لأن استعلامات @media في الطباعة تُقاس على حجم الورق المعطى هنا
await page.pdf({ path: out, width: "1440px", height: "810px", printBackground: true });
await browser.close();
console.log(`PDF: ${out} (${count} pages)`);
