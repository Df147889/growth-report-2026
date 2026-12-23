import { asset } from "@/lib/asset";
/**
 * سجل الصور والفيديو. لاستبدال عنصر: ضع الملف في public/images/final/ (أو public/video/)
 * ثم غيّر src هنا، واحذف temporary، وحدّث alt و focus (نقطة التركيز عند القص).
 * src: null => يظهر عنصر نائب منسجم مع الهوية.
 */
import type { MediaItem } from "./types";

const regionNames: Record<string, string> = {
  "SA-01": "منطقة الرياض",
  "SA-02": "منطقة مكة المكرمة",
  "SA-03": "منطقة المدينة المنورة",
  "SA-04": "المنطقة الشرقية",
  "SA-05": "منطقة القصيم",
  "SA-06": "منطقة حائل",
  "SA-07": "منطقة تبوك",
  "SA-08": "منطقة الحدود الشمالية",
  "SA-09": "منطقة جازان",
  "SA-10": "منطقة نجران",
  "SA-11": "منطقة الباحة",
  "SA-12": "منطقة الجوف",
  "SA-14": "منطقة عسير",
};

const items: MediaItem[] = [
  {
    id: "cover",
    kind: "image", // يمكن تحويله إلى "video" مع src لملف mp4 و poster
    src: "/images/final/cover-ncnp-building.webp",
    alt: "واجهة مبنى المركز الوطني لتنمية القطاع غير الربحي",
    fit: "cover",
    focus: "50% 60%",
    ratio: "16 / 9",
    slot: "الغلاف — صورة أو فيديو ممتد بعرض الشاشة، 2400×1350 بكسل على الأقل",
  },
  {
    id: "pillar-growth",
    src: "/images/temp/pillar-growth-riyadh.jpg",
    alt: "صورة ليلية لمدينة الرياض",
    fit: "cover",
    focus: "35% 50%",
    ratio: "4 / 5",
    temporary: true,
    slot: "افتتاحية ركيزة نموّ موجّه — قصّ تحريري عمودي، 1200×1500 بكسل",
  },
  {
    id: "map-backdrop",
    kind: "video",
    src: null,
    poster: "/images/temp/pillar-growth-riyadh.jpg",
    alt: "خلفية مشهد الخريطة",
    fit: "cover",
    focus: "50% 60%",
    ratio: "16 / 9",
    temporary: true,
    slot: "خلفية مشهد الخريطة — فيديو قصير صامت متكرر (mp4، 1920×1080، أقل من 8MB) أو صورة ليلية لمدينة",
  },
  {
    id: "pillar-card-growth",
    src: "/images/temp/pillar-growth-riyadh.jpg", // تجريبية
    temporary: true,
    focus: "40% 50%",
    alt: "صورة ركيزة نموّ موجّه",
    fit: "cover",
    ratio: "1 / 1",
    slot: "بطاقة الركيزة في فاصل الركائز — 1200×1200 بكسل",
  },
  {
    id: "pillar-card-enablement",
    src: "/images/temp/cover-ncnp-building.png", // تجريبية
    temporary: true,
    focus: "45% 40%",
    alt: "صورة ركيزة تمكين فاعل",
    fit: "cover",
    ratio: "1 / 1",
    slot: "بطاقة الركيزة في فاصل الركائز — 1200×1200 بكسل",
  },
  {
    id: "pillar-card-satisfaction",
    src: "/images/temp/pillar-growth-riyadh.jpg", // تجريبية
    temporary: true,
    focus: "75% 60%",
    alt: "صورة ركيزة تجربة متميزة",
    fit: "cover",
    ratio: "1 / 1",
    slot: "بطاقة الركيزة في فاصل الركائز — 1200×1200 بكسل",
  },
  {
    id: "story-noa-special-registration",
    src: "/images/final/stories/energy-institute-cert.webp",
    alt: "شهادة ترخيص مؤسسة معهد الطاقة",
    fit: "contain",
    ratio: "4 / 3",
    slot: "صورة منجز — تُعرض كاملة داخل الإطار",
  },
  {
    id: "story-journalists-authority",
    src: "/images/final/stories/journalists-authority-cert.webp",
    alt: "شهادة تسجيل هيئة الصحفيين السعوديين",
    fit: "contain",
    ratio: "4 / 3",
    slot: "صورة منجز — تُعرض كاملة داخل الإطار",
  },
  {
    id: "story-gates-office",
    src: "/images/final/story-gates-office.png",
    alt: "شهادة تسجيل مكتب مؤسسة غيتس الإقليمي في الرياض",
    fit: "contain",
    focus: "50% 50%",
    ratio: "4 / 3",
    slot: "قصة نجاح — 1600×1600 بكسل، تُقص حول نقطة التركيز في البطاقة وقارئ القصة",
  },
  {
    id: "story-riyadh-arts",
    src: "/images/final/story-riyadh-arts.webp",
    alt: "مدخل مبنى بواجهة زجاجية بين جدارين حجريين، لقصة تسجيل جامعة الرياض للفنون",
    fit: "cover",
    focus: "50% 55%",
    ratio: "4 / 3",
    slot: "قصة نجاح — 1600×1600 بكسل، تُقص حول نقطة التركيز في البطاقة وقارئ القصة",
  },
  {
    id: "story-fund-models",
    src: "/images/final/stories/fund-models-booklets-v2.webp",
    alt: "أدلة الصناديق الثلاثة: صندوق أمانة منطقة الرياض، وصندوق حي الملقا، وصندوق مدرار",
    fit: "contain", // صورة المنجز من ملف «قصص النجاح وصورها»: تُعرض كاملة دون قص
    ratio: "4 / 3",
    slot: "صورة منجز — تُعرض كاملة داخل الإطار",
  },
  {
    id: "story-misk-youth",
    src: "/images/final/stories/misk-youth.webp",
    alt: "برنامج حاضنة مسك للمبادرات",
    fit: "contain", // صورة المنجز من ملف «قصص النجاح وصورها»: تُعرض كاملة دون قص
    ratio: "4 / 3",
    slot: "صورة منجز — تُعرض كاملة داخل الإطار",
  },
  {
    id: "story-fund-obstacles",
    src: "/images/final/stories/fund-obstacles.webp",
    alt: "تقرير مشروع تفعيل طلبات الصناديق الأهلية والعائلية",
    fit: "contain", // صورة المنجز من ملف «قصص النجاح وصورها»: تُعرض كاملة دون قص
    ratio: "4 / 3",
    slot: "صورة منجز — تُعرض كاملة داخل الإطار",
  },
  {
    id: "story-development-needs",
    src: "/images/final/stories/development-needs.webp",
    alt: "لوحات رصد الاحتياجات التنموية حسب المنطقة",
    fit: "contain", // صورة المنجز من ملف «قصص النجاح وصورها»: تُعرض كاملة دون قص
    ratio: "4 / 3",
    slot: "صورة منجز — تُعرض كاملة داخل الإطار",
  },
  {
    id: "story-security-screening",
    src: "/images/final/stories/security-screening.webp",
    alt: "درع رقمي مضيء بعلامة تحقق",
    fit: "cover",
    focus: "50% 50%",
    ratio: "4 / 3",
    slot: "صورة منجز — 1600×1600 بكسل",
  },
  {
    id: "story-power-bi",
    src: "/images/final/stories/power-bi.webp",
    alt: "لوحة تقارير تشغيلية على Power BI",
    fit: "contain", // صورة المنجز من ملف «قصص النجاح وصورها»: تُعرض كاملة دون قص
    ratio: "4 / 3",
    slot: "صورة منجز — تُعرض كاملة داخل الإطار",
  },
  {
    id: "story-license-renewal",
    src: "/images/final/stories/license-renewal.webp",
    alt: "المادة 113 من اللائحة التنفيذية لنظام الجمعيات والمؤسسات الأهلية",
    fit: "contain", // صورة المنجز من ملف «قصص النجاح وصورها»: تُعرض كاملة دون قص
    ratio: "4 / 3",
    slot: "صورة منجز — تُعرض كاملة داخل الإطار",
  },
  {
    id: "story-innovation-challenge",
    src: "/images/final/stories/innovation-challenge.webp",
    alt: "غلاف دراسة التحدي رقم 8: ضعف الابتكار في الخدمات والمنتجات المقدمة من القطاع غير الربحي",
    fit: "contain", // صورة المنجز من ملف «قصص النجاح وصورها»: تُعرض كاملة دون قص
    ratio: "4 / 3",
    slot: "صورة منجز — تُعرض كاملة داخل الإطار",
  },
  {
    id: "story-spa-coverage",
    src: "/images/final/stories/spa-coverage.webp",
    alt: "شعار وكالة الأنباء السعودية (واس)",
    fit: "contain", // صورة المنجز من ملف «قصص النجاح وصورها»: تُعرض كاملة دون قص
    ratio: "4 / 3",
    slot: "صورة منجز — تُعرض كاملة داخل الإطار",
  },
  {
    id: "story-technical-assessment",
    src: "/images/final/stories/technical-assessment.webp",
    alt: "خدمة قياس الأداء الفني للمنظمات غير الربحية على منصة نوى",
    fit: "contain", // صورة المنجز من ملف «قصص النجاح وصورها»: تُعرض كاملة دون قص
    ratio: "4 / 3",
    slot: "صورة منجز — تُعرض كاملة داخل الإطار",
  },
  {
    id: "story-village-funding",
    src: "/images/final/stories/village-funding.webp",
    alt: "مبادرة القرى التنموية غير الربحية: تمويل 5 إلى 6 ملايين ريال",
    fit: "contain", // صورة المنجز من ملف «قصص النجاح وصورها»: تُعرض كاملة دون قص
    ratio: "4 / 3",
    slot: "صورة منجز — تُعرض كاملة داخل الإطار",
  },
  {
    id: "story-operating-model",
    src: "/images/final/stories/operating-model.webp",
    alt: "غلاف نموذج العمل للإدارة العامة لتمكين القطاع غير الربحي والخاص",
    fit: "contain", // صورة المنجز من ملف «قصص النجاح وصورها»: تُعرض كاملة دون قص
    ratio: "4 / 3",
    slot: "صورة منجز — تُعرض كاملة داخل الإطار",
  },
  {
    id: "story-villages-rajhi",
    src: "/images/final/stories/villages-rajhi.webp",
    alt: "اجتماع مبادرة القرى التنموية مع مؤسسة سليمان الراجحي الخيرية",
    fit: "contain", // صورة المنجز من البوربوينت (شريحة 33)
    ratio: "4 / 3",
    slot: "صورة منجز — تُعرض كاملة داخل الإطار",
  },
  {
    id: "story-supervisory-unit",
    src: "/images/final/stories/supervisory-unit.webp",
    alt: "شعار رئاسة الشؤون الدينية بالمسجد الحرام والمسجد النبوي",
    fit: "contain", // صورة المنجز من ملف «قصص النجاح وصورها»: تُعرض كاملة دون قص
    ratio: "4 / 3",
    slot: "صورة منجز — تُعرض كاملة داخل الإطار",
  },
  {
    id: "story-adaa-targets",
    src: "/images/final/stories/adaa-targets.webp",
    alt: "تقرير أداء للمركز الوطني لتنمية القطاع غير الربحي، الربع الثاني 2026",
    fit: "contain", // صورة المنجز من ملف «قصص النجاح وصورها»: تُعرض كاملة دون قص
    ratio: "4 / 3",
    slot: "صورة منجز — تُعرض كاملة داخل الإطار",
  },
  {
    id: "story-key-clients-method",
    src: "/images/final/stories/key-clients-method.webp",
    alt: "غلاف منهجية تصنيف كبار العملاء",
    fit: "contain", // صورة المنجز من ملف «قصص النجاح وصورها»: تُعرض كاملة دون قص
    ratio: "4 / 3",
    slot: "صورة منجز — تُعرض كاملة داخل الإطار",
  },
  {
    id: "story-faster-permits",
    src: "/images/final/stories/faster-permits.webp",
    alt: "خدمة الموافقة على تنفيذ النشاط",
    fit: "contain", // صورة المنجز من ملف «قصص النجاح وصورها»: تُعرض كاملة دون قص
    ratio: "4 / 3",
    slot: "صورة منجز — تُعرض كاملة داخل الإطار",
  },
  {
    id: "story-enablers-page",
    src: "/images/final/stories/enablers-portal.webp",
    alt: "صفحة خدمات ممكني القطاع غير الربحي في بوابة المركز",
    fit: "contain", // صورة المنجز من ملف «قصص النجاح وصورها»: تُعرض كاملة دون قص
    ratio: "4 / 3",
    slot: "صورة منجز — تُعرض كاملة داخل الإطار",
  },
  {
    id: "story-charity-compliance",
    src: "/images/final/stories/charity-compliance.webp",
    alt: "شرائح من تقرير التزام منظمات دعم العمل الخيري بالمعايير الفنية",
    fit: "contain", // صورة المنجز من ملف «قصص النجاح وصورها»: تُعرض كاملة دون قص
    ratio: "4 / 3",
    slot: "صورة منجز — تُعرض كاملة داخل الإطار",
  },
  {
    id: "story-key-clients-satisfaction",
    src: "/images/final/stories/key-clients-satisfaction.webp",
    alt: "رضا كبار العملاء 90%",
    fit: "contain", // صورة المنجز من ملف «قصص النجاح وصورها»: تُعرض كاملة دون قص
    ratio: "4 / 3",
    slot: "صورة منجز — تُعرض كاملة داخل الإطار",
  },
  {
    id: "story-riyadh-emirate-files",
    src: "/images/final/stories/riyadh-emirate-royal-court.webp",
    alt: "شعارا إمارة منطقة الرياض والديوان الملكي",
    fit: "contain", // صورة المنجز من ملف «قصص النجاح وصورها»: تُعرض كاملة دون قص
    ratio: "4 / 3",
    slot: "صورة منجز — تُعرض كاملة داخل الإطار",
  },
  {
    id: "story-royal-court",
    src: "/images/final/stories/royal-court.webp",
    alt: "شعار الديوان الملكي",
    fit: "contain", // صورة المنجز من ملف «قصص النجاح وصورها»: تُعرض كاملة دون قص
    ratio: "4 / 3",
    slot: "صورة منجز — تُعرض كاملة داخل الإطار",
  },
  {
    id: "story-beneficiary-rank",
    src: "/images/final/stories/beneficiary-rank.webp",
    alt: "جدول ترتيب الجهات الحكومية في منظور رضا المستفيد",
    fit: "contain", // صورة المنجز من ملف «قصص النجاح وصورها»: تُعرض كاملة دون قص
    ratio: "4 / 3",
    slot: "صورة منجز — تُعرض كاملة داخل الإطار",
  },
  {
    id: "story-satisfaction-automation",
    src: "/images/final/stories/satisfaction-automation.webp",
    alt: "موظف في مركز الاتصال ولوحة قياس رضا المستفيدين",
    fit: "contain", // صورة المنجز من ملف «قصص النجاح وصورها»: تُعرض كاملة دون قص
    ratio: "4 / 3",
    slot: "صورة منجز — تُعرض كاملة داخل الإطار",
  },
  {
    id: "story-ai-complaints",
    src: "/images/final/stories/ai-complaints.webp",
    alt: "لوحات تحليل الشكاوى والاستفسارات",
    fit: "contain", // صورة المنجز من ملف «قصص النجاح وصورها»: تُعرض كاملة دون قص
    ratio: "4 / 3",
    slot: "صورة منجز — تُعرض كاملة داخل الإطار",
  },
  {
    id: "story-remote-service",
    src: "/images/final/stories/remote-service.webp",
    alt: "لوحة متابعة خدمة المتعاملين عن بعد",
    fit: "contain", // صورة المنجز من ملف «قصص النجاح وصورها»: تُعرض كاملة دون قص
    ratio: "4 / 3",
    slot: "صورة منجز — تُعرض كاملة داخل الإطار",
  },
  {
    id: "story-supervisory-enablement-satisfaction",
    src: "/images/final/stories/supervisory-enablement-office.webp",
    alt: "مكتب تواصل مجهز بالهواتف والسماعات",
    fit: "contain", // صورة من المستخدم: تُعرض كاملة دون قص
    ratio: "4 / 3",
    slot: "صورة منجز — تُعرض كاملة داخل الإطار",
  },
  {
    id: "story-first-contact",
    src: "/images/final/stories/first-contact-quarters.webp",
    alt: "نسبة الحل من أول تواصل خلال أرباع 2026",
    fit: "contain", // صورة المنجز من ملف «قصص النجاح وصورها»: تُعرض كاملة دون قص
    ratio: "4 / 3",
    slot: "صورة منجز — تُعرض كاملة داخل الإطار",
  },
  {
    id: "story-rejected-requests",
    src: "/images/final/stories/rejected-requests.webp",
    alt: "جدول تحليل الطلبات الإلكترونية المرفوضة",
    fit: "contain", // صورة المنجز من ملف «قصص النجاح وصورها»: تُعرض كاملة دون قص
    ratio: "4 / 3",
    slot: "صورة منجز — تُعرض كاملة داخل الإطار",
  },
  ...Object.entries(regionNames).map(
    ([iso, name]): MediaItem => ({
      id: `region-${iso}`,
      src: `/images/final/regions/${iso}.webp`,
      alt: `صورة من ${name}`,
      fit: "cover",
      focus: "50% 50%",
      ratio: "16 / 9",
      slot: `تلميح الخريطة — صورة معلم من ${name}، 800×450 بكسل`,
    }),
  ),
];

