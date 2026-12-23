/**
 * محتوى التقرير السنوي لقطاع النمو 2026.
 * المصدر: «هيكل التقرير السنوي لقطاع النمو2.pptx». رقم الشريحة مذكور في كل عنصر (source.slide).
 * النصوص منقولة كما وردت في التقرير. أي نص كُتب للواجهة فقط موسوم بتعليق «نص واجهة».
 */
import type { Department, Indicator, Pillar, PillarSummary, RegionDataset, YearComparison } from "./types";

export const meta = {
  org: "المركز الوطني لتنمية القطاع غير الربحي",
  sector: "قطاع النمو",
  reportTitle: "قطاع النمو.. إنجازات وآثار 2026",
  year: "2026",
  footer: "التقرير السنوي 2026  ·  قطاع النمو",
};

/* ───────────── الغلاف (شريحة 1) ───────────── */
export const cover = {
  eyebrow: "قطاع النمو",
  // تعليق المراجعة: حذف «التقرير السنوي» واستخدام «قطاع النمو.. إنجازات وآثار 2026»
  title: "قطاع النمو.. إنجازات وآثار",
  year: "2026",
  org: meta.org,
  cta: "استكشف التقرير", // نص واجهة
  media: "cover",
};

/* ───────────── تمهيد: قطاع النمو (شريحة 3) ───────────── */
export const about = {
  kicker: "تمهيد",
  heading: "ما هو قطاع النمو؟", // بحسب تعليق المراجعة على الشريحة 3
  definition:
    "يُعنى قطاع النمو في المركز الوطني لتنمية القطاع غير الربحي بتحفيز نمو المنظمات غير الربحية وتوجيهها نحو الأولويات التنموية، وتعزيز دور الجهات الحكومية في تمكين القطاع غير الربحي، وتطوير المنتجات والخدمات، والارتقاء بتجربة المتعاملين وتعزيز رضاهم، بما يسهم في تعظيم الأثر التنموي للقطاع غير الربحي.",
  departmentsHeading: "إدارات القطاع",
  audienceHeading: "لمن نصنع القيمة؟",
  audiences: [
    { id: "interested", name: "شركاء النمو", detail: "المؤسسون المحتملون من الأفراد والقطاع الخاص.", icon: "team" },
    { id: "gov", name: "شركاء التمكين", detail: "الوحدات المعنية بالقطاع غير الربحي في الجهات الحكومية.", icon: "bank" },
    { id: "clients", name: "شركاء التجربة", detail: "المتعاملون مع المركز والمتواصلون معه عبر مختلف قنواته.", icon: "handshake" },
  ] as const,
  source: { slide: 3 },
};

/**
 * إدارات القطاع (شريحة 3). pillars = الركائز التي وردت فيها الإدارة في التقرير
 * («الإدارات المساهمة» في الشرائح 9 و14 و19، أو «الإدارة:» في القصص والمنجزات 10–11 و15–16 و20–21).
 */
export const departments: Department[] = [
  {
    id: "licensing",
    name: "التراخيص والتصاريح",
    role: "تأسيس المنظمات وتسجيلها، والتصريح لبرامجها",
    icon: "license",
    pillars: ["growth", "satisfaction"],
  },
  {
    id: "npo-private",
    name: "تمكين القطاع غير الربحي والخاص",
    role: "تمكين المنظمات، وتحفيز القطاع الخاص والمنشآت العائلية",
    icon: "enable",
    pillars: ["growth", "enablement", "satisfaction"],
  },
  {
    id: "cx",
    name: "تجربة المتعاملين",
    role: "رضا المستفيدين والمتعاملين، ومعالجة الشكاوى",
    icon: "experience",
    pillars: ["satisfaction"],
  },
  {
    id: "bizdev",
    name: "تطوير الأعمال",
    role: "الشراكات والتمويل والمنتجات الجديدة للقطاع",
    icon: "business",
    pillars: ["growth", "enablement"],
  },
  {
    id: "supervisory",
    name: "تمكين الوحدات الإشرافية",
    role: "بناء قدرات الجهات المشرفة على المنظمات",
    icon: "shield",
    pillars: ["enablement", "satisfaction"],
  },
];

/* ───────────── ركائز قطاع النمو (شريحة 5) ───────────── */
export const pillarsIntro = {
  heading: "ركائز قطاع النمو",
  intro:
    "يوجّه قطاع النمو تأسيس المنظمات غير الربحية نحو المناطق والتخصصات ذات الأولوية، ويطوّر قدرات الجهات المشرفة عليها، ويعمل على تحسين تجربة المتعاملين والمستفيدين. وتنتظم هذه الجهود من خلال ثلاث ركائز رئيسة.",
  source: { slide: 5 },
};

/* ───────────── توزيع المنظمات حسب المناطق (شريحة 4، وأصلها في الشريحة 8) ─────────────
 * previous: أعداد 2025 حسب المنطقة غير واردة في التقرير. أدخلها هنا عند اعتمادها
 * فتظهر أسهم التغير وقيم 2025 في التلميح تلقائيًا. */
/** غير معروضة حاليًا: أعداد المنظمات حسب المنطقة من تقرير الترخيص (محفوظة للرجوع إليها). */
export const regionsDataset: RegionDataset = {
  id: "licensed-entities-by-region",
  title: "توزيع المنظمات المرخصة وفقًا لنطاقها الجغرافي",
  entityType: "منظمات غير ربحية مرخّصة",
  period: { kind: "cumulative", label: "تراكمي" },
  currentYear: "2026",
  previousYear: "2025",
  total: 8356,
  regions: [
    { iso: "SA-01", name: "منطقة الرياض", count: 2225, previous: null, media: "region-SA-01" },
    { iso: "SA-02", name: "منطقة مكة المكرمة", count: 1649, previous: null, media: "region-SA-02" },
    { iso: "SA-05", name: "منطقة القصيم", count: 833, previous: null, media: "region-SA-05" },
    { iso: "SA-04", name: "المنطقة الشرقية", count: 716, previous: null, media: "region-SA-04" },
    { iso: "SA-14", name: "منطقة عسير", count: 679, previous: null, media: "region-SA-14" },
    { iso: "SA-03", name: "منطقة المدينة المنورة", count: 496, previous: null, media: "region-SA-03" },
    { iso: "SA-06", name: "منطقة حائل", count: 431, previous: null, media: "region-SA-06" },
    { iso: "SA-09", name: "منطقة جازان", count: 383, previous: null, media: "region-SA-09" },
    { iso: "SA-11", name: "منطقة الباحة", count: 232, previous: null, media: "region-SA-11" },
    { iso: "SA-12", name: "منطقة الجوف", count: 232, previous: null, media: "region-SA-12" },
    { iso: "SA-10", name: "منطقة نجران", count: 162, previous: null, media: "region-SA-10" },
    { iso: "SA-08", name: "منطقة الحدود الشمالية", count: 161, previous: null, media: "region-SA-08" },
    { iso: "SA-07", name: "منطقة تبوك", count: 157, previous: null, media: "region-SA-07" },
  ],
  source: { slide: 4, note: "من تقرير الإدارة العامة للتراخيص والتصاريح" },
  // نص واجهة: قراءة وصفية للأرقام الواردة، تحتاج اعتمادًا (انظر CONTENT_REVIEW.md)
  steps: [
    {
      id: "all",
      text: "8,356 منظمة غير ربحية مرخّصة، موزّعة على مناطق المملكة الثلاث عشرة.",
      highlight: [],
    },
    {
      id: "top",
      text: "منطقة الرياض (2,225) ومنطقة مكة المكرمة (1,649) تضمّان معًا 3,874 منظمة.",
      highlight: ["SA-01", "SA-02"],
    },
    {
      id: "middle",
      text: "تليهما منطقة القصيم (833)، والمنطقة الشرقية (716)، ومنطقة عسير (679)، ومنطقة المدينة المنورة (496).",
      highlight: ["SA-05", "SA-04", "SA-14", "SA-03"],
    },
    {
      id: "low",
      text: "وأقل المناطق عددًا: منطقة نجران (162)، ومنطقة الحدود الشمالية (161)، ومنطقة تبوك (157).",
      highlight: ["SA-10", "SA-08", "SA-07"],
    },
  ],
};

/* ───────────── أرقام «المشهد العام» (شريحة 4) موزعة على الركائز ───────────── */
/** غير معروضة حاليًا في «نموّ موجّه» (محفوظة للرجوع إليها). */
export const growthComparisons: YearComparison[] = [
  {
    id: "specialized-npos",
    label: "عدد المنظمات غير الربحية النوعية المؤسسة",
    current: { year: "2026", value: 157, display: "157" },
    previous: { year: "2025", value: 141, display: "141" },
    unit: "count",
    period: { kind: "period", label: "خلال العام" },
    source: { slide: 4 },
  },
  {
    id: "family-funds",
    label: "عدد الصناديق العائلية المؤسسة",
    current: { year: "2026", value: 337, display: "337" },
    previous: { year: "2025", value: 335, display: "335" },
    unit: "count",
    period: { kind: "period", label: "خلال العام" },
    source: { slide: 4 },
  },
  {
    id: "community-funds",
    label: "عدد الصناديق الأهلية المؤسسة",
    current: { year: "2026", value: 21, display: "21" },
    previous: { year: "2025", value: 5, display: "5" },
    unit: "count",
    period: { kind: "period", label: "خلال العام" },
    source: { slide: 4 },
  },
];

