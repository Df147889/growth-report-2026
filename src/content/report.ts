/**
 * محتوى التقرير السنوي لقطاع النمو 2026.
 * المصدر: «هيكل التقرير السنوي لقطاع النمو2.pptx». رقم الشريحة مذكور في كل عنصر (source.slide).
 * النصوص منقولة كما وردت في التقرير. أي نص كُتب للواجهة فقط موسوم بتعليق «نص واجهة».
 */
import type { Department, Pillar, PillarSummary, RegionDataset, YearComparison } from "./types";

export const meta = {
  org: "المركز الوطني لتنمية القطاع غير الربحي",
  sector: "قطاع النمو",
  reportTitle: "التقرير السنوي لقطاع النمو 2026",
  year: "2026",
  footer: "التقرير السنوي 2026  ·  قطاع النمو",
};

/* ───────────── الغلاف (شريحة 1) ───────────── */
export const cover = {
  eyebrow: "قطاع النمو",
  title: "التقرير السنوي لقطاع النمو",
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
    "يُعنى قطاع النمو بتنمية المنظمات غير الربحية وتمكينها، وتوجيه نموها نحو الأولويات التنموية، وتطوير المنتجات ونماذج الأعمال، وتحسين تجربة المستفيد، بما يعزز استدامة المنظمات ويعظّم أثرها الاقتصادي والتنموي.",
  departmentsHeading: "إدارات القطاع",
  audienceHeading: "من يخدمهم القطاع",
  audiences: [
    { id: "gov", name: "الجهات الحكومية", detail: "الوكالات والإدارات المعنية بالقطاع غير الربحي في الجهات الحكومية.", icon: "bank" },
    {
      id: "interested",
      name: "المهتمون بالتأسيس والمساهمة",
      detail:
        "الأفراد والجهات الاعتبارية من القطاعين الحكومي والخاص التي يسعى المركز إلى استقطابها وتحفيزها للتأسيس والمساهمة في تنمية القطاع غير الربحي.",
      icon: "team",
    },
    { id: "clients", name: "المتعاملون مع المركز", detail: "مختلف فئات الأفراد والجهات المستفيدة من خدمات المركز ومنتجاته.", icon: "handshake" },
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
  kicker: "ركائز قطاع النمو",
  heading: "كيف ينمي قطاع النمو القطاع غير الربحي؟",
  intro:
    "يوجّه قطاع النمو تأسيس المنظمات غير الربحية نحو المناطق والتخصصات ذات الأولوية، ويطوّر قدرات الجهات المشرفة عليها، ويعمل على تحسين تجربة المتعاملين والمستفيدين. وتنتظم هذه الجهود من خلال ثلاث ركائز رئيسية.",
  source: { slide: 5 },
};

/* ───────────── توزيع الكيانات حسب المناطق (شريحة 4، وأصلها في الشريحة 8) ─────────────
 * previous: أعداد 2025 حسب المنطقة غير واردة في التقرير. أدخلها هنا عند اعتمادها
 * فتظهر أسهم التغير وقيم 2025 في التلميح تلقائيًا. */
/** غير معروضة حاليًا: أعداد الكيانات حسب المنطقة من تقرير الترخيص (محفوظة للرجوع إليها). */
export const regionsDataset: RegionDataset = {
  id: "licensed-entities-by-region",
  title: "توزيع الكيانات المرخصة وفقًا لنطاقها الجغرافي",
  entityType: "كيانات غير ربحية مرخّصة",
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
      text: "8,356 كيانًا غير ربحي مرخّصًا، موزّعة على مناطق المملكة الثلاث عشرة.",
      highlight: [],
    },
    {
      id: "top",
      text: "منطقة الرياض (2,225) ومنطقة مكة المكرمة (1,649) تضمّان معًا 3,874 كيانًا.",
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
/** غير معروضة حاليًا في «النمو والتوسع» (محفوظة للرجوع إليها). */
export const growthComparisons: YearComparison[] = [
  {
    id: "specialized-npos",
    label: "عدد المنظمات غير الربحية النوعية المؤسسة",
    current: { year: "2026", value: 156, display: "156" },
    previous: { year: "2025", value: 141, display: "141" },
    unit: "count",
    period: { kind: "period", label: "خلال العام" },
    source: { slide: 4 },
  },
  {
    id: "family-funds",
    label: "عدد الصناديق العائلية المؤسسة",
    current: { year: "2026", value: 327, display: "327" },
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
      current: { year: "2026", value: 8, display: "8" },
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

/* ───────────── الركيزة 1: النمو والتوسع (شرائح 6–11) ───────────── */
export const growthPillar: Pillar = {
  id: "growth",
  number: "01",
  name: "النمو والتوسع",
  question: "كيف وسّع قطاع النمو قاعدة المنظمات غير الربحية؟",
  definition:
    "نوسّع حضور المنظمات غير الربحية بتوجيه تأسيسها نحو المناطق والتخصصات ذات الأولوية، لتصل الخدمات إلى المجتمعات التي تحتاج إليها.",
  available: true,
  media: "pillar-card-growth",
  opener: {
    media: "pillar-growth",
    headline: { indicatorId: "npo-growth" },
  },
  snapshot: {
    kicker: "المشهد العام", // يظهر في الفهرس الجانبي فقط
    intro:
      "وجّه قطاع النمو تأسيس المنظمات غير الربحية نحو المناطق والتخصصات ذات الأولوية، ووسّع خيارات التأسيس وطوّر مسارات تسجيل الكيانات ذات الطبيعة الخاصة.",
    // الرقم الرئيسي من تقرير الترخيص، مستقل عن مجاميع الرسوم أدناه
    headline: {
      value: 8410,
      display: "8,410",
      label: "كيانًا غير ربحي مرخّصًا حتى العام 2026",
      period: { kind: "cumulative", label: "رقم تراكمي" },
      source: "المصدر: تقرير الترخيص", // نص واجهة
    },
    // الرسوم التالية من ملف بيانات الكيانات
    entityTypes: {
      title: "التوزيع حسب نوع الكيان", // نص واجهة
      source: "المصدر: ملف بيانات الكيانات", // نص واجهة
      previousYear: "2025",
      currentYear: "2026",
      totalLabel: "المجموع", // نص واجهة
      addedLabel: "إضافات 2026",
      // من جدول نوع الكيان: previous = نهاية 2025، current = نهاية 2026 (الإجمالي)، added = الزيادة (عدد 2026)، growth = نسبة الزيادة كما في الجدول
      items: [
        { name: "جمعية أهلية", previous: 5562, added: 854, current: 6416, yearly: { "2025": 1022, "2026": 854 }, growth: "15.4" },
        { name: "صندوق عائلي", previous: 945, added: 332, current: 1277, yearly: { "2025": 337, "2026": 332 }, growth: "35.1" },
        { name: "مؤسسة أهلية", previous: 578, added: 118, current: 696, yearly: { "2025": 141, "2026": 118 }, growth: "20.4" },
        { name: "صندوق أهلي", previous: 2, added: 19, current: 21, yearly: { "2025": 2, "2026": 19 }, growth: "950" },
      ],
    },
    regionGrowth: {
      title: "نمو رصيد الكيانات حسب المنطقة",
      legendTitle: "نسبة النمو", // نص واجهة
      note: "نسبة النمو: عدد 2026 مقارنةً بالرصيد قبله (الإجمالي ناقص عدد 2026).",
      source: "المصدر: ملف بيانات الكيانات", // نص واجهة
      pickLabel: "اختر المنطقة", // نص واجهة
      previousYear: "2025",
      currentYear: "2026",
      // من جدول النطاق الجغرافي (المنطقة): current = الزيادة (عدد 2026)، total = نهاية 2026 (الإجمالي، يظهر على الخريطة)، growth = نسبة الزيادة كما في الجدول
      items: [
        { iso: "SA-12", name: "الجوف", growth: { value: 25.9, display: "+25.9%" }, previous: 25, current: 48, total: 233 },
        { iso: "SA-14", name: "عسير", growth: { value: 22, display: "+22%" }, previous: 123, current: 124, total: 687 },
        { iso: "SA-05", name: "القصيم", growth: { value: 19.9, display: "+19.9%" }, previous: 139, current: 139, total: 837 },
        { iso: "SA-01", name: "الرياض", growth: { value: 18.6, display: "+18.6%" }, previous: 360, current: 352, total: 2242 },
        { iso: "SA-08", name: "الحدود الشمالية", growth: { value: 25.6, display: "+25.6%" }, previous: 34, current: 33, total: 162 },
        { iso: "SA-09", name: "جازان", growth: { value: 19.2, display: "+19.2%" }, previous: 64, current: 62, total: 385 },
        { iso: "SA-11", name: "الباحة", growth: { value: 16.4, display: "+16.4%" }, previous: 36, current: 33, total: 234 },
        { iso: "SA-04", name: "الشرقية", growth: { value: 17.8, display: "+17.8%" }, previous: 121, current: 109, total: 721 },
        { iso: "SA-02", name: "مكة المكرمة", growth: { value: 20.5, display: "+20.5%" }, previous: 368, current: 282, total: 1656 },
        { iso: "SA-10", name: "نجران", growth: { value: 14.9, display: "+14.9%" }, previous: 28, current: 21, total: 162 },
        { iso: "SA-03", name: "المدينة المنورة", growth: { value: 17.1, display: "+17.1%" }, previous: 103, current: 73, total: 501 },
        { iso: "SA-07", name: "تبوك", growth: { value: 10.5, display: "+10.5%" }, previous: 23, current: 15, total: 158 },
        { iso: "SA-06", name: "حائل", growth: { value: 8, display: "+8%" }, previous: 78, current: 32, total: 432 },
      ],
    },
    categories: {
      title: "التوزيع حسب تصنيف الكيان",
      // من جدول التصنيف الرئيسي: total = نهاية 2026 (يظهر على البطاقة)، counts["2026"] = الزيادة، growth = نسبة الزيادة كما في الجدول.
      // «تصنيف أساسي أخرى» (3) موزّع: 2 إلى الدعوة والإرشاد، و1 إلى الثقافة والترفيه، وأُعيد حساب نسبتيهما: 88÷337 = 26.1%، 114÷1,125 = 10.1%
      source: "المصدر: ملف بيانات الكيانات", // نص واجهة
      years: ["2025", "2026"],
      highlight: ["الصحة", "التعليم والأبحاث", "الثقافة والترفيه", "البيئة"],
      // الصناديق ليست تصنيفًا: تُعرض في شريط مستقل أسفل البطاقات ليكتمل المجموع 8,410
      extra: { name: "الصناديق", counts: { "2025": 340, "2026": 352 }, total: 1321, growth: "36.3" },
      items: [
        { name: "الثقافة والترفيه", counts: { "2025": 100, "2026": 88 }, total: 425, growth: "26.1" },
        { name: "التعليم والأبحاث", counts: { "2025": 148, "2026": 90 }, total: 462, growth: "24.2" },
        { name: "الصحة", counts: { "2025": 87, "2026": 108 }, total: 558, growth: "24" },
        { name: "الخدمات الاجتماعية", counts: { "2025": 262, "2026": 233 }, total: 1860, growth: "14.3" },
        { name: "البيئة", counts: { "2025": 112, "2026": 127 }, total: 421, growth: "43.2" },
        { name: "التنمية والإسكان", counts: { "2025": 100, "2026": 87 }, total: 1249, growth: "7.5" },
        { name: "التأييد والمؤازرة", counts: { "2025": 23, "2026": 20 }, total: 125, growth: "19" },
        { name: "دعم العمل الخيري", counts: { "2025": 89, "2026": 66 }, total: 510, growth: "14.9" },
        { name: "الدعوة والإرشاد والتعليم الديني وخدمة ضيوف الرحمن", counts: { "2025": 192, "2026": 114 }, total: 1239, growth: "10.1" },
        { name: "الروابط المهنية", counts: { "2025": 49, "2026": 38 }, total: 240, growth: "18.8" },
      ],
    },
  },
  indicators: {
    heading: "كيف توسّعت قاعدة المنظمات غير الربحية؟",
    intro:
      "يعمل قطاع النمو من خلال ركيزة النمو والتوسع على توسيع قاعدة المنظمات غير الربحية من خلال:",
    bullets: [
      { lead: "تنويع خيارات تأسيس", rest: " الجمعيات والمؤسسات والصناديق بما يتناسب مع طبيعة عملها." },
      {
        lead: "تطوير مسارات التسجيل",
        rest: " بالتنسيق مع الجهات المعنية، بما يشمل الكيانات غير الربحية ذات الطبيعة الخاصة.",
      },
      {
        lead: "توجيه تأسيس المنظمات",
        rest: " نحو المناطق والتخصصات ذات الأولوية التنموية، بما يلبي احتياجات المجتمع.",
      },
    ],
    stakeholders: ["المهتمون بالتأسيس والمساهمة"],
    departments: ["التراخيص والتصاريح"],
    items: [
      {
        id: "npo-growth",
        label: "النسبة المئوية للزيادة في أعداد المنظمات غير الربحية",
        value: 426,
        display: "426%",
        unit: "percent",
        target: { value: 410, display: "410%" },
        reportedDeviation: "3.90%",
        period: { kind: "period", label: "2026" },
        source: { slide: 9 },
      },
      {
        id: "priority-npos",
        label: "نسبة المنظمات غير الربحية المتخصصة التي تدعم الأولويات التنموية",
        value: 97.4,
        display: "97.40%",
        unit: "percent",
        target: { value: 97, display: "97%" },
        reportedDeviation: "0.41%",
        period: { kind: "period", label: "2026" },
        source: { slide: 9 },
      },
      {
        id: "gdp-share",
        label: "نسبة مساهمة القطاع غير الربحي في الناتج المحلي الإجمالي",
        value: 2,
        display: "2%",
        unit: "percent",
        // المستهدف ونسبة الاختلاف كما وردت في التقرير «00» حتى تُستكمل
        target: { value: 0, display: "00" },
        deviationDisplay: { text: "00%", dir: "up" },
        period: { kind: "period", label: "2026" },
        source: { slide: 9 },
      },
      {
        id: "specialized-npos",
        label: "عدد المنظمات غير الربحية النوعية المؤسسة",
        value: 156,
        display: "156",
        unit: "count",
        target: { value: 155, display: "155" },
        reportedDeviation: "0.56%",
        period: { kind: "period", label: "2026" },
        source: { slide: 9 },
      },
      {
        id: "family-funds",
        label: "عدد الصناديق العائلية المؤسسة",
        value: 327,
        display: "327",
        unit: "count",
        target: { value: 369, display: "369" },
        reportedDeviation: "-11.38%",
        period: { kind: "period", label: "2026" },
        source: { slide: 9 },
      },
      {
        id: "community-funds",
        label: "عدد الصناديق الأهلية المؤسسة",
        value: 21,
        display: "21",
        unit: "count",
        target: { value: 40, display: "40" },
        reportedDeviation: "-47.50%",
        period: { kind: "period", label: "2026" },
        source: { slide: 9 },
      },
    ],
  },
  stories: [
    {
      id: "gates-office",
      kicker: "مؤسسة غيتس في الرياض",
      title: "تسجيل المكتب الإقليمي لمؤسسة غيتس",
      whatWasDone: "عمل فريق المركز مع المؤسسة والجهات الحكومية وغير الربحية المعنية لاستكمال متطلبات تسجيل.",
      result: "وقّع الطرفان الاتفاقية، وأصدر المركز شهادة تسجيل المكتب الإقليمي في الرياض، وبذلك أصبح للمكتب إطار نظامي لممارسة أعماله في المملكة.",
      contributors: ["تركي المطيري"],
      media: "story-gates-office",
      // النص من ملف «قصص النجاح وصورها» شريحة 2
      source: { slide: 2, note: "قصص النجاح وصورها" },
    },
    {
      id: "fund-models",
      kicker: "تصميم وتفعيل 3 نماذج نوعية للصناديق الأهلية",
      title: "تصميم وتفعيل نماذج مبتكرة للصناديق الأهلية",
      whatWasDone: "صمّم فريق المركز ثلاثة نماذج للصناديق الأهلية (للجهات الحكومية، وللقرى، وللأحياء)، وفعّلها بإطلاق خدمة التأسيس على منصة (نوى) لتقديم الطلبات إلكترونيًا.",
      result: "توسيع الخيارات المتاحة للراغبين في تأسيس الصناديق الأهلية، بما يتلاءم مع طبيعة الجهة الداعمة والنطاق الجغرافي المستهدف.",
      contributors: ["حمد العقيلي", "ممدوح الشمري", "مشاري المزروع"],
      media: "story-fund-models",
      // النص من ملف «قصص النجاح وصورها» شريحة 2
      source: { slide: 2, note: "قصص النجاح وصورها" },
    },
    {
      id: "misk-youth",
      kicker: "36 مليون ريال",
      kickerSuffix: "دعم من مؤسسة مسك",
      title: "تمكين المنظمات الشبابية بالشراكة مع مسك",
      whatWasDone: "تيسير إجراءات التأسيس ومعالجة التحديات وتسريع الطلبات، ضمن النسخة السادسة من حاضنة مسك للمبادرات.",
      result: "تأسيس 12 جمعية شبابية بدعم 36 مليون ريال، في التقنية والذكاء الاصطناعي، والثقافة والتراث، والتعليم والابتكار.",
      contributors: ["بدر المقحم"],
      media: "story-misk-youth",
      // النص من ملف «قصص النجاح وصورها» شريحة 2
      source: { slide: 2, note: "قصص النجاح وصورها" },
    },
    {
      id: "riyadh-arts",
      kicker: "استحداث مسار تسجيل للكيانات غير الربحية ذات الطبيعة الخاصة",
      title: "تسجيل جامعة الرياض للفنون",
      whatWasDone: "درس المركز متطلبات تسجيل الكيانات ذات الطبيعة الخاصة والتي تقع خارج نطاق نظام الجمعيات والمؤسسات الأهلية، وتم تطوير نموذج لربط السجل الموحد بسجلات الجهات المرخصة.",
      result: "سجّل المركز جامعة الرياض للفنون، وأعد فريق عمل المركز آلية لتسجيل الوحدات غير الربحية التابعة لكليات التميز.",
      contributors: ["تركي المطيري"],
      media: "story-riyadh-arts",
      // النص من ملف «قصص النجاح وصورها» شريحة 3
      source: { slide: 3, note: "قصص النجاح وصورها" },
    },
    {
      id: "fund-obstacles",
      kicker: "تطوير خطة اتصال",
      kickerSuffix: "لدعم تأسيس الصناديق الأهلية والعائلية",
      title: "تذليل عقبات تأسيس الصناديق الأهلية والعائلية",
      whatWasDone: "التواصل مع أصحاب الطلبات المرفوضة والمعادة والمهتمين بالتأسيس، وعقد اجتماعات معهم لفهم تحدياتهم وإيجاد الحلول المناسبة.",
      result: "تذليل العقبات بما يسهم في استكمال طلبات التأسيس وتحقيق المستهدفات.",
      contributors: ["مطلق المفرجي"],
      media: "story-fund-obstacles",
      // النص من ملف «قصص النجاح وصورها» شريحة 3
      source: { slide: 3, note: "قصص النجاح وصورها" },
    },
    {
      id: "sixty-foundations",
      kicker: "+60 مؤسسة",
      kickerSuffix: "أهلية تأسست ضمن المشروع",
      title: "إغلاق مشروع 60 مؤسسة أهلية واعتماد مخرجاته",
      whatWasDone: "تأسيس وتمكين 60 مؤسسة أهلية، واعتماد مخرجات أبرزها تحليل التصنيف والممكنات التشريعية وحملة «بعطائك سابق».",
      result: "إغلاق المشروع وتدشين مبادرات نوعية بحضور سعادة الرئيس.",
      contributors: ["عبير العقيل"],
      media: "story-sixty-foundations",
      // النص من ملف «قصص النجاح وصورها» شريحة 3
      source: { slide: 3, note: "قصص النجاح وصورها" },
    },
    {
      id: "power-bi",
      kicker: "3 تقارير",
      kickerSuffix: "تشغيلية على Power BI",
      title: "وصول مباشر إلى البيانات وتحليلها",
      whatWasDone: "بناء تقارير دليل الكيانات غير الربحية، ومتابعة المسوحات الأمنية، والاحتياج التنموي.",
      result: "وصول الفريق مباشرة إلى البيانات والطلبات، دون إعداد كشوف منفصلة عند كل استفسار.",
      contributors: ["ناصر الشعيل"],
      media: "story-power-bi",
      // النص من ملف «قصص النجاح وصورها» شريحة 4
      source: { slide: 4, note: "قصص النجاح وصورها" },
    },
    {
      id: "license-renewal",
      kicker: "7%",
      kickerSuffix: "كيانات منتهية تراخيصها بدل 15%",
      title: "عبر آلية جديدة لتجديد التراخيص",
      whatWasDone: "تطوير آلية التجديد وحملة توعوية مصاحبة، ومتابعة الطلبات ومعالجة تحديات الكيانات.",
      result: "انخفاض نسبة الكيانات المنتهية تراخيصها من 15% إلى 7%.",
      contributors: ["شوق العصيمي"],
      media: "story-license-renewal",
      // النص من ملف «قصص النجاح وصورها» شريحة 4
      source: { slide: 4, note: "قصص النجاح وصورها" },
    },
  ],
  achievements: [],
};

/* ───────────── الركيزة 2: التمكين والتطوير (شرائح 14–16) — «المشهد العام» يُضاف لاحقًا ───────────── */
export const enablementPillar: Pillar = {
  id: "enablement",
  number: "02",
  name: "التمكين والتطوير",
  question: "كيف دعم قطاع النمو المنظمات والجهات المشرفة عليها لأداء أدوارها؟",
  definition:
    "نمكّن المنظمات غير الربحية من تنفيذ برامجها وندعم الجهات المشرفة عليها في أداء دورها الإشرافي.",
  available: true,
  media: "pillar-card-enablement",
  opener: { media: "pillar-card-enablement", headline: { indicatorId: "permit-time" } },
  snapshot: {
    kicker: "المشهد العام", // يظهر في الفهرس الجانبي فقط
    intro:
      "تابع قطاع النمو طلبات التصاريح بالتنسيق مع الوحدات الإشرافية، وطوّر أدوات الإشراف الفني، وأتاح حلولًا للتمويل والتشغيل تساعد المنظمات غير الربحية على تنفيذ برامجها والاستمرار.",
    // من جداول «التوزيع حسب نوع الكيان / المنطقة / المجال» (الإجمالي 32,307 برنامجًا ونشاطًا، 3,544 كيانًا)
    headline: {
      value: 32307,
      display: "32,307",
      label: "برنامجًا ونشاطًا، نفّذتها 3,544 منظمة غير ربحية في 2026",
      period: { kind: "period", label: "2026" },
    },
    entityTypes: {
      title: "التوزيع حسب نوع الكيان",
      source: "المصدر: ملف طلبات تنفيذ الأنشطة", // نص واجهة
      previousYear: "2025",
      currentYear: "2026",
      totalLabel: "المجموع", // نص واجهة
      addedLabel: "",
      // current = عدد البرامج والأنشطة (على الدائرة)
      items: [
        { name: "جمعية أهلية", current: 31872, stats: [{ label: "عدد البرامج والأنشطة", value: 31872 }, { label: "عدد الكيانات المساهمة", value: 3472 }] },
        { name: "مؤسسة أهلية", current: 435, stats: [{ label: "عدد البرامج والأنشطة", value: 435 }, { label: "عدد الكيانات المساهمة", value: 72 }] },
      ],
    },
    regionGrowth: {
      title: "التوزيع حسب المنطقة الجغرافية",
      legendTitle: "عدد البرامج والأنشطة", // نص واجهة
      note: "",
      source: "المصدر: ملف طلبات تنفيذ الأنشطة", // نص واجهة
      pickLabel: "اختر المنطقة", // نص واجهة
      previousYear: "2025",
      currentYear: "2026",
      // total = عدد البرامج والأنشطة (يظهر على المنطقة ويحدد لونها)
      items: [
        { iso: "SA-02", name: "مكة المكرمة", previous: null, current: null, total: 7679, stats: [{ label: "عدد البرامج والأنشطة", value: 7679 }, { label: "عدد الكيانات المساهمة", value: 799 }] },
        { iso: "SA-01", name: "الرياض", previous: null, current: null, total: 6538, stats: [{ label: "عدد البرامج والأنشطة", value: 6538 }, { label: "عدد الكيانات المساهمة", value: 720 }] },
        { iso: "SA-04", name: "الشرقية", previous: null, current: null, total: 3534, stats: [{ label: "عدد البرامج والأنشطة", value: 3534 }, { label: "عدد الكيانات المساهمة", value: 318 }] },
        { iso: "SA-05", name: "القصيم", previous: null, current: null, total: 3121, stats: [{ label: "عدد البرامج والأنشطة", value: 3121 }, { label: "عدد الكيانات المساهمة", value: 345 }] },
        { iso: "SA-14", name: "عسير", previous: null, current: null, total: 2750, stats: [{ label: "عدد البرامج والأنشطة", value: 2750 }, { label: "عدد الكيانات المساهمة", value: 318 }] },
        { iso: "SA-03", name: "المدينة المنورة", previous: null, current: null, total: 2036, stats: [{ label: "عدد البرامج والأنشطة", value: 2036 }, { label: "عدد الكيانات المساهمة", value: 219 }] },
        { iso: "SA-09", name: "جازان", previous: null, current: null, total: 1876, stats: [{ label: "عدد البرامج والأنشطة", value: 1876 }, { label: "عدد الكيانات المساهمة", value: 188 }] },
        { iso: "SA-06", name: "حائل", previous: null, current: null, total: 1318, stats: [{ label: "عدد البرامج والأنشطة", value: 1318 }, { label: "عدد الكيانات المساهمة", value: 191 }] },
        { iso: "SA-12", name: "الجوف", previous: null, current: null, total: 835, stats: [{ label: "عدد البرامج والأنشطة", value: 835 }, { label: "عدد الكيانات المساهمة", value: 101 }] },
        { iso: "SA-11", name: "الباحة", previous: null, current: null, total: 818, stats: [{ label: "عدد البرامج والأنشطة", value: 818 }, { label: "عدد الكيانات المساهمة", value: 101 }] },
        { iso: "SA-10", name: "نجران", previous: null, current: null, total: 694, stats: [{ label: "عدد البرامج والأنشطة", value: 694 }, { label: "عدد الكيانات المساهمة", value: 87 }] },
        { iso: "SA-07", name: "تبوك", previous: null, current: null, total: 623, stats: [{ label: "عدد البرامج والأنشطة", value: 623 }, { label: "عدد الكيانات المساهمة", value: 85 }] },
        { iso: "SA-08", name: "الحدود الشمالية", previous: null, current: null, total: 485, stats: [{ label: "عدد البرامج والأنشطة", value: 485 }, { label: "عدد الكيانات المساهمة", value: 72 }] },
      ],
    },
    categories: {
      title: "التوزيع حسب المجال",
      source: "المصدر: ملف طلبات تنفيذ الأنشطة", // نص واجهة
      years: ["2026"],
      highlight: ["الصحة", "التعليم والأبحاث", "الثقافة والترفيه", "البيئة"],
      // total = عدد البرامج والأنشطة. «كيانات غير موجودة في بيانات الكيانات» تظهر باسم «أخرى» في الشريط أسفل البطاقات؛ «تصنيف اساسي اخرى» بلا قيم (-)
      extra: { name: "أخرى (كيانات غير مصنفة)", counts: {}, total: 7, stats: [{ label: "عدد الكيانات", value: 2 }] },
      items: [
        { name: "الثقافة والترفيه", counts: {}, total: 2188, stats: [{ label: "عدد الكيانات المساهمة", value: 169 }] },
        { name: "التعليم والأبحاث", counts: {}, total: 687, stats: [{ label: "عدد الكيانات المساهمة", value: 148 }] },
        { name: "الصحة", counts: {}, total: 2476, stats: [{ label: "عدد الكيانات المساهمة", value: 346 }] },
        { name: "الخدمات الاجتماعية", counts: {}, total: 16228, stats: [{ label: "عدد الكيانات المساهمة", value: 1423 }] },
        { name: "البيئة", counts: {}, total: 1468, stats: [{ label: "عدد الكيانات المساهمة", value: 196 }] },
        { name: "التنمية والإسكان", counts: {}, total: 6875, stats: [{ label: "عدد الكيانات المساهمة", value: 814 }] },
        { name: "التأييد والمؤازرة", counts: {}, total: 412, stats: [{ label: "عدد الكيانات المساهمة", value: 70 }] },
        { name: "دعم العمل الخيري", counts: {}, total: 855, stats: [{ label: "عدد الكيانات المساهمة", value: 126 }] },
        { name: "الدعوة والإرشاد والتعليم الديني وخدمة ضيوف الرحمن", counts: {}, total: 829, stats: [{ label: "عدد الكيانات المساهمة", value: 168 }] },
        { name: "الروابط المهنية", counts: {}, total: 282, stats: [{ label: "عدد الكيانات المساهمة", value: 82 }] },
      ],
    },
  },
  indicators: {
    heading: "ما الذي تحقق في تمكين المنظمات وتطوير خدماتها؟",
    intro:
      "يعمل قطاع النمو من خلال ركيزة التمكين والتطوير على تعزيز قدرات المنظمات غير الربحية والجهات المشرفة عليها عبر:",
    bullets: [
      { lead: "تطوير قدرات المنظمات", rest: " على تنفيذ برامجها، وتيسير إصدار التصاريح لها." },
      { lead: "تمكين الجهات المشرفة", rest: " من أداء دورها وتطوير أدوات الإشراف الفني." },
      { lead: "تطوير خدمات ومنتجات ونماذج أعمال", rest: " تدعم استدامة المنظمات." },
    ],
    stakeholders: ["المتعاملون مع المركز", "الجهات الحكومية"],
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
        value: 8,
        display: "8",
        unit: "count",
        target: { value: 8, display: "8" },
        deviationDisplay: { text: "00%", dir: "same" },
        period: { kind: "period", label: "2026" },
        source: { slide: 14 },
      },
      {
        id: "registration-compliance",
        label: "معدل الامتثال في تسجيل المنظمة غير الربحية وفقا للمدة الزمنية المحددة",
        value: 99,
        display: "99%",
        unit: "percent",
        target: { value: 90, display: "90%" },
        deviationDisplay: { text: "10%", dir: "up" },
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
    ],
  },
  stories: [
    {
      id: "innovation-challenge",
      kicker: "إغلاق تحدي قطاع النمو بتوصية اللجنة التنفيذية",
      title: "إغلاق تحدي ضعف الابتكار في الخدمات والمنتجات المقدمة من القطاع غير الربحي",
      whatWasDone: "دراسة متكاملة حلّلت مصادر التحدي وأسبابه الجذرية، وبنت خطًا زمنيًا لنشأته وتطوره وجهود معالجته، مدعومة بمقارنة معيارية بأفضل الممارسات، وعُرضت مخرجاتها وتوصياتها على اللجنة التنفيذية.",
      result: "توصية اللجنة التنفيذية بإغلاق التحدي.",
      contributors: ["بدر الوقيت"],
      media: "story-innovation-challenge",
      // النص من ملف «قصص النجاح وصورها» شريحة 6
      source: { slide: 6, note: "قصص النجاح وصورها" },
    },
    {
      id: "spa-coverage",
      kicker: "محتوى اعلامي",
      kickerSuffix: "عبر وكالة الأنباء السعودية (واس)",
      title: "تغطية إعلامية لقطاع النمو عبر (واس)",
      whatWasDone: "العمل مع وكالة الأنباء السعودية (واس) على مادة إعلامية تبرز أهم أعمال المركز وجهوده ونتائجه وأثره.",
      result: "توفير قيمة إعلامية تقديرية بين 250 و500 ألف ريال لتغطية أعمال قطاع النمو عبر وكالة الأنباء الرسمية.",
      contributors: ["حمد العقيلي", "مهنا المهنا"],
      media: "story-spa-coverage",
      // النص من ملف «قصص النجاح وصورها» شريحة 6
      source: { slide: 6, note: "قصص النجاح وصورها" },
    },
    {
      id: "technical-assessment",
      kicker: "معيار فني موحد",
      kickerSuffix: "بالشراكة مع الوحدات الإشرافية",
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
      kicker: "6 ملايين ريال تمويل خارجي",
      title: "استقطاب تمويل خارجي لتنفيذ مشاريع مبادرة القرى التنموية",
      whatWasDone: "نجح فريق المركز في الحصول على تمويل خارجي لمبادرة القرى التنموية، بعد عمل امتد على عدة مراحل شمل إعداد الدراسات التنموية وتقديمها، والتباحث مع صندوق دعم الجمعيات حتى إقرار التمويل.",
      result: "استقطاب 6 ملايين ريال من مصدر تمويل خارجي، موّلت خمسة مشاريع تنموية في القرى المستهدفة، ووسّعت قدرة المبادرة على التنفيذ.",
      contributors: ["بدر الوقيت"],
      media: "story-village-funding",
      // النص من ملف «قصص النجاح وصورها» شريحة 7
      source: { slide: 7, note: "قصص النجاح وصورها" },
    },
    {
      id: "operating-model",
      kicker: "تطوير نموذج العمل",
      kickerSuffix: "للإدارة العامة لتمكين القطاع غير الربحي والخاص",
      title: "مرجع موحد ينظم عمل الإدارة ويوجه أولوياتها",
      whatWasDone: "تحديد أهداف الإدارة وخدماتها وفئاتها المستهدفة ومؤشراتها وخطتها حتى 2028م، وربطها باستراتيجية المركز والاستراتيجية الوطنية للقطاع غير الربحي.",
      result: "مرجع معتمد ينظم عمل الإدارة ويوجه أولوياتها بما يتسق مع الاستراتيجيتين.",
      contributors: ["عبدالله السعيد", "حمد الخريف"],
      media: "story-operating-model",
      // النص من ملف «قصص النجاح وصورها» شريحة 7
      source: { slide: 7, note: "قصص النجاح وصورها" },
    },
    {
      id: "supervisory-unit",
      kicker: "وحدة إشرافية جديدة",
      kickerSuffix: "في رئاسة الشؤون الدينية",
      title: "توسيع نطاق الإشراف الفني على الجهات الحكومية",
      whatWasDone: "نجح فريق المركز في دراسة طلبات التأسيس وتقديم ورش تعريفية للجهات الحكومية الراغبة في إنشاء وحدات إشرافية.",
      result: "تأسيس وحدة إشرافية في رئاسة الشؤون الدينية بالمسجد الحرام والمسجد النبوي.",
      contributors: ["محمد ال عامر", "أمير السكيري"],
      media: "story-supervisory-unit",
      // النص من ملف «قصص النجاح وصورها» شريحة 7
      source: { slide: 7, note: "قصص النجاح وصورها" },
    },
    {
      id: "adaa-targets",
      kicker: "3 مؤشرات",
      kickerSuffix: "تجاوزت مستهدفات مركز أداء 2026",
      title: "تجاوز مستهدفات الإشراف الفني في مركز أداء",
      whatWasDone: "نفّذ قسم الإشراف الفني مستهدفات مركز أداء المسندة إليه لعام 2026م، بمتابعة المنظمات وبرامجها وأنشطتها.",
      result: "إنجاز 197% في المنظمات المشمولة بالإشراف، و101% في المنظمات التابعة، و140% في البرامج والأنشطة.",
      contributors: ["فهد الجريسي", "روان الجريس"],
      media: "story-adaa-targets",
      // النص من ملف «قصص النجاح وصورها» شريحة 8
      source: { slide: 8, note: "قصص النجاح وصورها" },
    },
    {
      id: "key-clients-method",
      kicker: "5 معايير",
      kickerSuffix: "لتصنيف كبار العملاء بحسب أهميتهم",
      title: "منهجية موحدة لتصنيف كبار العملاء",
      whatWasDone: "إعداد منهجية تقيس كل جهة بخمسة معايير تجمع قيمتها الاستراتيجية وقدرتها المؤسسية وأثرها، وتحوّل النتيجة إلى درجة موحدة.",
      result: "تصنيف كبار العملاء بمستويات تحدد مستوى إدارة العلاقة والخدمات المقدمة لكل جهة.",
      contributors: ["عبدالله السعيد"],
      media: "story-key-clients-method",
      // النص من ملف «قصص النجاح وصورها» شريحة 8
      source: { slide: 8, note: "قصص النجاح وصورها" },
    },
    {
      id: "faster-permits",
      kicker: "5 أيام",
      kickerSuffix: "متوسط التصريح مقابل مستهدف 8",
      title: "عبر تطوير خدمة تصريح البرامج",
      whatWasDone: "تطوير الخدمة بالتنسيق مع قطاع التحول الرقمي، وتصميم لوحة معلومات لمتابعة الطلبات أسبوعيًا.",
      result: "خفض متوسط التصريح إلى 5 أيام عمل مقابل مستهدف 8 أيام، لأكثر من 33,976 برنامجًا ونشاطًا.",
      contributors: ["محمد ال عامر", "أميرة السكيري", "عبدالرحمن اليحيى"],
      media: "story-faster-permits",
      // النص من ملف «قصص النجاح وصورها» شريحة 8
      source: { slide: 8, note: "قصص النجاح وصورها" },
    },
    {
      id: "enablers-page",
      kicker: "168 منتجًا وخدمة",
      kickerSuffix: "أُضيفت لصفحة ممكني القطاع في 2026",
      title: "إثراء صفحة خدمات ممكني القطاع",
      whatWasDone: "نقل ملكية فرز الخدمات وإضافتها إلى المركز بالتعاون مع إدارة التحول الرقمي، وتحسين رحلة الإضافة، والتواصل مع مقدمي الخدمات لاستكمال المتطلبات.",
      result: "إضافة 168 منتجًا وخدمة، وإنشاء مجموعة مخصصة لتذاكر ممكني القطاع على منصة التذاكر مع إدارة تجربة المتعاملين.",
      contributors: ["عابد الطلحي"],
      media: "story-enablers-page",
      // النص من ملف «قصص النجاح وصورها» شريحة 9
      source: { slide: 9, note: "قصص النجاح وصورها" },
    },
    {
      id: "charity-compliance",
      kicker: "72%",
      kickerSuffix: "نسبة التزام تتجاوز المستهدف السنوي",
      title: "رفع التزام منظمات دعم العمل الخيري بالمعايير الفنية",
      whatWasDone: "قاد الفريق ملف الالتزام بإعداد استبيانين بحسب تصنيف المنظمات، وحصر البرامج والفرص التطوعية، وتنفيذ زيارات فنية وتحليل الاستجابات.",
      result: "التزام 72% يتجاوز المستهدف السنوي، ووضوح أكبر لبرامج المنظمات وفرصها التطوعية.",
      contributors: ["فهد الجريسي", "الهنوف القحطاني"],
      media: "story-charity-compliance",
      // النص من ملف «قصص النجاح وصورها» شريحة 9
      source: { slide: 9, note: "قصص النجاح وصورها" },
    },
    {
      id: "key-clients-satisfaction",
      kicker: "90%",
      kickerSuffix: "رضا كبار العملاء في القياس التجريبي",
      title: "قياس تجريبي لرضا كبار العملاء",
      whatWasDone: "تصميم وتنفيذ قياس تجريبي لرضا كبار العملاء عن خدمات الإدارة وإدارة العلاقة معهم، للتعرف على مستوى الخدمة وفرص التحسين في تجربتهم.",
      result: "بلغت نسبة الرضا 90%، ويدعم القياس تطوير خدمات كبار العملاء وتعزيز العلاقة معهم.",
      contributors: ["عبدالله السعيد"],
      media: "story-key-clients-satisfaction",
      // النص من ملف «قصص النجاح وصورها» شريحة 9
      source: { slide: 9, note: "قصص النجاح وصورها" },
    },
    {
      id: "riyadh-emirate-files",
      kicker: "+4,000 ملف",
      kickerSuffix: "وارد من إمارة منطقة الرياض",
      title: "حصر الملفات الواردة من إمارة منطقة الرياض وتصنيفها",
      whatWasDone: "حصر وتصنيف أكثر من 4,000 ملف وارد من إمارة منطقة الرياض وتوجيهها للجهات ذات العلاقة، واستقبال الزوار الواردين من الإمارة في المركز وتيسير إجراءاتهم.",
      result: "تعزيز التكامل مع إمارة منطقة الرياض في خدمة المستفيدين.",
      contributors: ["محمد بن محمود", "ساره آل فراج"],
      media: "story-riyadh-emirate-files",
      // النص من ملف «قصص النجاح وصورها» شريحة 10
      source: { slide: 10, note: "قصص النجاح وصورها" },
    },
    {
      id: "royal-court",
      kicker: "310 معاملات",
      kickerSuffix: "واردة من الديوان الملكي",
      title: "معالجة معاملات الديوان الملكي",
      whatWasDone: "دراسة الطلبات والشكاوى وتحليلها، وتحديد الجهات الإشرافية المختصة، وإعداد المخاطبات الرسمية اللازمة.",
      result: "تسريع إجراءات المعاملات ورفع كفاءة الاستجابة، وتعزيز التنسيق مع الجهات الحكومية.",
      contributors: ["إيمان العياضي"],
      media: "story-royal-court",
      // النص من ملف «قصص النجاح وصورها» شريحة 10
      source: { slide: 10, note: "قصص النجاح وصورها" },
    },
  ],
  achievements: [],
};

/* ───────────── الركيزة 3: الرضا والحماية (شرائح 19–21) — «المشهد العام» يُضاف لاحقًا ───────────── */
export const satisfactionPillar: Pillar = {
  id: "satisfaction",
  number: "03",
  name: "الرضا والحماية",
  question: "كيف حسّن قطاع النمو تجربة المتعاملين والمستفيدين؟",
  definition:
    "نحسّن تجربة المنظمات غير الربحية والجهات الحكومية والمستفيدين عبر تطوير الخدمات بناءً على ملاحظاتهم، ومتابعة معالجة شكاواهم واستفساراتهم ضمن المدد المعتمدة.",
  available: true,
  media: "pillar-card-satisfaction",
  opener: { media: "pillar-card-satisfaction", headline: { indicatorId: "tickets-sla" } },
  snapshot: {
    kicker: "المشهد العام", // يظهر في الفهرس الجانبي فقط
    intro: "",
    // نسبة الرضا بشكل عام: «00%» حتى يصل الرقم
    headline: {
      value: 0,
      display: "00%",
      label: "نسبة الرضا بشكل عام",
      period: { kind: "period", label: "2026" },
    },
    // من جدول «نسبة الرضا» حسب المنطقة (اللون حسب النسبة)
    regionGrowth: {
      title: "نسبة الرضا حسب المنطقة", // نص واجهة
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
    // من لوحة «الحل من أول تواصل – 2026»
    trend: {
      title: "نسبة الحل من أول تواصل – 2026",
      description: "النتائج الربعية خلال العام",
      tiles: [
        { label: "نسبة الحل من أول تواصل", value: "91.1%" },
        { label: "المستهدف", value: "85%" },
        { label: "اتجاه الأداء", value: "تحسن مستمر", trend: true },
      ],
      target: { value: 85, label: "المستهدف" },
      points: [
        { label: "الربع الأول", value: 91.1, display: "91.1%" },
        { label: "الربع الثاني", value: 91.8, display: "91.8%" },
        { label: "الربع الثالث", value: 94.9, display: "94.9%" },
        { label: "الربع الرابع", value: 97.1, display: "97.1%" },
      ],
      yMin: 80,
      yMax: 100,
    },
    // من جدول «نسبة الرضا» حسب التصنيف
    categories: {
      title: "نسبة الرضا حسب المجال", // نص واجهة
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
    heading: "ما مستوى الرضا عن الخدمات، وكيف استجاب القطاع للشكاوى والاستفسارات؟",
    intro: "يعمل قطاع النمو من خلال ركيزة الرضا والحماية على تحسين تجربة المتعاملين والمستفيدين عبر:",
    bullets: [
      { lead: "قياس رضا المتعاملين والمستفيدين والوحدات الإشرافية", rest: " عن الخدمات المقدّمة لهم." },
      { lead: "تطوير الخدمات وقنواتها", rest: " بناءً على نتائج قياس الرضا وملاحظات المتعاملين." },
      { lead: "متابعة معالجة الشكاوى والاستفسارات", rest: " وإغلاق تذاكرها ضمن المدد المعتمدة." },
    ],
    stakeholders: ["الجهات الحكومية", "المهتمون بالتأسيس والمساهمة", "المتعاملون مع المركز"],
    departments: ["تجربة المتعاملين", "تمكين الوحدات الإشرافية"],
    items: [
      {
        id: "beneficiary-satisfaction",
        label: "رضا المستفيدين من خدمات المنظمات غير الربحية",
        value: 0,
        display: "00%",
        unit: "percent",
        target: { value: 85, display: "85%" },
        // المحقق ونسبة الاختلاف كما وردت في التقرير «00» حتى تُستكمل
        deviationDisplay: { text: "00%", dir: "up" },
        period: { kind: "period", label: "2026" },
        source: { slide: 19 },
      },
      {
        id: "supervisory-satisfaction",
        label: "رضا الوحدات الإشرافية عن المركز",
        value: 0,
        display: "00%",
        unit: "percent",
        target: { value: 85, display: "85%" },
        deviationDisplay: { text: "00%", dir: "up" },
        period: { kind: "period", label: "2026" },
        source: { slide: 19 },
      },
      {
        id: "tickets-sla",
        label: "تذاكر الشكاوى والاستفسارات المغلقة ضمن اتفاقية مستوى الخدمة",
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
        value: 79,
        display: "79%",
        unit: "percent",
        target: { value: 80, display: "80%" },
        reportedDeviation: "-1.25%",
        period: { kind: "period", label: "2026" },
        source: { slide: 19 },
      },
    ],
  },
  stories: [
    {
      id: "beneficiary-rank",
      kicker: "المركز الرابع",
      kickerSuffix: "حكوميًا في رضا المستفيد",
      title: "تحقيق المركز الرابع في منظور رضا المستفيد",
      whatWasDone: "نجح فريق المركز في معالجة فجوات التجربة الرقمية للمستفيدين ضمن تقييم هيئة الحكومة الرقمية لعام 2026.",
      result: "حصول المركز على المرتبة الرابعة بين الجهات الحكومية بنسبة 94.44% في منظور رضا المستفيد.",
      contributors: ["نوف الحبابي", "سلطان المقرن", "هديل الضلعان"],
      media: "story-beneficiary-rank",
      // النص من ملف «قصص النجاح وصورها» شريحة 12
      source: { slide: 12, note: "قصص النجاح وصورها" },
    },
    {
      id: "satisfaction-automation",
      kicker: "85%",
      kickerSuffix: "رضا المستفيدين",
      title: "أتمتة قياس رضا المستفيدين",
      whatWasDone: "نجح فريق المركز في أتمتة قياس رضا المستفيدين من خدمات المنظمات غير الربحية، بدلًا من القياس اليدوي.",
      result: "قراءة مستمرة لرضا المستفيدين، بلغت 85% في النصف الأول من 2026 محققةً المستهدف.",
      contributors: ["سلطان المقرن", "هديل الضلعان"],
      media: "story-satisfaction-automation",
      // النص من ملف «قصص النجاح وصورها» شريحة 12
      source: { slide: 12, note: "قصص النجاح وصورها" },
    },
    {
      id: "ai-complaints",
      kicker: "+ 25 ألف",
      kickerSuffix: "شكوى واستفسار",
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
      kicker: "64.5%",
      kickerSuffix: "زيارات حضورية أقل",
      title: "عن طريق خدمة المتعاملين عن بُعد",
      whatWasDone: "نجح فريق المركز في التواصل الاستباقي مع أصحاب الطلبات المتأخرة، وتوفير الاجتماعات الافتراضية لخدمتهم عن بُعد.",
      result: "انخفاض الزيارات الحضورية بنسبة 64.5%، وإنجاز المتعاملين معاملاتهم دون الحاجة إلى مراجعة المركز.",
      contributors: ["نوف العتيبي", "هديل الضلعان"],
      media: "story-remote-service",
      // النص من ملف «قصص النجاح وصورها» شريحة 13
      source: { slide: 13, note: "قصص النجاح وصورها" },
    },
    {
      id: "first-contact",
      kicker: "92.5%",
      kickerSuffix: "من الطلبات تُحل من أول تواصل",
      title: "رفع نسبة الحل من أول تواصل",
      whatWasDone: "نجح فريق المركز في رفع قدرة الخط الأول على إنهاء الطلبات عند أول تواصل دون تحويلها.",
      result: "حصول المتعاملين على حلول أسرع، بارتفاع نسبة الحل من أول تواصل من 80.5% إلى 92.5%.",
      contributors: ["نوف العتيبي", "هديل الضلعان"],
      media: "story-first-contact",
      // النص من ملف «قصص النجاح وصورها» شريحة 13
      source: { slide: 13, note: "قصص النجاح وصورها" },
    },
    {
      id: "rejected-requests",
      kicker: "533 ألف طلب",
      kickerSuffix: "إلكتروني مرفوض دُرست أسبابه",
      title: "تحليل الطلبات الإلكترونية المرفوضة",
      whatWasDone: "تحليل أسباب رفض الطلبات الإلكترونية وجذورها والتحديات التي تواجه المتعاملين، واقتراح حلول مع الإدارات المعنية.",
      result: "حلول استباقية ترفع قبول الطلبات، وتحد من تكرار الرفض، وتقلل جهد المتعاملين.",
      contributors: ["نوف الحبابي", "أمجاد العتيبي"],
      media: "story-rejected-requests",
      // النص من ملف «قصص النجاح وصورها» شريحة 13
      source: { slide: 13, note: "قصص النجاح وصورها" },
    },
  ],
  achievements: [],
};

export const pillars: PillarSummary[] = [growthPillar, enablementPillar, satisfactionPillar];

