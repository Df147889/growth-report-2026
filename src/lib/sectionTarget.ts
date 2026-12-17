/**
 * موضع التمرير إلى قسم: أعلاه تحت الشريط العلوي، إلا إذا زاد طوله على الشاشة قليلًا
 * (مثل قصص النجاح)، فيُنزَل ليظهر محتواه كاملًا حتى أسفله، دون أن يُقص عنوانه من الأعلى.
 */
export function sectionScrollY(el: HTMLElement): number {
  const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const r = el.getBoundingClientRect();
  let y = r.top + window.scrollY - pad;
  if (el.tagName !== "SECTION") return y;

  const avail = window.innerHeight - pad;
  // نهاية المحتوى الفعلي (بدون الحشوة السفلية للقسم)
  const content = el.querySelector<HTMLElement>(":scope > .container") ?? el;
  const kids = Array.from(content.children) as HTMLElement[];
  const contentBottom = kids.length ? Math.max(...kids.map((k) => k.getBoundingClientRect().bottom)) : r.bottom;
  const bottom = Math.min(r.bottom, contentBottom + 12);
  const over = bottom - r.top - avail;
  if (over <= 0 || over > avail * 0.3) return y;

  // أنزل الصفحة حتى يظهر أسفل المحتوى
  y += over;
  // لكن لا تتجاوز رأس القسم: يبقى ظاهرًا تحت الشريط العلوي مباشرة
  const bar = document.querySelector<HTMLElement>("nav.rail");
  const barBottom = bar ? bar.getBoundingClientRect().bottom : pad;
  const head = kids[0];
  if (head) {
    const maxY = head.getBoundingClientRect().top + window.scrollY - barBottom - 6;
    if (y > maxY) y = Math.max(r.top + window.scrollY - pad, maxY);
  }
  return y;
}