/** للمرحلة التالية: تُعرض في «المشهد العام» للركيزتين الثانية والثالثة. */
export const laterComparisons: Record<string, YearComparison[]> = {
  enablement: [
    {
      id: "services-developed",
      label: "عدد الخدمات والمنتجات ونماذج الأعمال المطوّرة",
      current: { year: "2026", value: 9, display: "9" },
      previous: { year: "2025", value: 7, display: "7" },
      unit: "count",
      period: { kind: "period", label: "خلال العام" },
      source: { slide: 4 },
    },
  ],
  satisfaction: [
    {
      id: "sla-closure",
      label: "إغلاق تذاكر الشكاوى والاستفسارات ضمن اتفاقية مستوى الخدمة",
      current: { year: "2026", value: 91, display: "91%" },
      previous: { year: "2025", value: 87, display: "87%" },
      unit: "percent",
      period: { kind: "period", label: "نسبة العام" },
      source: { slide: 4 },
    },
  ],
};

/* ───────────── الركيزة 1: نموّ موجّه (شرائح 6–11) ───────────── */
export const growthPillar: Pillar = {
  id: "growth",
  number: "01",
  name: "نموّ موجّه",
  question: "أبرز المؤشرات نحو النمو الموجّه",
  definition:
    "توسيع قاعدة المنظمات غير الربحية، وتوجيه تأسيسها نحو المناطق والتخصصات ذات الأولوية التنموية.",
  available: true,
  media: "pillar-card-growth",
  opener: {
    media: "pillar-growth",
    headline: { indicatorId: "npo-growth" },
  },
  snapshot: {
    kicker: "المشهد العام", // يظهر في الفهرس الجانبي فقط
    intro:
      "يعكس المشهد العام للقطاع غير الربحي نموًا متواصلًا في أعداد المنظمات، وتنوّعًا في مجالاتها، وحضورًا متناميًا في التخصصات ذات الأولوية التنموية.",
    // الرقم الرئيسي من تقرير الترخيص، مستقل عن مجاميع الرسوم أدناه
    headline: {
      value: 8474,
      display: "8,474",
      label: "منظمة غير ربحية مرخّصة حتى العام 2026",
      period: { kind: "cumulative", label: "رقم تراكمي" },
      source: "المصدر: تقرير الترخيص", // نص واجهة
    },
    // الرسوم التالية من ملف بيانات المنظمات
    entityTypes: {
      title: "توزيع المنظمات غير الربحية حسب نوع المنظمة", // بطلب المستخدم
      source: "المصدر: ملف بيانات المنظمات", // نص واجهة
      previousYear: "2025",
      currentYear: "2026",
      totalLabel: "المجموع", // نص واجهة
      addedLabel: "إضافات 2026",
      // من جدول نوع المنظمة: previous = نهاية 2025، current = نهاية 2026 (الإجمالي)، added = الزيادة (عدد 2026)، growth = نسبة الزيادة كما في الجدول
      items: [
        // أرقام محدّثة بطلب المستخدم؛ النسبة = عدد 2026 ÷ (الإجمالي − عدد 2026)
        { name: "جمعية أهلية", previous: 5564, added: 885, current: 6449, yearly: { "2025": 1022, "2026": 885 }, growth: "15.9" },
        { name: "صندوق عائلي", previous: 945, added: 352, current: 1297, yearly: { "2025": 337, "2026": 352 }, growth: "37.2" },
        { name: "مؤسسة أهلية", previous: 578, added: 122, current: 700, yearly: { "2025": 141, "2026": 122 }, growth: "21.1" },
        { name: "صندوق أهلي", previous: 2, added: 26, current: 28, yearly: { "2025": 2, "2026": 26 }, growth: "1300" },
      ],
    },
    regionGrowth: {
      title: "نمو رصيد المنظمات حسب المنطقة",
      legendTitle: "نسبة النمو", // نص واجهة
      note: "نسبة النمو: عدد 2026 مقارنةً بالرصيد قبله (الإجمالي ناقص عدد 2026).",
      source: "المصدر: ملف بيانات المنظمات", // نص واجهة
      pickLabel: "اختر المنطقة", // نص واجهة
      previousYear: "2025",
      currentYear: "2026",
      // من جدول النطاق الجغرافي (المنطقة): current = الزيادة (عدد 2026)، total = نهاية 2026 (الإجمالي، يظهر على الخريطة)، growth = نسبة الزيادة كما في الجدول
      items: [
        { iso: "SA-12", name: "الجوف", growth: { value: 27, display: "+27%" }, previous: 25, current: 50, total: 235 },
        { iso: "SA-14", name: "عسير", growth: { value: 23.6, display: "+23.6%" }, previous: 123, current: 133, total: 696 },
        { iso: "SA-05", name: "القصيم", growth: { value: 20.3, display: "+20.3%" }, previous: 139, current: 142, total: 840 },
        { iso: "SA-01", name: "الرياض", growth: { value: 19.3, display: "+19.3%" }, previous: 360, current: 366, total: 2258 },
        { iso: "SA-08", name: "الحدود الشمالية", growth: { value: 27.1, display: "+27.1%" }, previous: 34, current: 35, total: 164 },
        { iso: "SA-09", name: "جازان", growth: { value: 20.1, display: "+20.1%" }, previous: 64, current: 65, total: 388 },
        { iso: "SA-11", name: "الباحة", growth: { value: 17.4, display: "+17.4%" }, previous: 36, current: 35, total: 236 },
        { iso: "SA-04", name: "الشرقية", growth: { value: 19.3, display: "+19.3%" }, previous: 121, current: 118, total: 730 },
        { iso: "SA-02", name: "مكة المكرمة", growth: { value: 21.5, display: "+21.5%" }, previous: 368, current: 296, total: 1670 },
        { iso: "SA-10", name: "نجران", growth: { value: 14.9, display: "+14.9%" }, previous: 28, current: 21, total: 162 },
        { iso: "SA-03", name: "المدينة المنورة", growth: { value: 17.8, display: "+17.8%" }, previous: 103, current: 76, total: 504 },
        { iso: "SA-07", name: "تبوك", growth: { value: 10.5, display: "+10.5%" }, previous: 23, current: 15, total: 158 },
        { iso: "SA-06", name: "حائل", growth: { value: 8.2, display: "+8.2%" }, previous: 78, current: 33, total: 433 },
      ],
    },
    categories: {
      title: "التوزيع حسب تصنيف المنظمة (الجمعيات والمؤسسات)", // كما في التقرير
      // من جدول التصنيف الرئيسي: total = نهاية 2026 (يظهر على البطاقة)، counts["2026"] = الزيادة، growth = نسبة الزيادة كما في الجدول.
      // «تصنيف أساسي أخرى» (3) موزّع: 2 إلى الدعوة والإرشاد، و1 إلى الثقافة والترفيه، وأُعيد حساب نسبتيهما: 88÷337 = 26.1%، 114÷1,125 = 10.1%
      source: "المصدر: ملف بيانات المنظمات", // نص واجهة
      years: ["2025", "2026"],
      highlight: ["الصحة", "التعليم والأبحاث", "الثقافة والترفيه", "البيئة"],
      // الصناديق ليست تصنيفًا: تُعرض في شريط مستقل أسفل البطاقات ليكتمل المجموع 8,474
      items: [
        { name: "الثقافة والترفيه", counts: { "2025": 100, "2026": 87 }, total: 424, growth: "25.8" },
        { name: "التعليم والأبحاث", counts: { "2025": 148, "2026": 93 }, total: 465, growth: "25" },
        { name: "الصحة", counts: { "2025": 87, "2026": 114 }, total: 564, growth: "25.3" },
        { name: "الخدمات الاجتماعية", counts: { "2025": 262, "2026": 243 }, total: 1873, growth: "14.9" },
        { name: "البيئة", counts: { "2025": 112, "2026": 128 }, total: 422, growth: "43.5" },
        { name: "التنمية والإسكان", counts: { "2025": 100, "2026": 91 }, total: 1249, growth: "7.9" },
        { name: "التأييد والمؤازرة", counts: { "2025": 23, "2026": 20 }, total: 125, growth: "19" },
        { name: "دعم العمل الخيري", counts: { "2025": 89, "2026": 68 }, total: 512, growth: "15.3" },
        { name: "الدعوة والإرشاد والتعليم الديني وخدمة ضيوف الرحمن", counts: { "2025": 192, "2026": 122 }, total: 1246, growth: "10.9" },
        { name: "الروابط المهنية", counts: { "2025": 49, "2026": 40 }, total: 243, growth: "19.7" },
        // من التقرير (شريحة 9): 1,321 والزيادة 352 بنسبة 36.33%
        { name: "الصناديق الأهلية", counts: { "2026": 352 }, total: 1321, growth: "36.3" },
      ],
    },
  },
  indicators: {
    heading: "أبرز المؤشرات نحو النمو الموجّه",
    intro:
      "يعمل قطاع النمو من خلال ركيزة النموّ الموجّه على توسيع قاعدة المنظمات غير الربحية من خلال:",
    bullets: [
      { lead: "تنويع خيارات تأسيس", rest: " الجمعيات والمؤسسات والصناديق بما يتناسب مع طبيعة عملها." },
      {
        lead: "تطوير مسارات التسجيل",
        rest: " بالتنسيق مع الجهات المعنية، بما يشمل المنظمات غير الربحية ذات الطبيعة الخاصة.",
      },
      {
        lead: "توجيه تأسيس المنظمات",
        rest: " نحو المناطق والتخصصات ذات الأولوية التنموية، بما يلبي احتياجات المجتمع.",
      },
    ],
    stakeholders: ["شركاء النمو"],
    departments: ["التراخيص والتصاريح"],
    items: [
      {
        id: "npo-growth",
        label: "النسبة المئوية للزيادة في أعداد المنظمات غير الربحية",
        value: 432,
        display: "432%",
        unit: "percent",
        target: { value: 410, display: "410%" },
        reportedDeviation: "5.37%",
        period: { kind: "period", label: "2026" },
        source: { slide: 9 },
      },
      {
        id: "priority-npos",
        label: "نسبة المنظمات غير الربحية المتخصصة التي تدعم الأولويات التنموية",
        value: 97.5,
        display: "97.5%",
        unit: "percent",
        target: { value: 97, display: "97%" },
        reportedDeviation: "0.52%",
        period: { kind: "period", label: "2026" },
        source: { slide: 9 },
      },
      {
        id: "gdp-share",
        label: "نسبة مساهمة القطاع غير الربحي في الناتج المحلي الإجمالي",
        value: 1.86,
        display: "1.86%",
        unit: "percent",
        target: { value: 1.56, display: "1.56%" },
        reportedDeviation: "19.23%", // (1.86 − 1.56) ÷ 1.56
        period: { kind: "period", label: "2026" },
        source: { slide: 9 },
      },
      {
        id: "specialized-npos",
        label: "عدد المنظمات غير الربحية النوعية المؤسسة",
        value: 159,
        display: "159",
        unit: "count",
        target: { value: 155, display: "155" },
        reportedDeviation: "2.58%",
        period: { kind: "period", label: "2026" },
        source: { slide: 9 },
      },
      {
        id: "family-funds",
        label: "عدد الصناديق العائلية المؤسسة",
        value: 352,
        display: "352",
        unit: "count",
        target: { value: 369, display: "369" },
        reportedDeviation: "-4.61%",
        period: { kind: "period", label: "2026" },
        source: { slide: 9 },
      },
      {
        id: "community-funds",
        label: "عدد الصناديق الأهلية المؤسسة",
        value: 26,
        display: "26",
        unit: "count",
        target: { value: 25, display: "25" },
        reportedDeviation: "4.00%",
        period: { kind: "period", label: "2026" },
        source: { slide: 9 },
      },
    ],
  },
  stories: [
    {
      id: "gates-office",
      kickerLead: "مؤسسة غيتس",
      kicker: "في الرياض",
      title: "تسجيل المكتب الإقليمي لمؤسسة غيتس",
      whatWasDone: "",
      result: "عمل قطاع النمو بالتنسيق مع مؤسسة غيتس والجهات الحكومية وغير الربحية ذات العلاقة على استكمال متطلبات تسجيل المكتب الإقليمي للمؤسسة في المملكة، ومواءمة الإجراءات التنظيمية اللازمة. وتُوّجت هذه الجهود بتوقيع الاتفاقية وإصدار شهادة تسجيل المكتب الإقليمي لمؤسسة غيتس في الرياض، بما يتيح للمؤسسة ممارسة أعمالها ضمن إطار نظامي، ويفتح آفاقًا جديدة لتعزيز مكانة المملكة كوجهةً جاذبةً للمؤسسات غير الربحية العالمية.",
      emphasis: "إصدار شهادة تسجيل المكتب الإقليمي لمؤسسة غيتس في الرياض",
      contributors: ["تركي المطيري", "شوق العصيمي"],
      media: "story-gates-office",
      // النص من ملف «قصص النجاح وصورها» شريحة 2
      source: { slide: 2, note: "قصص النجاح وصورها" },
    },
    {
      id: "fund-models",
      kickerLead: "تصميم وتفعيل",
      kicker: "3 نماذج نوعية للصناديق الأهلية",
      title: "تصميم وتفعيل نماذج مبتكرة للصناديق الأهلية",
      whatWasDone: "",
      result: "توسيع خيارات تأسيس الصناديق الأهلية من خلال إتاحة ثلاثة نماذج تستهدف مجتمعات العمل والقرى والأحياء، بما يتلاءم مع طبيعة الجهات الداعمة والنطاق الجغرافي المستهدف.",
      emphasis: "ثلاثة نماذج تستهدف مجتمعات العمل والقرى والأحياء",
      list: ["صندوق أمانة منطقة الرياض - مجتمعات العمل", "صندوق حي الملقا - الأحياء", "صندوق مدرار - القرى"],
      contributors: ["ممدوح الشمري", "مشاري المزروع"],
      media: "story-fund-models",
      // النص من ملف «قصص النجاح وصورها» شريحة 2
      source: { slide: 2, note: "قصص النجاح وصورها" },
    },
    {
      id: "journalists-authority",
      kickerLead: "أول هيئة مهنية",
      kicker: "في سجلات المركز",
      title: "تسجيل هيئة الصحفيين السعوديين ثمرةً لجهود التواصل الاستباقي مع الهيئات المهنية.",
      whatWasDone: "",
      result: "في إطار جهود قطاع النمو لاستقطاب المنظمات غير الربحية القائمة وتوسيع قاعدة المنظمات المسجلة لدى المركز، بادر القطاع بالتواصل مع الهيئات المهنية، ودراسة أنظمتها الأساسية، وبحث التحديات المرتبطة بتسجيلها والعمل على معالجتها. وتُوّجت هذه الجهود بتسجيل هيئة الصحفيين السعوديين كأول هيئة مهنية تُسجّل لدى المركز، بما يفتح المجال لاستقطاب المزيد من الهيئات المهنية في مختلف التخصصات.",
      emphasis: "تسجيل هيئة الصحفيين السعوديين كأول هيئة مهنية تُسجّل لدى المركز",
      contributors: ["تركي المطيري"],
      media: "story-journalists-authority",
      // قصة نجاح إضافية أرسلها المستخدم
      source: { slide: 3, note: "قصة نجاح إضافية" },
    },
    {
      id: "noa-special-registration",
      kickerLead: "مسار جديد",
      kicker: "للتسجيل عبر منصة «نوى»",
      title: "استحداث خدمة إلكترونية لتسجيل المنظمات غير الربحية ذات الطبيعة الخاصة.",
      whatWasDone: "",
      result: "استحدث قطاع النمو، بالتعاون مع قطاع التحول الرقمي، خدمة إلكترونية لتسجيل المنظمات غير الربحية ذات الطبيعة الخاصة عبر منصة «نوى»، شملت تصميم رحلة المستفيد، وتطوير متطلبات التسجيل، وأتمتة إجراءات دراسة الطلبات واعتمادها وإصدار الشهادات، بما يسهم في تسهيل رحلة المستفيد وتوسيع نطاق الخدمات الإلكترونية التي يقدمها المركز.",
      emphasis: "خدمة إلكترونية لتسجيل المنظمات غير الربحية ذات الطبيعة الخاصة عبر منصة «نوى»",
      contributors: ["ممدوح الشمري"],
      media: "story-noa-special-registration",
      // قصة بديلة عن «تسجيل جامعة الرياض للفنون» أرسلها المستخدم
      source: { slide: 3, note: "قصة نجاح بديلة" },
    },
    {
      id: "power-bi",
      kickerLead: "بنك بيانات ذكي",
      kicker: "لقطاع النمو.. من البيانات إلى دعم القرار",
      indexLabel: "بنك بيانات ذكي لقطاع النمو",
      title: "رؤية شاملة لأداء قطاع النمو",
      whatWasDone: "",
      result: "طوّر قطاع النمو بنك بيانات ذكيًا يجمع بيانات المنظمات غير الربحية والاحتياجات التنموية والبرامج والأنشطة ورضا المتعاملين، ويحوّلها إلى مؤشرات ولوحات معلومات تفاعلية، مما أتاح رؤية متكاملة لأداء القطاع، وعزّز القدرة على متابعة الأداء وتحليل الاتجاهات واتخاذ القرارات المبنية على البيانات.",
      emphasis: "رؤية متكاملة لأداء القطاع",
      contributors: ["حمد العقيلي", "ناصر الشعيل", "عابد الطلحي"],
      media: "story-power-bi",
      // النص من ملف «قصص النجاح وصورها» شريحة 4
      source: { slide: 4, note: "قصص النجاح وصورها" },
    },
    {
      id: "development-needs",
      kickerLead: "توجيه التأسيس",
      kicker: "وفق الاحتياج التنموي",
      title: "تطوير نموذج تشاركي لرصد الاحتياجات التنموية",
      whatWasDone: "",
      result: "طوّر قطاع النمو، بالتعاون مع الجهات المشرفة فنيًا، نموذجًا لرصد الاحتياجات التنموية وتحديد المجالات ذات الأولوية، ووضع خارطة عمل وآلية للتحديث الدوري تضمن مواكبة المتغيرات التنموية.",
      emphasis: "نموذجًا لرصد الاحتياجات التنموية وتحديد المجالات ذات الأولوية",
      contributors: ["عبير العقيل"],
      media: "story-development-needs",
      // قصة بديلة عن «إغلاق مشروع 60 مؤسسة أهلية» أرسلها المستخدم
      source: { slide: 3, note: "قصة نجاح بديلة" },
    },
    {
      id: "spa-coverage",
      kickerLead: "منجزات النمو",
      kicker: "عبر «واس»",
      title: "تعزيز الحضور الإعلامي لقطاع النمو عبر وكالة الأنباء السعودية",
      whatWasDone: "",
      result: "طوّر قطاع النمو، بالتعاون مع وكالة الأنباء السعودية «واس»، محتوى إعلاميًا نوعيًا يسلّط الضوء على أبرز مبادرات المركز ومنجزاته وأثرها التنموي، بما يسهم في تعزيز الوعي بدور القطاع غير الربحي وتوسيع نطاق الوصول إلى المجتمع، بقيمة إعلامية تقديرية تتراوح بين 250 و500 ألف ريال.",
      emphasis: "بقيمة إعلامية تقديرية تتراوح بين 250 و500 ألف ريال",
      contributors: ["حمد العقيلي", "مهنا المهنا"],
      media: "story-spa-coverage",
      // النص من ملف «قصص النجاح وصورها» شريحة 6
      source: { slide: 6, note: "قصص النجاح وصورها" },
    },
    {
      id: "security-screening",
      kickerLead: "22+",
      kickerLeadUnit: "ألف",
      kicker: "عملية تحقق",
      indexLabel: "+22 ألف عملية تحقق",
      title: "",
      whatWasDone: "",
      result: "في رحلة عمل اتسمت بالتكامل والتنسيق المستمر مع الجهة المختصة، نجح فريق قطاع النمو في استكمال أعمال المسح الأمني لأكثر من 22 ألف اسم، بما يعكس كفاءة التنسيق المؤسسي والقدرة على إنجاز الأعمال واسعة النطاق.",
      emphasis: "استكمال أعمال المسح الأمني لأكثر من 22 ألف اسم",
      contributors: ["مطلق المفرجي", "بدر المقحم", "ناصر الشعيل"],
      media: "story-security-screening",
      figure: "+22 ألف",
      // قصة نجاح إضافية أرسلها المستخدم
      source: { slide: 4, note: "قصة نجاح إضافية" },
    },
    {
      id: "misk-youth",
      kickerLead: "تأسيس 12 جمعية شبابية",
      kicker: "بدعم بلغ 36 مليون ريال",
      title: "تمكين المنظمات الشبابية بالشراكة مع مسك",
      whatWasDone: "تيسير إجراءات التأسيس ومعالجة التحديات وتسريع الطلبات، ضمن النسخة السادسة من حاضنة مسك للمبادرات.",
      result: "تأسيس 12 جمعية شبابية بدعم 36 مليون ريال، في التقنية والذكاء الاصطناعي، والثقافة والتراث، والتعليم والابتكار.",
      contributors: ["بدر المقحم"],
      media: "story-misk-youth",
      // النص من ملف «قصص النجاح وصورها» شريحة 2
      source: { slide: 2, note: "قصص النجاح وصورها" },
    },
  ],
  achievements: [],
};