export const media: Record<string, MediaItem> = Object.fromEntries(
  items.map((m) => [m.id, { ...m, src: asset(m.src), poster: asset(m.poster) }]),
);

export function getMedia(id: string): MediaItem {
  const m = media[id];
  if (!m) throw new Error(`Unknown media id: ${id}`);
  return m;
}

export const allMedia = items;

/**
 * صور المساهمين في قصص النجاح، بالاسم كما ورد في القصة.
 * ضع الصورة (مربعة، 400×400 بكسل على الأقل) في public/images/final/people/ ثم أضف السطر هنا، مثل:
 * "الاسم": "/images/final/people/name.jpg",
 * الاسم بلا صورة يظهر بأيقونة شخص في مكان الصورة.
 */
const peoplePhotos: Record<string, string> = {
  "تركي المطيري": "/images/final/people/turki-almutairi-c.jpg",
  "بدر المقحم": "/images/final/people/badr-almuqhim-c.jpg",
  "حمد العقيلي": "/images/final/people/hamad-alaqili-c.jpg",
  "ممدوح الشمري": "/images/final/people/mamdouh-alshammari-c.jpg",
  "مشاري المزروع": "/images/final/people/mishari-almazrou.jpg",
  "مطلق المفرجي": "/images/final/people/mutlaq-almufriji-c.jpg",
  "بدر الوقيت": "/images/final/people/badr-alwuqait-c.jpg",
  "مهنا المهنا": "/images/final/people/muhanna-almuhanna-c.jpg",
  "عبدالرحمن بن سعيد": "/images/final/people/abdulrahman-binsaeed-c.jpg",
  "عبدالله السعيد": "/images/final/people/abdullah-alsaeed-c.jpg",
  "محمد ال عامر": "/images/final/people/mohammed-alamer-c.jpg",
  "عبدالرحمن اليحيى": "/images/final/people/abdulrahman-alyahya-c.jpg",
  "فهد الجريسي": "/images/final/people/fahad-aljuraisi-c.jpg",
  "عابد الطلحي": "/images/final/people/abed-altalhi-c.jpg",
  "محمد بن محمود": "/images/final/people/mohammed-binmahmoud-c.jpg",
  "سلطان المقرن": "/images/final/people/sultan-almuqrin-c.jpg",
  "ناصر الشعيل": "/images/final/people/nasser-alshuail-c.jpg",
  "حمد الخريف": "/images/final/people/hamad-alkhuraif-c.jpg",
};

/** المساهمات بلا صورة: تظهر لهن أيقونة امرأة بحجاب بدل أيقونة الشخص. */
const womenContributors = new Set([
  "أثير الحوشان",
  "أمجاد العتيبي",
  "أميرة السكيري",
  "إيمان العياضي",
  "الهنوف القحطاني",
  "روان الجريس",
  "ساره آل فراج",
  "شوق العصيمي",
  "عبير العقيل",
  "نوف الحبابي",
  "نوف العتيبي",
  "هدى الخطاف",
  "هديل الضلعان",
]);

export function isWoman(name: string): boolean {
  return womenContributors.has(name);
}

export function personPhoto(name: string): string | null {
  const src = peoplePhotos[name];
  return src ? asset(src) : null;
}
