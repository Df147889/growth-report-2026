// اختبار آلي للنسخة المحلية على سطح المكتب والجوال باستخدام متصفح Edge أو Chrome المثبّت.
// الاستخدام: npm run build && npm start  (في نافذة)  ثم  npm run test:e2e
// متغيرات اختيارية: BASE_URL (الافتراضي http://localhost:3000)، SHOTS (مجلد لقطات الشاشة)
import { chromium } from "playwright-core";
import { existsSync, mkdirSync } from "node:fs";

const BASE = process.env.BASE_URL ?? "http://localhost:3000/report/"; // التقرير نفسه؛ الصفحة الرئيسية تعرضه في إطار ثابت
const SHOTS = process.env.SHOTS ?? "test-results";
mkdirSync(SHOTS, { recursive: true });

const candidates = [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
];
const executablePath = process.env.BROWSER ?? candidates.find((p) => existsSync(p));

let failures = 0;
const results = [];
function check(name, ok, detail = "") {
  results.push(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? `  — ${detail}` : ""}`);
  if (!ok) failures++;
}

const browser = await chromium.launch({ executablePath, headless: true });

async function noHorizontalScroll(page, label) {
  const { sw, iw } = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
  check(`${label}: لا يوجد تمرير أفقي`, sw <= iw, `scrollWidth=${sw} innerWidth=${iw}`);
}

async function scrollTo(page, sel) {
  await page.evaluate((s) => document.querySelector(s)?.scrollIntoView({ block: "start", behavior: "instant" }), sel);
  await page.waitForTimeout(1000);
}

const frontTitle = (page) => page.locator('#growth-stories .scard[data-front="true"] .scard__title').textContent();

/* ─────────── سطح المكتب ─────────── */
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: "ar-SA" });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.waitForTimeout(2000);
  await page.screenshot({ path: `${SHOTS}/d-01-cover.png` });

  const dir = await page.evaluate(() => [document.documentElement.dir, document.documentElement.lang]);
  check("اتجاه الصفحة rtl ولغتها ar", dir[0] === "rtl" && dir[1] === "ar", dir.join(","));

  const firstAfterCover = await page.evaluate(() => document.querySelector("#cover")?.nextElementSibling?.firstElementChild?.id);
  check("أول قسم بعد الغلاف هو «ما هو قطاع النمو؟»", firstAfterCover === "about", String(firstAfterCover));
  check("قسم «بيانات مكمّلة» محذوف", (await page.getByText("بيانات مكمّلة").count()) === 0);

  check("الفهرس الجانبي مخفي فوق الغلاف", (await page.locator(".rail").getAttribute("data-hidden")) === "true");

  await page.getByRole("link", { name: "استكشف التقرير" }).click();
  await page.waitForTimeout(1500);
  const aboutTop = await page.evaluate(() => document.querySelector("#about").getBoundingClientRect().top);
  check("زر «استكشف التقرير» ينقل إلى التعريف", aboutTop >= -5 && aboutTop < 140, `top=${aboutTop}`);
  check("الفهرس الجانبي يظهر بعد الغلاف", (await page.locator(".rail").getAttribute("data-hidden")) === "false");
  const cur = await page.locator('.rail .toc__link[aria-current="true"]').textContent();
  check("الفهرس يبرز القسم الحالي", cur?.includes("قطاع النمو"), cur ?? "");

  // إدارات القطاع
  await scrollTo(page, ".hub-scene");
  const deps = await page.locator(".deplist__btn").count();
  check("قسم «إدارات القطاع» يعرض 5 إدارات", deps === 5, `count=${deps}`);
  await page.locator(".deplist__btn").nth(1).hover();
  await page.waitForTimeout(500);
  const core = await page.locator(".dmap__core").innerText();
  check("التمرير على إدارة يعرض تفاصيلها في المركز", core.includes("تمكين القطاع غير الربحي والخاص"), core.replace(/\n/g, " | "));
  await page.screenshot({ path: `${SHOTS}/d-02-departments.png` });

  await scrollTo(page, "#pillars");
  await page.screenshot({ path: `${SHOTS}/d-03-pillars.png` });
  const pillarLinks = await page.locator(".prail a.ptile").count();
  check("روابط الركائز الثلاث فعّالة في الفاصل", pillarLinks === 3, `links=${pillarLinks}`);

  await page.locator('.rail a[href="#growth"]').click();
  await page.waitForTimeout(1500);
  const growthTop = await page.evaluate(() => document.querySelector("#growth").getBoundingClientRect().top);
  check("الفهرس ينقل إلى فصل «النمو والتوسع»", growthTop >= -5 && growthTop < 140, `top=${growthTop}`);
  const subs = await page.locator(".rail .toc__sublink").count();
  check("الفهرس يعرض أقسام الفصل الفرعية", subs === 3, `subs=${subs}`);
  const bar = await page.evaluate(() => { const r = document.querySelector(".rail").getBoundingClientRect(); const m = document.querySelector("main") || document.body; return { top: r.top, h: r.height, mid: Math.abs((r.left + r.right) / 2 - innerWidth / 2), pad: parseFloat(getComputedStyle(document.querySelector(".folders") || m).paddingInlineStart) }; });
  check("الفهرس شريط علوي في منتصف الصفحة", bar.top < 30 && bar.h < 70 && bar.mid < 4, JSON.stringify(bar));
  check("المحتوى لا يُدفع جانبيًا", bar.pad <= 24, JSON.stringify(bar));
  await page.screenshot({ path: `${SHOTS}/d-04-opener.png` });

  // المشهد العام: المقدمة والرقم الرئيسي والرسوم
  await scrollTo(page, "#growth-snapshot");
  check("حُذف عنوان «المشهد العام» من داخل المحتوى", (await page.locator("#growth-snapshot").getByText("المشهد العام لقطاع النمو في 2026").count()) === 0);
  const hero = await page.locator("#growth-snapshot .gsnap__hero").innerText();
  check("الرقم الرئيسي ومصدره", hero.includes("8,410") && !hero.includes("المصدر"), hero.replace(/\n/g, " | "));
  const lay = await page.evaluate(() => {
    const r = (s) => document.querySelector(s)?.getBoundingClientRect();
    const [lead, map, pie, cats] = [r(".gsnap__lead"), r(".gmap"), r(".pie"), r(".catcards")];
    const sec = r("#growth-snapshot");
    return { row: pie.right < map.left + 4 && cats.right < pie.left + 4 && Math.abs(pie.top - map.top) < 4 && Math.abs(cats.top - map.top) < 4, level: Math.abs(pie.bottom - map.bottom) < 4 && Math.abs(cats.bottom - map.bottom) < 4, below: map.top > lead.bottom, fits: sec.height <= innerHeight - 64 + 40, heroInMap: !!document.querySelector(".gmap .gsnap__hero") };
  });
  check("عرض الشريحة: النص ثم الخريطة والدائرة والتصنيفات متجاورة ومتساوية الارتفاع داخل الشاشة", lay.row && lay.level && lay.below && lay.fits && lay.heroInMap, JSON.stringify(lay));

  // الخريطة
  await scrollTo(page, ".gmap");
  await page.waitForSelector("#growth-snapshot .gregion", { timeout: 8000 });
  await page.waitForTimeout(1200);
  const regionCount = await page.locator("#growth-snapshot path.gregion").count();
  check("الخريطة ترسم 13 منطقة", regionCount === 13, `paths=${regionCount}`);
  const lbl = await page.locator("#growth-snapshot .glabel").first().innerText();
  check("على كل منطقة اسمها وعددها", (await page.locator("#growth-snapshot .glabel").count()) === 13 && /\d/.test(lbl), lbl.replace(/\n/g, " | "));
  await page.locator('#growth-snapshot path.gregion[aria-label^="القصيم"]').hover();
  await page.waitForTimeout(400);
  const tip = await page.locator(".ctip-float").innerText();
  check("التمرير على منطقة يعرض الاسم والعدد والنسبة", tip.includes("القصيم") && tip.includes("+19.9%") && tip.includes("837") && tip.includes("139"), tip.replace(/\n/g, " | "));
  const align = await page.locator(".ctip-float .ctip__box").evaluate((el) => getComputedStyle(el).textAlign);
  check("نص التلميح محاذى لليمين", align === "right", align);
  {
    // التلميح كامل داخل الشاشة لكل المناطق
    const out = [];
    for (const r of ["الرياض", "الحدود الشمالية", "جازان", "الشرقية", "تبوك"]) {
      await page.locator(`#growth-snapshot path.gregion[aria-label^="${r}"]`).hover({ force: true });
      await page.waitForTimeout(450);
      const ok = await page.locator(".ctip-float").evaluate((el) => {
        const b = el.getBoundingClientRect();
        return b.top >= 0 && b.left >= 0 && b.bottom <= innerHeight && b.right <= document.documentElement.clientWidth && el.innerText.includes("%");
      });
      if (!ok) out.push(r);
    }
    check("تلميح الخريطة كامل داخل الشاشة لكل المناطق", out.length === 0, out.join("، "));
    await page.locator('#growth-snapshot path.gregion[aria-label^="القصيم"]').hover();
    await page.waitForTimeout(400);
  }
  check("التلميح يعرض صورة المنطقة", (await page.locator(".ctip-float [data-media-id='region-SA-05'] img").count()) === 1);
  await page.screenshot({ path: `${SHOTS}/d-05-map-tooltip.png` });
  await page.mouse.move(5, 5);
  await page.locator('#growth-snapshot path.gregion[aria-label^="حائل"]').focus();
  await page.keyboard.press("Enter");
  await page.waitForTimeout(300);
  const tip2 = await page.locator(".ctip-float").innerText();
  check("اختيار منطقة بلوحة المفاتيح", tip2.includes("حائل") && tip2.includes("+8%"), tip2.replace(/\n/g, " | "));
  check("حُذفت الخطوط والدوائر الزخرفية", (await page.locator(".brand-lines, .hub__links, .audience__shape, .cover__stats, .cover__eyebrow").count()) === 0);
  check("لا نصوص مؤقتة أو تجريبية", !(await page.locator("body").innerText()).match(/مؤقت|بانتظار|توضيحي|مكان صورة|مكان فيديو/));

  // الدائرتان والتصنيفات
  await scrollTo(page, ".gsnap__pair");
  await page.waitForTimeout(800);
  const totals = await page.locator("#growth-snapshot .pie__total").allInnerTexts();
  check("المجموع في الدائرة وأربعة أنواع بلا شارة النمو", totals.join(",") === "8,410" && (await page.locator("#growth-snapshot .pie__growth").count()) === 0 && (await page.locator("#growth-snapshot .pie__key").count()) === 4 && !(await page.locator("#growth-snapshot .pie__legend").innerText()).match(/\d/), totals.join(","));
  await page.locator("#growth-snapshot .pie__key").nth(1).hover();
  await page.waitForTimeout(300);
  check("المرور على نوع يبرزه في الدائرة", (await page.locator("#growth-snapshot .pie__key.is-dim").count()) === 3);
  await page.locator("#growth-snapshot .pie__seg").nth(0).hover({ position: { x: 3, y: 3 }, force: true }).catch(() => {});
  const segLabels = await page.locator("#growth-snapshot .pie__seg-label").allTextContents();
  check("أعداد 2026 على الشرائح، ولا جدول", segLabels.join(",") === "6,416,1,277,696,21" && (await page.locator("#growth-snapshot .pie__table").count()) === 0, segLabels.join(","));
  await page.mouse.move(5, 5);
  check("حُذفت شارة 2026 من الدائرة", (await page.locator("#growth-snapshot .pie__year").count()) === 0);
  const firstCard = await page.locator("#growth-snapshot .catcard").first().innerText();
  check("بطاقات التصنيفات: الاسم وعدد كل السنوات وأيقونة", (await page.locator("#growth-snapshot .catcard").count()) === 10 && firstCard.includes("الخدمات الاجتماعية") && firstCard.includes("1,860") && (await page.locator("#growth-snapshot .catcard.is-priority .catcard__star").count()) === 4 && (await page.locator("#growth-snapshot .catcard__icon svg").count()) === 10 && (await page.locator("#growth-snapshot .catcards__extra").innerText()).includes("1,321") && (await page.locator("#growth-snapshot .catcards__extra").innerText()).includes("36.3%"), firstCard.replace(/\n/g, " | "));
  check("لا «أخرى» ولا إجمالي في التصنيفات", (await page.locator("#growth-snapshot .catcards").getByText("أخرى").count()) === 0);
  const meta = await page.locator("#growth-snapshot .catcard").first().locator(".catcard__meta").innerText();
  check("بطاقة التصنيف تعرض عدد 2026 ونسبة الزيادة دون تمرير", meta.includes("2026") && meta.includes("233") && meta.includes("14.3%"), meta.replace(/\n/g, " | "));
  await page.screenshot({ path: `${SHOTS}/d-06-pair.png` });
  await scrollTo(page, "#growth-indicators");
  await page.screenshot({ path: `${SHOTS}/d-07-indicators.png` });

  // القصص
  await scrollTo(page, "#growth-stories");
  await page.screenshot({ path: `${SHOTS}/d-08-stories.png` });
  const t1 = await frontTitle(page);
  await page.locator("#growth-stories").getByRole("button", { name: "القصة التالية" }).click();
  await page.waitForTimeout(800);
  const t2 = await frontTitle(page);
  const counter = await page.locator("#growth-stories .stories__counter").innerText();
  check("زر «التالي» يبدّل البطاقة الأمامية", t1 !== t2 && counter.includes("02"), `${t1} → ${t2} (${counter})`);
  await page.locator("#growth-stories").getByRole("button", { name: "القصة السابقة" }).click();
  await page.waitForTimeout(800);
  check("زر «السابق» يعيد البطاقة السابقة", (await frontTitle(page)) === t1);

  // القصة كاملة على البطاقة بلا نافذة إضافية
  const card = await page.locator('#growth-stories .scard[data-front="true"]').innerText();
  check("البطاقة تعرض «ما الذي تم» و«النتيجة» بلا اسم الإدارة", card.includes("ما الذي تم") && card.includes("النتيجة") && !card.includes("الإدارة"));
  check("حُذف زر «اقرأ القصة» والقارئ", (await page.getByText("اقرأ القصة").count()) === 0 && (await page.locator(".reader").count()) === 0);
  await page.screenshot({ path: `${SHOTS}/d-09-story.png` });

  // المنجزات بعد القصص في المجموعة نفسها، ولكل بطاقة مساهمون
  check("المساهمون في هذا النجاح بصورهم على البطاقة", card.includes("المساهمون في هذا النجاح") && card.includes("تركي المطيري") && (await page.locator('#growth-stories .scard[data-front="true"] .scard__avatar.has-photo').count()) === 1);
  check("حُذف اسم عبدالعزيز الشمري من كل البطاقات", (await page.getByText("عبدالعزيز الشمري").count()) === 0);
  const total = (await page.locator("#growth-stories .stories__counter").innerText()).split("/")[1].trim();
  for (let k = 0; k < 7; k++) { await page.locator("#growth-stories").getByRole("button", { name: "القصة التالية" }).click(); await page.waitForTimeout(450); }
  const last = await page.locator('#growth-stories .scard[data-front="true"]').innerText();
  check("منجزات الركيزة بترتيب ملف قصص النجاح", total === "08" && last.includes("آلية جديدة لتجديد التراخيص") && (await page.locator("#growth-achievements").count()) === 0, total);
  await page.screenshot({ path: `${SHOTS}/d-10-achievement-card.png` });

  // الركيزتان الثانية والثالثة: المؤشرات وقصص النجاح بطريقة الركيزة الأولى، بلا «مشهد عام» حتى تصل بياناته
  for (const [id, kpis, cards, lastTitle, subs] of [["enablement", 4, "14", "معالجة معاملات الديوان الملكي", 3], ["satisfaction", 4, "06", "تحليل الطلبات الإلكترونية المرفوضة", 3]]) {
    await page.locator(`.rail a[href="#${id}"]`).click();
    await page.waitForTimeout(1600);
    const top = await page.evaluate((i) => document.getElementById(i).getBoundingClientRect().top, id);
    check(`الفهرس يفتح فصل ${id}`, top >= -5 && top < 140, `top=${top}`);
    check(`${id}: أقسام الفهرس الفرعية (المؤشرات وقصص النجاح)`, (await page.locator(".rail .toc__sublink").count()) === subs);
    check(`${id}: «المشهد العام»`, (await page.locator(`#${id}-snapshot`).count()) === 1);
    const n = await page.locator(`#${id}-indicators .kpi`).count();
    check(`${id}: ${kpis} مؤشرات بالمستهدف والمحقق`, n === kpis && (await page.locator(`#${id}-indicators .kpi-legend`).count()) === 1, `n=${n}`);
    await scrollTo(page, `#${id}-indicators`);
    await page.screenshot({ path: `${SHOTS}/d-11-${id}-indicators.png` });
    await scrollTo(page, `#${id}-stories`);
    const sec = page.locator(`#${id}-stories`);
    const tot = (await sec.locator(".stories__counter").innerText()).split("/")[1].trim();
    await page.screenshot({ path: `${SHOTS}/d-12-${id}-story.png` });
    for (let k = 0; k < Number(tot) - 1; k++) { await sec.getByRole("button", { name: "القصة التالية" }).click(); await page.waitForTimeout(450); }
    const lastCard = await sec.locator('.scard[data-front="true"]').innerText();
    check(`${id}: ${cards} بطاقات والمنجزات بعد القصص`, tot === cards && lastCard.includes(lastTitle) && lastCard.includes("المساهمون في هذا النجاح") && !lastCard.includes("الإدارة:"), tot);
    await page.screenshot({ path: `${SHOTS}/d-13-${id}-achievement.png` });
  }

  check("كل البطاقات بمكان صورة وبلا رقم صغير", (await page.locator(".scard__n").count()) === 0 && (await page.locator(".scard__figure").count()) === 0 && (await page.locator(".scard .scard__media").count()) === (await page.locator(".scard").count()));
  // قسم قصص النجاح متطابق الشكل بين الركائز (ما عدا محتوى البطاقات)
  const look = await page.evaluate(() => ["growth", "enablement", "satisfaction"].map((id) => {
    const sec = document.getElementById(id + "-stories");
    const st = (sel) => { const el = sec.querySelector(sel); if (!el) return "none"; const c = getComputedStyle(el); return [c.color, c.backgroundColor, c.fontSize, c.fontWeight, c.opacity].join(","); };
    return [".shead__title", ".shead__main .kicker", ".stories__counter", ".stories__idx-title", ".stories__idx", ".scard", ".scard__media", ".scard__kicker", ".scard__title", ".stack__hint"].map(st).join(" | ");
  }));
  check("قسم قصص النجاح متطابق الشكل في الركائز الثلاث (عدا لون الخلفية)", look[0] === look[1] && look[1] === look[2] && !look[0].includes("none"), look.join("\n   "));
  await noHorizontalScroll(page, "سطح المكتب");
  check("لا أخطاء في وحدة التحكم (سطح المكتب)", errors.length === 0, errors.slice(0, 3).join(" || "));
  await ctx.close();
}