/* ───────────── الركيزة 2: تمكين فاعل (شرائح 14–16) — «المشهد العام» يُضاف لاحقًا ───────────── */
export const enablementPillar: Pillar = {
  id: "enablement",
  number: "02",
  name: "تمكين فاعل",
  question: "أبرز المؤشرات نحو التمكين الفاعل",
  definition:
    "تمكين القطاع غير الربحي في الجهات الحكومية، وتعزيز فاعلية الوحدات الإشرافية، وتطوير منتجات ومبادرات نوعية تدعم نمو القطاع.",
  available: true,
  media: "pillar-card-enablement",
  opener: { media: "pillar-card-enablement", headline: { indicatorId: "permit-time" } },
  snapshot: {
    kicker: "المشهد العام", // يظهر في الفهرس الجانبي فقط
    intro:
      "عمل قطاع النمو على تمكين القطاع غير الربحي في الجهات الحكومية، وتعزيز فاعلية الوحدات الإشرافية، من خلال توسيع فرص مشاركة المنظمات غير الربحية في تنمية المجتمع.",
    // من جداول «التوزيع حسب نوع المنظمة / المنطقة / المجال» (الإجمالي 32,307 برنامجًا ونشاطًا، 3,544 منظمة)
    headline: {
      value: 32307,
      display: "32,307",
      label: "برنامجًا ونشاطًا، نفّذتها 3,544 منظمة غير ربحية في 2026",
      period: { kind: "period", label: "2026" },
    },
    // من صفحة «الشركاء» في موقع المركز ncnp.gov.sa/ar/partners (الصفحات 1–3)، والمركز أولها
    // عدد المنظمات غير الربحية التابعة لكل وحدة: من جدول «منهجية القياس» (نصّ «لا يوجد» كما ورد)
    supervisors: {
      title: "الوحدات الإشرافية وعدد المنظمات غير الربحية التابعة لها",
      source: "المصدر: موقع المركز الوطني لتنمية القطاع غير الربحي", // نص واجهة
      note: "*23 مؤسسة مستقلة", // بطلب المستخدم: الملاحظة أسفل الشعارات
      items: [
        { name: "المركز الوطني لتنمية القطاع غير الربحي", logo: "/images/supervisory/00.webp", count: "477" },
      // بطلب المستخدم: وزارة الاستثمار أولًا بين الوحدتين اللتين عددهما «لا يوجد»
      { name: "وزارة الإستثمار", logo: "/images/supervisory/32.webp", count: "لا يوجد" },
      { name: "رئاسة الشؤون الدينية بالمسجد الحرام والمسجد النبوي", logo: "/images/supervisory/01.webp", count: "لا يوجد" },
        { name: "وزارة الموارد البشرية والتنمية الاجتماعية", logo: "/images/supervisory/02.webp", count: "2,739" },
        { name: "وزارة الشؤون الإسلامية والدعوة والإرشاد", logo: "/images/supervisory/03.webp", count: "1,108" },
        { name: "وزارة البلديات والإسكان", logo: "/images/supervisory/04.webp", count: "346" },
        { name: "الهيئة السعودية للبيانات والذكاء الاصطناعي", logo: "/images/supervisory/05.webp", count: "18" },
        { name: "وزارة الثقافة", logo: "/images/supervisory/06.webp", count: "222" },
        { name: "وزارة التعليم", logo: "/images/supervisory/07.webp", count: "311" },
        { name: "وزارة الاعلام", logo: "/images/supervisory/08.webp", count: "32" },
        { name: "هيئة التخصصات الصحية", logo: "/images/supervisory/09.webp", count: "82" },
        { name: "وزارة الاتصالات وتقنية المعلومات", logo: "/images/supervisory/10.webp", count: "61" },
        { name: "مدينة الملك عبدالعزيز للعلوم والتقنية", logo: "/images/supervisory/11.webp", count: "36" },
        { name: "وزارة الداخلية", logo: "/images/supervisory/12.webp", count: "98" },
        { name: "الهيئة العامة للاوقاف", logo: "/images/supervisory/13.webp", count: "30" },
        { name: "وزارة التجارة", logo: "/images/supervisory/14.webp", count: "52" },
        { name: "الهيئة العامة للمعارض والمؤتمرات", logo: "/images/supervisory/15.webp", count: "4" },
        { name: "الهيئة العامة للترفيه", logo: "/images/supervisory/16.webp", count: "26" },
        { name: "وزارة النقل والخدمات اللوجستية", logo: "/images/supervisory/17.webp", count: "19" },
        { name: "وزارة الصناعة والثروة المعدنية", logo: "/images/supervisory/18.webp", count: "26" },
        { name: "الهيئة السعودية للملكية الفكرية", logo: "/images/supervisory/19.webp", count: "7" },
        { name: "وزارة الطاقة", logo: "/images/supervisory/20.webp", count: "31" },
        { name: "وزارة السياحة", logo: "/images/supervisory/21.webp", count: "53" },
        { name: "وزارة الرياضة", logo: "/images/supervisory/22.webp", count: "113" },
        { name: "برنامج جودة الحياة", logo: "/images/supervisory/23.webp", count: "14" },
        { name: "وزارة البيئة والمياه والزراعة", logo: "/images/supervisory/24.webp", count: "456" },
        { name: "وزارة الاقتصاد والتخطيط", logo: "/images/supervisory/25.webp", count: "11" },
        { name: "وزارة الحج والعمرة", logo: "/images/supervisory/26.webp", count: "137" },
        { name: "وزارة الصحة", logo: "/images/supervisory/27.webp", count: "558" },
        { name: "وزارة العدل", logo: "/images/supervisory/28.webp", count: "33" },
        { name: "هيئة تنمية البحث والتطوير والابتكار", logo: "/images/supervisory/29.webp", count: "13" },
        { name: "الهيئة الوطنية للأمن السيبراني", logo: "/images/supervisory/30.webp", count: "5" },
        { name: "وكالة الفضاء السعودية", logo: "/images/supervisory/31.webp", count: "8" },
      ],
    },
    regionGrowth: {
      title: "توزيع البرامج والأنشطة حسب المنطقة الجغرافية",
      legendTitle: "عدد البرامج والأنشطة", // نص واجهة
      note: "",
      source: "المصدر: ملف طلبات تنفيذ الأنشطة", // نص واجهة
      pickLabel: "اختر المنطقة", // نص واجهة
      previousYear: "2025",
      currentYear: "2026",
      // total = عدد البرامج والأنشطة (يظهر على المنطقة ويحدد لونها)
      items: [
        { iso: "SA-02", name: "مكة المكرمة", previous: null, current: null, total: 7679, stats: [{ label: "عدد البرامج والأنشطة", value: 7679 }, { label: "عدد المنظمات المساهمة", value: 799 }] },
        { iso: "SA-01", name: "الرياض", previous: null, current: null, total: 6538, stats: [{ label: "عدد البرامج والأنشطة", value: 6538 }, { label: "عدد المنظمات المساهمة", value: 720 }] },
        { iso: "SA-04", name: "الشرقية", previous: null, current: null, total: 3534, stats: [{ label: "عدد البرامج والأنشطة", value: 3534 }, { label: "عدد المنظمات المساهمة", value: 318 }] },
        { iso: "SA-05", name: "القصيم", previous: null, current: null, total: 3121, stats: [{ label: "عدد البرامج والأنشطة", value: 3121 }, { label: "عدد المنظمات المساهمة", value: 345 }] },
        { iso: "SA-14", name: "عسير", previous: null, current: null, total: 2750, stats: [{ label: "عدد البرامج والأنشطة", value: 2750 }, { label: "عدد المنظمات المساهمة", value: 318 }] },
        { iso: "SA-03", name: "المدينة المنورة", previous: null, current: null, total: 2036, stats: [{ label: "عدد البرامج والأنشطة", value: 2036 }, { label: "عدد المنظمات المساهمة", value: 219 }] },
        { iso: "SA-09", name: "جازان", previous: null, current: null, total: 1876, stats: [{ label: "عدد البرامج والأنشطة", value: 1876 }, { label: "عدد المنظمات المساهمة", value: 188 }] },
        { iso: "SA-06", name: "حائل", previous: null, current: null, total: 1318, stats: [{ label: "عدد البرامج والأنشطة", value: 1318 }, { label: "عدد المنظمات المساهمة", value: 191 }] },
        { iso: "SA-12", name: "الجوف", previous: null, current: null, total: 835, stats: [{ label: "عدد البرامج والأنشطة", value: 835 }, { label: "عدد المنظمات المساهمة", value: 101 }] },
        { iso: "SA-11", name: "الباحة", previous: null, current: null, total: 818, stats: [{ label: "عدد البرامج والأنشطة", value: 818 }, { label: "عدد المنظمات المساهمة", value: 101 }] },
        { iso: "SA-10", name: "نجران", previous: null, current: null, total: 694, stats: [{ label: "عدد البرامج والأنشطة", value: 694 }, { label: "عدد المنظمات المساهمة", value: 87 }] },
        { iso: "SA-07", name: "تبوك", previous: null, current: null, total: 623, stats: [{ label: "عدد البرامج والأنشطة", value: 623 }, { label: "عدد المنظمات المساهمة", value: 85 }] },
        { iso: "SA-08", name: "الحدود الشمالية", previous: null, current: null, total: 485, stats: [{ label: "عدد البرامج والأنشطة", value: 485 }, { label: "عدد المنظمات المساهمة", value: 72 }] },
      ],
    },
    categories: {
      title: "توزيع البرامج والأنشطة حسب المجال",
      source: "المصدر: ملف طلبات تنفيذ الأنشطة", // نص واجهة
      years: ["2026"],
      highlight: ["الصحة", "التعليم والأبحاث", "الثقافة والترفيه", "البيئة"],
      // total = عدد البرامج والأنشطة. «منظمات غير موجودة في بيانات المنظمات» تظهر باسم «أخرى» في الشريط أسفل البطاقات؛ «تصنيف اساسي اخرى» بلا قيم (-)
      extra: { name: "أنشطة غير مصنفة", counts: {}, total: 7, stats: [{ label: "عدد المنظمات", value: 2 }] },
      items: [
        { name: "الثقافة والترفيه", counts: {}, total: 2188, stats: [{ label: "عدد المنظمات المساهمة", value: 169 }] },
        { name: "التعليم والأبحاث", counts: {}, total: 687, stats: [{ label: "عدد المنظمات المساهمة", value: 148 }] },
        { name: "الصحة", counts: {}, total: 2476, stats: [{ label: "عدد المنظمات المساهمة", value: 346 }] },
        { name: "الخدمات الاجتماعية", counts: {}, total: 16228, stats: [{ label: "عدد المنظمات المساهمة", value: 1423 }] },
        { name: "البيئة", counts: {}, total: 1468, stats: [{ label: "عدد المنظمات المساهمة", value: 196 }] },
        { name: "التنمية والإسكان", counts: {}, total: 6875, stats: [{ label: "عدد المنظمات المساهمة", value: 814 }] },
        { name: "التأييد والمؤازرة", counts: {}, total: 412, stats: [{ label: "عدد المنظمات المساهمة", value: 70 }] },
        { name: "دعم العمل الخيري", counts: {}, total: 855, stats: [{ label: "عدد المنظمات المساهمة", value: 126 }] },
        { name: "الدعوة والإرشاد والتعليم الديني وخدمة ضيوف الرحمن", counts: {}, total: 829, stats: [{ label: "عدد المنظمات المساهمة", value: 168 }] },
        { name: "الروابط المهنية", counts: {}, total: 282, stats: [{ label: "عدد المنظمات المساهمة", value: 82 }] },
      ],
    },
  },
  indicators: {
    heading: "أبرز المؤشرات نحو التمكين الفاعل",
    intro:
      "يعمل قطاع النمو على تمكين القطاع غير الربحي في الجهات الحكومية، وتعزيز فاعلية منظومته، وتطوير منتجات ومبادرات نوعية تدعم نموه وتعظّم إسهامه التنموي، وذلك من خلال عدد من المسارات الرئيسة، أبرزها:",
    bullets: [
      { lead: "تمكين وحدات القطاع غير الربحي في الجهات الحكومية", rest: " من أداء أدوارها، وتطوير أدوات الإشراف الفني." },
      // النص الجديد وصل حتى «الأنشطة:» فقط؛ بقي ما بعده من النسخة السابقة حتى يُستكمل
      { lead: "تمكين المنظمات غير الربحية من تنفيذ الأنشطة", rest: ": دعمها في إطلاق برامجها بكفاءة عبر إجراءات تصريح أوضح وأسرع." },
      {
        lead: "تطوير المنتجات والخدمات ونماذج الأعمال",
        rest: ": عبر ابتكار حلول نوعية تستجيب لاحتياجات القطاع غير الربحي، وتدعم نموه واستدامته، وتعزّز إسهامه في التنمية.",
      },
    ],
    stakeholders: ["شركاء التجربة", "شركاء التمكين"],
    departments: ["تمكين القطاع غير الربحي والخاص", "تمكين الوحدات الإشرافية"],
    items: [
      {
        id: "permit-time",
        label: "معدل الوقت المتطلب لتصريح برامج وأنشطة القطاع",
        value: 5,
        display: "5 أيام",
        unit: "count",
        target: { value: 8, display: "8 أيام" },
        // ورد في التقرير «-37.50%»: الوقت أقل من المستهدف، فالسهم سهم تجاوز المستهدف
        deviationDisplay: { text: "37.50%", dir: "up" },
        period: { kind: "period", label: "2026" },
        source: { slide: 14 },
      },
      {
        id: "services-developed",
        label: "إجمالي عدد الخدمات والمنتجات ونماذج الأعمال التي تم تطويرها",
        value: 9,
        display: "9",
        unit: "count",
        target: { value: 8, display: "8" },
        reportedDeviation: "12.50%",
        period: { kind: "period", label: "2026" },
        source: { slide: 14 },
      },
      {
        id: "technical-standards",
        label: "نسبة تطبيق المنظمات غير الربحية التابعة للمركز للمعايير الفنية",
        value: 72,
        display: "72%",
        unit: "percent",
        target: { value: 70, display: "70%" },
        reportedDeviation: "2.86%",
        period: { kind: "period", label: "2026" },
        source: { slide: 14 },
      },
      {
        // مؤشر مضاف من «ملخص الملاحظات»
        id: "partnerships-activation",
        label: "نسبة الشراكات المستهدفة بالتفعيل لدى قطاع النمو",
        value: 100,
        display: "100%",
        unit: "percent",
        target: { value: 60, display: "60%" },
        reportedDeviation: "66.67%",
        period: { kind: "period", label: "2026" },
        source: { slide: 14, note: "ملخص الملاحظات" },
      },
      {
        // مؤشر مضاف من «ملخص الملاحظات»
        id: "ceo-presentation",
        // طلب المستخدم: «عرض لسعادة الرئيس التنفيذي» عنوان عريض، والباقي بخط عادي أصغر
        label: "عرض لسعادة الرئيس التنفيذي",
        labelNote: "يبين مساهمة قطاع النمو في نشر الوعي وزيادة الثقة بمنجزاته التشغيلية لأصحاب المصلحة داخل وخارج المركز.",
        value: 100,
        display: "100%",
        unit: "percent",
        target: { value: 100, display: "100%" },
        reportedDeviation: "0.00%",
        period: { kind: "period", label: "2026" },
        source: { slide: 14, note: "ملخص الملاحظات" },
      },
    ],
  },
  stories: [
    {
      id: "supervisory-unit",
      kickerLead: "وحدة إشرافية جديدة",
      kicker: "في رئاسة الشؤون الدينية",
      title: "توسيع نطاق الإشراف الفني على الجهات الحكومية",
      whatWasDone: "نجح فريق المركز في دراسة طلبات التأسيس وتقديم ورش تعريفية للجهات الحكومية الراغبة في إنشاء وحدات إشرافية.",
      result: "تأسيس وحدة إشرافية في رئاسة الشؤون الدينية بالمسجد الحرام والمسجد النبوي.",
      contributors: ["محمد ال عامر", "أميرة السكيري"],
      media: "story-supervisory-unit",
      // النص من ملف «قصص النجاح وصورها» شريحة 7
      source: { slide: 7, note: "قصص النجاح وصورها" },
    },
    {
      // منجز جديد من البوربوينت (شريحة 33)
      id: "villages-rajhi",
      kickerLead: "50",
      kickerLeadUnit: "مليون ريال",
      kicker: "من مؤسسة سليمان الراجحي لمشاريع المحافظات المختارة في مبادرة القرى التنموية خلال 2027",
      indexLabel: "50 مليون ريال للمشاريع التنموية خلال 2027",
      title: "تعاون «مبادرة القرى التنموية» مع «تنمية وطن وتعظيم خير» لمؤسسة سليمان الراجحي الخيرية",
      whatWasDone: "",
      result: "",
      list: [
        "13 محافظة ومركزًا في 13 منطقة إدارية",
        "+60 مدينة دُرست وفق معايير تنموية محددة",
        "+150 اجتماعًا وورشة عمل مع الجهات المحلية",
        "13 لجنة محلية تحدد الأولويات وتتابع الأعمال",
      ],
      contributors: ["مشاري المزروع"],
      media: "story-villages-rajhi",
      source: { slide: 33, note: "التقرير السنوي_محدث من الموقع -ترتيب وملاحظات" },
    },
    {
      id: "technical-assessment",
      kickerLead: "معيار فني موحد",
      kicker: "بالشراكة مع الوحدات الإشرافية",
      title: "إطلاق خدمة التقييم الفني للمنظمات غير الربحية",
      whatWasDone: "نجح فريق المركز في بناء معيار موحد للأداء الفني بالتعاون مع الوحدات الإشرافية، وإطلاقه للخدمة عبر منصة المركز.",
      result: "تقييم المنظمات غير الربحية وفق معيار موحد، بما يتيح المقارنة بينها ومتابعة تطوّر أدائها.",
      contributors: ["عبدالرحمن بن سعيد", "أثير الحوشان", "هدى الخطاف"],
      media: "story-technical-assessment",
      // النص من ملف «قصص النجاح وصورها» شريحة 6
      source: { slide: 6, note: "قصص النجاح وصورها" },
    },
    {
      id: "village-funding",
      kickerLead: "6",
      kickerLeadUnit: "ملايين ريال",
      kicker: "منحة موجهة لمشاريع مبادرة القرى التنموية غير الربحية",
      indexLabel: "6 ملايين ريال منحة موجهة لمشاريع مبادرة القرى التنموية غير الربحية",
      title: "استقطاب تمويل خارجي لتنفيذ مشاريع مبادرة القرى التنموية",
      whatWasDone: "نجح فريق المركز في الحصول على تمويل خارجي لمبادرة القرى التنموية، بعد عمل امتد على عدة مراحل شمل إعداد الدراسات التنموية وتقديمها، والتباحث مع صندوق دعم الجمعيات حتى إقرار التمويل،",
      // كما في التقرير (شريحة 33) مع تصحيح «بيما» إلى «بما»
      result: "بما ساهم في دعم خمسة مشاريع تنموية في القرى المستهدفة، ووسّعت قدرة المبادرة على التنفيذ.",
      contributors: ["بدر الوقيت"],
      media: "story-village-funding",
      // النص من ملف «قصص النجاح وصورها» شريحة 7
      source: { slide: 7, note: "قصص النجاح وصورها" },
    },
    {
      // النسخة الجديدة من البوربوينت (شريحة 37) بدل الشريحة المخفية 36
      id: "enablers-page",
      kickerLead: "168",
      kickerLeadUnit: "خدمة جديدة",
      kicker: "أضيفت في بوابة ممكني القطاع",
      indexLabel: "168 خدمة جديدة أضيفت في بوابة ممكني القطاع",
      title: "إثراء صفحة خدمات ممكني القطاع",
      whatWasDone: "",
      result: "مؤشرات جديدة تقيس أداء المنتج.",
      list: [
        "34,640 مشاهدة لصفحات الخدمة",
        "13,450 مستخدمًا",
        "40% نسبة المستخدمين العائدين",
        "1,773 نقرة إلى مواقع مقدمي الخدمات",
        "14 فئة نمت: تنوع أوسع في الخدمات",
        "+3 أضعاف: عروض أقوى للجمعيات",
        "4 فلاتر: بحث أسهل",
        "3 قنوات: وصول أوسع للمنظمات",
      ],
      contributors: ["مشاري المزروع", "عابد الطلحي"],
      media: "story-enablers-page",
      source: { slide: 37, note: "التقرير السنوي_محدث من الموقع -ترتيب وملاحظات" },
    },
    {
      id: "faster-permits",
      kickerLead: "تسريع انطلاقة",
      kicker: "البرامج والأنشطة لمنظمات القطاع", // كما في التقرير (شريحة 35)
      title: "تطوير خدمة تصريح البرامج",
      whatWasDone: "تطوير الخدمة بالتنسيق مع قطاع التحول الرقمي، وتصميم لوحة معلومات لمتابعة الطلبات أسبوعيًا.",
      result: "خفض متوسط التصريح إلى 5 أيام عمل مقابل مستهدف 8 أيام، لأكثر من 33,976 برنامجًا ونشاطًا.",
      contributors: ["محمد ال عامر", "أميرة السكيري", "عبدالرحمن اليحيى"],
      media: "story-faster-permits",
      // النص من ملف «قصص النجاح وصورها» شريحة 8
      source: { slide: 8, note: "قصص النجاح وصورها" },
    },
    {
      id: "innovation-challenge",
      kickerLead: "من تشخيص تحدي الابتكار",
      kicker: "إلى معالجته",
      title: "معالجة تحدي ضعف الابتكار في الخدمات والمنتجات المقدّمة من القطاع غير الربحي",
      whatWasDone: "",
      result: "أعدّ قطاع النمو دراسة متكاملة لتشخيص التحدي وتحليل أسبابه الجذرية، ورصد تطوّره، واستعراض أبرز الممارسات المحلية والدولية، وصولًا إلى تحديد المعالجات المناسبة وتنفيذها. وتُوّجت هذه الجهود باعتماد اللجنة التوجيهية للقطاع غير الربحي المنجزات والمعالجات المتحققة.",
      emphasis: "باعتماد اللجنة التوجيهية للقطاع غير الربحي المنجزات والمعالجات المتحققة",
      contributors: ["بدر الوقيت"],
      media: "story-innovation-challenge",
      // النص من ملف «قصص النجاح وصورها» شريحة 6
      source: { slide: 6, note: "قصص النجاح وصورها" },
    },
    {
      id: "operating-model",
      kickerLead: "التمكين في نموذج واحد",
      kicker: "للقطاع الخاص والقطاع غير الربحي", // كما في التقرير (شريحة 37)
      title: "مرجع موحد ينظم عمل الإدارة ويوجه أولوياتها",
      whatWasDone: "تحديد أهداف الإدارة وخدماتها وفئاتها المستهدفة ومؤشراتها وخطتها حتى 2028م، وربطها باستراتيجية المركز والاستراتيجية الوطنية للقطاع غير الربحي،",
      result: "لتكون مرجعًا معتمدًا ينظم عمل الإدارة ويوجه أولوياتها بما يتسق مع الاستراتيجيتين.",
      contributors: ["عبدالله السعيد", "حمد الخريف"],
      media: "story-operating-model",
      // النص من ملف «قصص النجاح وصورها» شريحة 7
      source: { slide: 7, note: "قصص النجاح وصورها" },
    },
    {
      id: "adaa-targets",
      kickerLead: "3",
      kickerLeadUnit: "مؤشرات",
      kicker: "تجاوزت مستهدفات مركز أداء 2026",
      indexLabel: "3 مؤشرات تجاوزت مستهدفات مركز أداء 2026",
      title: "تجاوز مستهدفات الإشراف الفني في مركز أداء",
      whatWasDone: "نفّذ قسم الإشراف الفني مستهدفات مركز أداء المسندة إليه لعام 2026م، بمتابعة المنظمات وبرامجها وأنشطتها.",
      result: "إنجاز 197% في المنظمات المشمولة بالإشراف، و101% في المنظمات التابعة، و140% في البرامج والأنشطة.",
      contributors: ["فهد الجريسي", "روان الجريس", "الهنوف القحطاني"],
      media: "story-adaa-targets",
      // النص من ملف «قصص النجاح وصورها» شريحة 8
      source: { slide: 8, note: "قصص النجاح وصورها" },
    },
  ],
  achievements: [],
};

