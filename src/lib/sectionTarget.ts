/**
 * موضع التمرير إلى قسم: أعلاه تحت الشريط العلوي، إلا إذا زاد طوله على الشاشة قليلًا
 * (مثل قصص النجاح)، فيُنزَل بمقدار الزيادة ليظهر القسم كاملًا حتى أسفله.
 */
export function sectionScrollY(el: HTMLElement): number {
  const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const r = el.getBoundingClientRect();
  let y = r.top + window.scrollY - pad;
  if (el.tagName === "SECTION") {
    const avail = window.innerHeight - pad;
    const over = r.height - avail;
    if (over > 0 && over <= avail * 0.3) y += over;
  }
  return y;
}