/* ─────────── الجوال ─────────── */
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: "ar-SA", hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.waitForTimeout(1800);
  await page.screenshot({ path: `${SHOTS}/m-01-cover.png` });
  await noHorizontalScroll(page, "الجوال");

  await scrollTo(page, "#about");
  check("شريط الجوال يظهر بعد الغلاف", (await page.locator(".topbar").getAttribute("data-hidden")) === "false");
  await scrollTo(page, ".hub-scene");
  await page.screenshot({ path: `${SHOTS}/m-02-departments.png` });

  await page.getByRole("button", { name: "الفهرس" }).click();
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${SHOTS}/m-03-menu.png` });
  await page.locator('.sheet[open] a[href="#growth"]').click();
  await page.waitForTimeout(1200);
  await page.getByRole("button", { name: "الفهرس" }).click();
  await page.waitForTimeout(600);
  await page.locator('.sheet[open] a[href="#growth-snapshot"]').click();
  await page.waitForTimeout(1500);
  const mapTop = await page.evaluate(() => document.querySelector("#growth-snapshot").getBoundingClientRect().top);
  check("قائمة الجوال تنقل إلى الأقسام (تحت شريط الجوال)", mapTop >= 0 && mapTop < 110, `top=${mapTop}`);
  await page.waitForSelector("#growth-snapshot .gregion", { timeout: 8000 });
  await page.evaluate(() => document.querySelector(".gmap")?.scrollIntoView({ block: "start", behavior: "instant" }));
  await page.waitForTimeout(2200); // انتظار اكتمال حركة ظهور البطاقة
  await page.mouse.move(2, 2); // مؤشر الفأرة المتبقي من النقرات السابقة لا يوجد في الجوال الحقيقي
  await page.locator('#growth-snapshot path.gregion[aria-label^="الرياض"]').tap();
  await page.waitForTimeout(500);
  const tip = await page.locator(".ctip-float").innerText();
  check("اللمس على منطقة في الجوال يعرض نسبتها", tip.includes("الرياض") && tip.includes("+18.6%"), tip.replace(/\n/g, " | "));
  await page.locator("#growth-snapshot .gmap__pick select").selectOption("SA-12");
  await page.waitForTimeout(500);
  const tip3 = await page.locator(".ctip-float").innerText();
  check("اختيار المنطقة من القائمة في الجوال", tip3.includes("الجوف") && tip3.includes("+25.9%"), tip3.replace(/\n/g, " | "));
  await scrollTo(page, ".pie");
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${SHOTS}/m-04a-pie.png` });
  await scrollTo(page, ".catcards");
  await page.waitForTimeout(800);
  check("بطاقات التصنيف في الجوال تعرض عدد 2026 والنسبة", (await page.locator("#growth-snapshot .catcard__meta").first().innerText()).includes("%"));
  await page.screenshot({ path: `${SHOTS}/m-04b-categories.png` });
  await page.evaluate(() => document.querySelector(".gmap")?.scrollIntoView({ block: "start", behavior: "instant" }));
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${SHOTS}/m-04-map.png` });

  await scrollTo(page, "#growth-indicators");
  await page.screenshot({ path: `${SHOTS}/m-05-indicators.png` });

  // السحب على بطاقة القصة
  await scrollTo(page, "#growth-stories");
  await page.evaluate(() => window.scrollBy(0, 200));
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${SHOTS}/m-06-stories.png` });
  const card = page.locator('#growth-stories .scard[data-front="true"]');
  const box = await card.boundingBox();
  const t1 = await frontTitle(page);
  const cdp = await ctx.newCDPSession(page);
  const y = box.y + 120;
  const startX = box.x + box.width * 0.75;
  await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: startX, y }] });
  for (let i = 1; i <= 10; i++) {
    await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: startX - i * 22, y }] });
    await page.waitForTimeout(16);
  }
  await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await page.waitForTimeout(900);
  const t2 = await frontTitle(page);
  check("السحب لليسار على الجوال ينقل إلى القصة التالية", t1 !== t2, `${t1} → ${t2}`);

  await page.screenshot({ path: `${SHOTS}/m-07-story.png` });


  await noHorizontalScroll(page, "الجوال (نهاية الصفحة)");
  check("لا أخطاء في وحدة التحكم (الجوال)", errors.length === 0, errors.slice(0, 3).join(" || "));
  await ctx.close();
}

/* ─────────── تقليل الحركة ─────────── */
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: "networkidle" });
  await scrollTo(page, "#growth-snapshot");
  await page.waitForTimeout(200);
  const v = await page.locator("#growth-snapshot .gsnap__hero-value [aria-hidden]").textContent();
  check("تقليل الحركة: الرقم الافتتاحي يظهر مباشرة بقيمته الحقيقية", v === "8,410", v ?? "");
  await ctx.close();
}

await browser.close();
console.log(results.join("\n"));
console.log(failures ? `\n${failures} FAILED` : "\nALL PASSED");
process.exit(failures ? 1 : 0);