/* ───────────── الركيزة 3: تجربة متميزة (شرائح 19–21) — «المشهد العام» يُضاف لاحقًا ───────────── */
export const satisfactionPillar: Pillar = {
  id: "satisfaction",
  number: "03",
  name: "تجربة متميزة",
  question: "أبرز المؤشرات نحو التجربة المتميزة",
  definition:
    "الارتقاء بتجربة المتعاملين من خلال تطوير الخدمات، والاستجابة لاحتياجاتهم وتطلعاتهم، بما يعزّز رضاهم وثقتهم بالمركز.",
  available: true,
  media: "pillar-card-satisfaction",
  opener: { media: "pillar-card-satisfaction", headline: { indicatorId: "tickets-sla" } },
  snapshot: {
    kicker: "المشهد العام", // يظهر في الفهرس الجانبي فقط
    intro:
      "عمل قطاع النمو على الارتقاء بتجربة المتعاملين من خلال فهم احتياجاتهم وتطلعاتهم، وتحويل ملاحظاتهم إلى فرص لتطوير المنتجات والخدمات، وتيسير رحلتهم، بما يعزّز رضاهم وثقتهم بالمركز.",
    // رضا المستفيدين من خدمات المنظمات غير الربحية
    headline: {
      value: 90,
      display: "90%",
      label: "", // حُذف النص بجانب النسبة بطلب المستخدم (العنوان يوضحه)
      period: { kind: "period", label: "2026" },
    },
    // رضا المتعاملين عن خدمات المركز (بيانات المستخدم: 2026 حتى نوفمبر)
    services: {
      title: "رضا المتعاملين عن خدمات المركز", // عنوان معاد صياغته بطلب المستخدم
      total: { value: 81.6, display: "81.60%", label: "إجمالي نسبة الرضا" },
      items: [
        { name: "تأسيس منظمة غير ربحية", value: 86.84, display: "86.84%" },
        { name: "التطوع - الانضمام للفرص التطوعية", value: 86.21, display: "86.21%" },
        { name: "تأسيس الفروع والمكاتب", value: 85.71, display: "85.71%" },
        { name: "الإفصاح وتقييم الامتثال", value: 80.63, display: "80.63%" },
        { name: "المجالس والقيادات التنفيذية", value: 80.36, display: "80.36%" },
        { name: "خدمات إدارة وثائق الكيان", value: 79.42, display: "79.42%" },
        { name: "التبرعات", value: 76.47, display: "76.47%" },
        { name: "التفاويض والصلاحيات", value: 75, display: "75.00%" },
        { name: "التطوع - إنشاء الفرص التطوعية", value: 73.73, display: "73.73%" },
      ],
    },
    // من جدول «نسبة الرضا» حسب المنطقة (اللون حسب النسبة)
    regionGrowth: {
      title: "رضا المستفيدين عن خدمات المنظمات غير الربحية حسب المنطقة", // بطلب المستخدم
      legendTitle: "نسبة الرضا",
      note: "",
      source: "",
      pickLabel: "اختر المنطقة", // نص واجهة
      previousYear: "2025",
      currentYear: "2026",
      items: [
        { iso: "SA-04", name: "الشرقية", growth: { value: 96, display: "96%" }, previous: null, current: null, stats: [{ label: "نسبة الرضا", value: 96, display: "96%" }] },
        { iso: "SA-14", name: "عسير", growth: { value: 94, display: "94%" }, previous: null, current: null, stats: [{ label: "نسبة الرضا", value: 94, display: "94%" }] },
        { iso: "SA-02", name: "مكة المكرمة", growth: { value: 93, display: "93%" }, previous: null, current: null, stats: [{ label: "نسبة الرضا", value: 93, display: "93%" }] },
        { iso: "SA-01", name: "الرياض", growth: { value: 92, display: "92%" }, previous: null, current: null, stats: [{ label: "نسبة الرضا", value: 92, display: "92%" }] },
        { iso: "SA-08", name: "الحدود الشمالية", growth: { value: 91, display: "91%" }, previous: null, current: null, stats: [{ label: "نسبة الرضا", value: 91, display: "91%" }] },
        { iso: "SA-12", name: "الجوف", growth: { value: 90, display: "90%" }, previous: null, current: null, stats: [{ label: "نسبة الرضا", value: 90, display: "90%" }] },
        { iso: "SA-09", name: "جازان", growth: { value: 90, display: "90%" }, previous: null, current: null, stats: [{ label: "نسبة الرضا", value: 90, display: "90%" }] },
        { iso: "SA-05", name: "القصيم", growth: { value: 88, display: "88%" }, previous: null, current: null, stats: [{ label: "نسبة الرضا", value: 88, display: "88%" }] },
        { iso: "SA-06", name: "حائل", growth: { value: 88, display: "88%" }, previous: null, current: null, stats: [{ label: "نسبة الرضا", value: 88, display: "88%" }] },
        { iso: "SA-07", name: "تبوك", growth: { value: 86, display: "86%" }, previous: null, current: null, stats: [{ label: "نسبة الرضا", value: 86, display: "86%" }] },
        { iso: "SA-10", name: "نجران", growth: { value: 84, display: "84%" }, previous: null, current: null, stats: [{ label: "نسبة الرضا", value: 84, display: "84%" }] },
        { iso: "SA-03", name: "المدينة المنورة", growth: { value: 83, display: "83%" }, previous: null, current: null, stats: [{ label: "نسبة الرضا", value: 83, display: "83%" }] },
        { iso: "SA-11", name: "الباحة", growth: { value: 80, display: "80%" }, previous: null, current: null, stats: [{ label: "نسبة الرضا", value: 80, display: "80%" }] },
      ],
    },
    // من جدول «نسبة الرضا» حسب التصنيف
    categories: {
      title: "رضا المستفيدين عن خدمات المنظمات غير الربحية حسب تصنيف المنظمة", // بطلب المستخدم
      source: "",
      years: ["2026"],
      highlight: ["الصحة", "التعليم والأبحاث", "الثقافة والترفيه", "البيئة"],
      items: [
        { name: "البيئة", counts: {}, total: 90, display: "90%" },
        { name: "التأييد والمؤازرة", counts: {}, total: 93, display: "93%" },
        { name: "التعليم والأبحاث", counts: {}, total: 97, display: "97%" },
        { name: "التنمية والإسكان", counts: {}, total: 86, display: "86%" },
        { name: "الثقافة والترفيه", counts: {}, total: 98, display: "98%" },
        { name: "الخدمات الاجتماعية", counts: {}, total: 86, display: "86%" },
        { name: "الروابط المهنية", counts: {}, total: 97, display: "97%" },
        { name: "الصحة", counts: {}, total: 96, display: "96%" },
        { name: "الدعوة والإرشاد والتعليم الديني وخدمة ضيوف الرحمن", counts: {}, total: 92, display: "92%" },
        { name: "دعم العمل الخيري", counts: {}, total: 97, display: "97%" },
      ],
    },
  },
  indicators: {
    heading: "أبرز المؤشرات نحو التجربة المتميزة",
    intro: "يعمل قطاع النمو من خلال ركيزة التجربة المتميزة على تحسين تجربة المتعاملين والمستفيدين عبر:",
    bullets: [
      { lead: "قياس رضا المتعاملين والوحدات الإشرافية", rest: " عن الخدمات المقدّمة لهم." },
      { lead: "تطوير الخدمات وقنواتها", rest: " بناءً على نتائج قياس الرضا وملاحظات المتعاملين." },
      { lead: "متابعة معالجة الشكاوى والاستفسارات", rest: " وإغلاق تذاكرها ضمن المدد المعتمدة." },
    ],
    stakeholders: ["شركاء التمكين", "شركاء النمو", "شركاء التجربة"],
    departments: ["تجربة المتعاملين", "تمكين الوحدات الإشرافية"],
    items: [
      {
        id: "beneficiary-satisfaction",
        // تعليق المراجعة: التسمية والمحقق 90.14%
        label: "نسبة رضا المستفيدين من خدمات المنظمات غير الربحية",
        value: 90.14,
        display: "90.14%",
        unit: "percent",
        target: { value: 85, display: "85%" },
        reportedDeviation: "6.05%",
        period: { kind: "period", label: "2026" },
        source: { slide: 19 },
      },
      {
        id: "supervisory-satisfaction",
        label: "رضا الوحدات الإشرافية عن المركز",
        // بطلب المستخدم: المستهدف 85% والمحقق 85% — نسبة الزيادة (85−85)/85 = 0
        value: 85,
        display: "85%",
        unit: "percent",
        target: { value: 85, display: "85%" },
        reportedDeviation: "0.00%",
        period: { kind: "period", label: "2026" },
        source: { slide: 19 },
      },
      {
        id: "tickets-sla",
        label: "نسبة تذاكر الشكاوى والاستفسارات المغلقة ضمن اتفاقية مستوى الخدمة",
        value: 91,
        display: "91%",
        unit: "percent",
        target: { value: 85, display: "85%" },
        reportedDeviation: "7.06%",
        period: { kind: "period", label: "2026" },
        source: { slide: 19 },
      },
      {
        id: "customer-satisfaction",
        label: "رضا المتعاملين عن خدمات المركز",
        // تعليق المراجعة: المحقق 81.6%
        value: 81.6,
        display: "81.6%",
        unit: "percent",
        target: { value: 80, display: "80%" },
        reportedDeviation: "2.00%",
        period: { kind: "period", label: "2026" },
        source: { slide: 19 },
      },
      {
        id: "registration-compliance",
        label: "معدل الامتثال في تسجيل المنظمة غير الربحية وفقا للمدة الزمنية المحددة",
        value: 99.2,
        display: "99.2%",
        unit: "percent",
        target: { value: 90, display: "90%" },
        reportedDeviation: "10.22%",
        period: { kind: "period", label: "2026" },
        source: { slide: 14 },
      },
    ],
  },
  stories: [
    {
      id: "beneficiary-rank",
      kickerLead: "المركز الرابع حكوميًا",
      kicker: "في رضا المستفيد",
      title: "تحقيق المركز الرابع في منظور رضا المستفيد",
      whatWasDone: "نجح فريق المركز في معالجة فجوات التجربة الرقمية للمستفيدين ضمن تقييم هيئة الحكومة الرقمية لعام 2026،",
      result: "وحصول المركز على المرتبة الرابعة بين الجهات الحكومية بنسبة 94.44% في منظور رضا المستفيد.",
      contributors: ["نوف الحبابي", "سلطان المقرن", "هديل الضلعان"],
      media: "story-beneficiary-rank",
      // النص من ملف «قصص النجاح وصورها» شريحة 12
      source: { slide: 12, note: "قصص النجاح وصورها" },
    },
    {
      id: "key-clients-method",
      kickerLead: "5",
      kickerLeadUnit: "معايير",
      kicker: "لتصنيف كبار العملاء بحسب أهميتهم",
      indexLabel: "5 معايير لتصنيف كبار العملاء بحسب أهميتهم",
      title: "منهجية موحدة لتصنيف كبار العملاء",
      whatWasDone: "إعداد منهجية تقيس كل جهة بخمسة معايير تجمع قيمتها الاستراتيجية وقدرتها المؤسسية وأثرها، وتحوّل النتيجة إلى درجة موحدة.",
      result: "تصنيف كبار العملاء بمستويات تحدد مستوى إدارة العلاقة والخدمات المقدمة لكل جهة.",
      contributors: ["عبدالله السعيد"],
      media: "story-key-clients-method",
      // النص من ملف «قصص النجاح وصورها» شريحة 8
      source: { slide: 8, note: "قصص النجاح وصورها" },
    },
    {
      id: "first-contact",
      kickerLead: "93.7%",
      kicker: "من الطلبات تُحل من أول تواصل",
      indexLabel: "93.7% من الطلبات تُحل من أول تواصل",
      title: "رفع نسبة الحل من أول تواصل",
      whatWasDone: "نجح فريق المركز في رفع قدرة الخط الأول على إنهاء الطلبات عند أول تواصل دون تحويلها.",
      result: "حصول المتعاملين على حلول أسرع، بارتفاع نسبة الحل من أول تواصل من 80.5% إلى 93.7%.",
      contributors: ["نوف العتيبي", "هديل الضلعان"],
      media: "story-first-contact",
      // النص من ملف «قصص النجاح وصورها» شريحة 13
      source: { slide: 13, note: "قصص النجاح وصورها" },
    },
    {
      // بطلب المستخدم: نُقل من المؤشرات إلى قصة نجاح بعد القصة 3 — مكان جاهز للنص والصورة والمساهمين
      id: "supervisory-enablement-satisfaction-story",
      kickerLead: "95%",
      kicker: "رضا الوحدات الإشرافية عن الإدارة العامة لتمكين الوحدات الإشرافية",
      indexLabel: "95% رضا الوحدات الإشرافية عن الإدارة العامة لتمكين الوحدات الإشرافية",
      title: "رضا الوحدات الإشرافية عن الإدارة العامة لتمكين الوحدات الإشرافية",
      whatWasDone: "",
      // النص من المستخدم
      result: "حققت الإدارة العامة لتمكين الوحدات الإشرافية نسبة رضا بلغت 95%، متجاوزةً المستهدف بـ15 نقطة مئوية، نتيجة جهودها في تنويع قنوات التواصل وتيسير الوصول إلى الوحدات الإشرافية في مختلف الجهات الحكومية.",
      emphasis: "نسبة رضا بلغت 95%، متجاوزةً المستهدف بـ15 نقطة مئوية",
      contributors: ["محمد ال عامر", "عبدالرحمن اليحيى", "أميرة السكيري"],
      media: "story-supervisory-enablement-satisfaction",
      figure: "95%",
      source: { slide: 19, note: "كان مؤشرًا في شريحة المؤشرات" },
    },
    {
      // ترتيب البوربوينت (شريحة 54): منجزا الإمارة والديوان الملكي في منجز واحد، ضمن تجربة متميزة
      id: "riyadh-emirate-files",
      kickerLead: "4,000+", // كما في الصورة: علامة + بعد الرقم
      kickerLeadUnit: "معاملة",
      kicker: "من الإحالة إلى الإنجاز", // كما في صورة المستخدم
      indexLabel: "+4,000 معاملة من إمارة الرياض والديوان الملكي",
      title: "من الإحالة إلى الإنجاز",
      // كما في صورة المستخدم: الجزء الملوّن يبدأ من «وحدّد»
      whatWasDone: "صنّف الفريق ملفات الإمارة ووجّهها إلى الجهات المعنية، واستقبل المراجعين في المركز. ودرس طلبات الديوان الملكي وشكاوى الأفراد،",
      result: "وحدّد الجهات الإشرافية المختصة وأعدّ المخاطبات اللازمة، لتيسير إجراءات المراجعين وتسريع الاستجابة لطلباتهم.",
      contributors: ["محمد بن محمود", "ساره آل فراج", "إيمان العياضي"],
      media: "story-riyadh-emirate-files",
      source: { slide: 54, note: "التقرير السنوي_محدث من الموقع -ترتيب وملاحظات" },
    },
    {
      id: "ai-complaints",
      kickerLead: "25+",
      kickerLeadUnit: "ألف",
      kicker: "شكوى واستفسار",
      indexLabel: "+ 25 ألف شكوى واستفسار",
      title: "تحليل الشكاوى والاستفسارات بالذكاء الاصطناعي",
      whatWasDone: "نجح فريق المركز في توظيف الذكاء الاصطناعي لتحليل أكثر من 25 ألف طلب بين شكوى واستفسار.",
      result: "تحديد 10 مشكلات متكررة لدى المستفيدين، وإعداد خطط تحسين لمعالجة أسبابها.",
      contributors: ["نوف العتيبي", "هديل الضلعان"],
      media: "story-ai-complaints",
      // النص من ملف «قصص النجاح وصورها» شريحة 12
      source: { slide: 12, note: "قصص النجاح وصورها" },
    },
    {
      id: "remote-service",
      kickerLead: "64.5%",
      kicker: "زيارات حضورية أقل",
      indexLabel: "64.5% زيارات حضورية أقل",
      title: "تقليل الزيارات الحضورية عن طريق خدمة المتعاملين عن بُعد",
      whatWasDone: "نجح فريق المركز في التواصل الاستباقي مع أصحاب الطلبات المتأخرة، وتوفير الاجتماعات الافتراضية لخدمتهم عن بُعد.",
      result: "انخفاض الزيارات الحضورية بنسبة 64.5%، وإنجاز المتعاملين معاملاتهم دون الحاجة إلى مراجعة المركز.",
      contributors: ["نوف العتيبي", "هديل الضلعان"],
      media: "story-remote-service",
      // النص من ملف «قصص النجاح وصورها» شريحة 13
      source: { slide: 13, note: "قصص النجاح وصورها" },
    },
    {
      id: "rejected-requests",
      // تعليق المراجعة: اعتماد هذا المضمون وعكسه على الرقم الرئيسي
      kickerLead: "78.57%",
      kicker: "معدل قبول الطلبات الإلكترونية",
      indexLabel: "78.57% معدل قبول الطلبات الإلكترونية",
      title: "تحسين أداء الخدمات الإلكترونية",
      whatWasDone: "المساهمة في تحسين أداء الخدمات الإلكترونية من خلال تحليل مؤشرات الأداء والتذاكر الواردة، ومتابعة الطلبات، وتحليل أسباب التحديات، ورصد الملاحظات واقتراح الحلول التحسينية بالتنسيق مع ملاك الخدمات وإدارة التحول الرقمي.",
      result: "خفض متوسط العمر الإجمالي للطلبات بنسبة 53.9%، ورفع معدل قبول الطلبات إلى 78.57%، متجاوزةً المستهدفات المعتمدة لعام 2026.",
      emphasis: "رفع معدل قبول الطلبات إلى 78.57%",
      contributors: ["نوف الحبابي", "أمجاد العتيبي"],
      media: "story-rejected-requests",
      // النص من ملف «قصص النجاح وصورها» شريحة 13
      source: { slide: 13, note: "قصص النجاح وصورها" },
    },
  ],
  achievements: [],
};

/* ───────────── لحظات نتشاركها (البوربوينت المحدّث: الشرائح 54–61) ───────────── */
export const events = {
  title: "لحظات نتشاركها",
  items: [
    {
      id: "kashta",
      name: "كشتة قطاع النمو",
      text: "إقامة ملتقى شتوي لموظفي قطاع النمو، تخلله عدد من الأنشطة التفاعلية والترفيهية، بهدف تعزيز العلاقات المهنية والاجتماعية، وتنمية روح الفريق في بيئة غير رسمية.",
      photos: ["/images/final/events/kashta-f.webp"], // الصورة الظاهرة في الشريحة
    },
    {
      id: "workshop",
      name: "ورشة أولويات قطاع النمو",
      text: "إقامة ورشة عمل بمقر جمعية تنامي، لمناقشة الأفكار والمقترحات التطويرية، وتبادل وجهات النظر، وتعزيز مشاركة الموظفين في تطوير أعمال القطاع",
      photos: ["/images/final/events/workshop-g.webp", "/images/final/events/workshop-b.webp"],
    },
    {
      id: "bowling",
      name: "فعالية البولينج",
      text: "تنظيم فعالية رياضية وترفيهية بمركز كويز، لتعزيز روح المنافسة الإيجابية، وتشجيع التفاعل بين الموظفين، وترسيخ ثقافة العمل الجماعي.",
      photos: ["/images/final/events/bowling-b.webp"], // الصورة الظاهرة في الشريحة
    },
    {
      id: "lunch",
      name: "الغداء الشتوي",
      text: "تنظيم لقاء اجتماعي لموظفي قطاع النمو ضمن المبادرات الداخلية للقطاع، بهدف تعزيز التفاعل بين الزملاء، وكسر روتين العمل اليومي، وإضفاء أجواء اجتماعية إيجابية على بيئة العمل",
      photos: ["/images/final/events/lunch-a.webp", "/images/final/events/lunch-b.webp"],
      focus: "50% 72%",
      // صورتان طوليتان: تظهران جنبًا إلى جنب كما في الشريحة
      split: true,
    },
    {
      id: "breakfast",
      name: "الفطور الأسبوعي",
      text: "تنظيم لقاء اجتماعي أسبوعي يجمع موظفي قطاع النمو على مائدة الإفطار، بهدف تعزيز التواصل بين الزملاء، وتقوية العلاقات بين الإدارات، وإيجاد مساحة للتفاعل الاجتماعي بعيدًا عن إطار العمل الرسمي",
      photos: ["/images/final/events/breakfast-a.webp"], // الصورة الظاهرة في الشريحة
    },
  ],
};

/* ───────────── ملخص المؤشرات: مؤشرات إضافية من «ملخص الملاحظات» (البند 3) ───────────── */
export const summaryExtra = {
  title: "مؤشرات مؤسسية", // نص واجهة
  items: [
    { id: "annual-report-approval", label: "اعتماد التقرير السنوي للمركز من مجلس الإدارة", value: 100, display: "100%", unit: "percent", target: { value: 100, display: "100%" }, reportedDeviation: "0.00%", period: { kind: "period", label: "2026" }, source: { slide: 0, note: "ملخص الملاحظات" } },
    { id: "talent-retention", label: "مؤشر الاحتفاظ بالكفاءات", value: 97, display: "97%", unit: "percent", target: { value: 85, display: "85%" }, reportedDeviation: "14.12%", period: { kind: "period", label: "2026" }, source: { slide: 0, note: "ملخص الملاحظات" } },
    // «الأقل أفضل»: المنفق 4% من حد لا يتجاوز 100%، فالسهم سهم تجاوز المستهدف
    { id: "overtime-rationalization", label: "نسبة ترشيد نفقات خارج الدوام", labelNote: "الأقل أفضل · المنفق من الميزانية المرصودة، والمستهدف ألا يتجاوز 100%", value: 4, display: "4%", unit: "percent", target: { value: 100, display: "≤ 100%" }, deviationDisplay: { text: "96.00%", dir: "up" }, period: { kind: "period", label: "2026" }, source: { slide: 0, note: "ملخص الملاحظات" } },
    { id: "risk-reviews", label: "نسبة عمليات المراقبة والمراجعة المنفذة على سجلات المخاطر", value: 100, display: "100%", unit: "percent", target: { value: 100, display: "100%" }, reportedDeviation: "0.00%", period: { kind: "period", label: "2026" }, source: { slide: 0, note: "ملخص الملاحظات" } },
    { id: "audit-closure", label: "نسبة ملاحظات المراجعة الداخلية التي تم إغلاقها", value: 100, display: "100%", unit: "percent", target: { value: 100, display: "100%" }, reportedDeviation: "0.00%", period: { kind: "period", label: "2026" }, source: { slide: 0, note: "ملخص الملاحظات" } },
  ] as Indicator[],
};

export const pillars: PillarSummary[] = [growthPillar, enablementPillar, satisfactionPillar];

