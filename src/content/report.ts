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
      department: "التراخيص والتصاريح",
      contributors: ["عبدالعزيز الشمري", "تركي المطيري"],
      media: "story-gates-office",
      // الصياغة من ملف «صياغة قصص النجاح والمنجزات» شريحة 9
      source: { slide: 9 },
    },
    {
      id: "riyadh-arts",
      kicker: "استحداث مسار تسجيل للكيانات غير الربحية ذات الطبيعة الخاصة",
      title: "تسجيل جامعة الرياض للفنون",
      whatWasDone: "درس المركز متطلبات تسجيل الكيانات ذات الطبيعة الخاصة والتي تقع خارج نطاق نظام الجمعيات والمؤسسات الأهلية، وتم تطوير نموذج لربط السجل الموحد بسجلات الجهات المرخصة.",
      result: "سجّل المركز جامعة الرياض للفنون، وأعد فريق عمل المركز آلية لتسجيل الوحدات غير الربحية التابعة لكليات التميز.",
      department: "التراخيص والتصاريح",
      contributors: ["عبدالعزيز الشمري", "تركي المطيري"],
      media: "story-riyadh-arts",
      // الصياغة من ملف «صياغة قصص النجاح والمنجزات» شريحة 9
      source: { slide: 9 },
    },
    {
      id: "community-fund-models",
      kicker: "تصميم 3 نماذج نوعية للصناديق الأهلية",
      title: "تصميم نماذج مبتكرة للصناديق الأهلية",
      whatWasDone: "صمّم فريق المركز ثلاثة نماذج للصناديق الأهلية: صندوق للجهات الحكومية لدعم مبادراتها المجتمعية، وصندوق للقرى لتلبية احتياجات سكانها، وصندوق للأحياء لتعزيز التكافل بين سكانها.",
      result: "توسيع الخيارات المتاحة للراغبين في تأسيس الصناديق الأهلية، بما يتلاءم مع طبيعة الجهة الداعمة والنطاق الجغرافي المستهدف.",
      department: "تطوير الأعمال",
      contributors: ["حمد العقيلي", "مشاري المزروع"],
      media: "story-fund-models",
      // الصياغة من ملف «صياغة قصص النجاح والمنجزات» شريحة 9
      source: { slide: 9 },
    },
  ],
  achievements: [
    {
      id: "key-accounts",
      figure: "65 جهة من القطاع الخاص",
      title: "تأسيس خط أعمال لاستقطاب كبار العملاء",
      whatWasDone: "حصر فريق المركز 65 جهة من القطاع الخاص عبر التواصل المباشر وشبكة العلاقات، وصنّفها في قاعدة بيانات حسب القطاع.",
      result: "توفّر قاعدة بيانات جاهزة يُبنى عليها إطلاق خدمات إدارة علاقات كبار العملاء واستقطاب شراكاتهم مع القطاع غير الربحي.",
      department: "تمكين القطاع غير الربحي والخاص",
      contributors: ["بدر المقحم"],
      media: "story-key-accounts",
      // الصياغة من ملف «صياغة قصص النجاح والمنجزات» شريحة 10
      source: { slide: 10 },
    },
    {
      id: "workshops",
      figure: "6 ورش عمل تعريفية",
      title: "رفع جاهزية طلبات تأسيس الكيانات غير الربحية",
      whatWasDone: "نفّذ فريق المركز ست ورش عمل للتعريف بأنماط الكيانات غير الربحية ومتطلبات تأسيس كل نمط، مع معالجة الأخطاء المتكررة في الطلبات.",
      result: "تحسين جودة طلبات التأسيس الواردة، وتقليل الطلبات المعادة بسبب نقص المتطلبات أو اختيار نمط غير مناسب.",
      department: "التراخيص والتصاريح",
      contributors: ["بندر السويد", "عبدالله السعيد"],
      media: "story-workshops",
      // الصياغة من ملف «صياغة قصص النجاح والمنجزات» شريحة 10
      source: { slide: 10 },
    },
  ],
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
      "يسّر قطاع النمو إصدار التصاريح للبرامج والأنشطة، وطوّر أدوات الإشراف الفني لدعم الجهات المشرفة في أداء دورها، وأتاح حلولًا للتمويل والتشغيل تساعد المنظمات غير الربحية على تنفيذ برامجها واستمرارها.",
    // من ملف «طلبات تنفيذ الأنشطة» — شيت «ملخص البرامج والأنشطة 2026»
    headline: {
      value: 49168,
      display: "49,168",
      label: "برنامجًا ونشاطًا، نفّذتها 3,861 منظمة غير ربحية في 2026",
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
        { name: "جمعية أهلية", current: 48634, stats: [{ label: "عدد البرامج والأنشطة", value: 48634 }, { label: "عدد الكيانات المساهمة", value: 3774 }] },
        { name: "مؤسسة أهلية", current: 534, stats: [{ label: "عدد البرامج والأنشطة", value: 534 }, { label: "عدد الكيانات المساهمة", value: 87 }] },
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
        { iso: "SA-02", name: "مكة المكرمة", previous: null, current: null, total: 12666, stats: [{ label: "عدد البرامج والأنشطة", value: 12666 }, { label: "عدد الكيانات المساهمة", value: 886 }] },
        { iso: "SA-01", name: "الرياض", previous: null, current: null, total: 9346, stats: [{ label: "عدد البرامج والأنشطة", value: 9346 }, { label: "عدد الكيانات المساهمة", value: 782 }] },
        { iso: "SA-04", name: "الشرقية", previous: null, current: null, total: 5245, stats: [{ label: "عدد البرامج والأنشطة", value: 5245 }, { label: "عدد الكيانات المساهمة", value: 337 }] },
        { iso: "SA-14", name: "عسير", previous: null, current: null, total: 4319, stats: [{ label: "عدد البرامج والأنشطة", value: 4319 }, { label: "عدد الكيانات المساهمة", value: 351 }] },
        { iso: "SA-05", name: "القصيم", previous: null, current: null, total: 4293, stats: [{ label: "عدد البرامج والأنشطة", value: 4293 }, { label: "عدد الكيانات المساهمة", value: 374 }] },
        { iso: "SA-03", name: "المدينة المنورة", previous: null, current: null, total: 3147, stats: [{ label: "عدد البرامج والأنشطة", value: 3147 }, { label: "عدد الكيانات المساهمة", value: 237 }] },
        { iso: "SA-09", name: "جازان", previous: null, current: null, total: 2935, stats: [{ label: "عدد البرامج والأنشطة", value: 2935 }, { label: "عدد الكيانات المساهمة", value: 200 }] },
        { iso: "SA-06", name: "حائل", previous: null, current: null, total: 1993, stats: [{ label: "عدد البرامج والأنشطة", value: 1993 }, { label: "عدد الكيانات المساهمة", value: 206 }] },
        { iso: "SA-11", name: "الباحة", previous: null, current: null, total: 1392, stats: [{ label: "عدد البرامج والأنشطة", value: 1392 }, { label: "عدد الكيانات المساهمة", value: 112 }] },
        { iso: "SA-12", name: "الجوف", previous: null, current: null, total: 1318, stats: [{ label: "عدد البرامج والأنشطة", value: 1318 }, { label: "عدد الكيانات المساهمة", value: 113 }] },
        { iso: "SA-10", name: "نجران", previous: null, current: null, total: 915, stats: [{ label: "عدد البرامج والأنشطة", value: 915 }, { label: "عدد الكيانات المساهمة", value: 96 }] },
        { iso: "SA-07", name: "تبوك", previous: null, current: null, total: 909, stats: [{ label: "عدد البرامج والأنشطة", value: 909 }, { label: "عدد الكيانات المساهمة", value: 88 }] },
        { iso: "SA-08", name: "الحدود الشمالية", previous: null, current: null, total: 690, stats: [{ label: "عدد البرامج والأنشطة", value: 690 }, { label: "عدد الكيانات المساهمة", value: 79 }] },
      ],
    },
    categories: {
      title: "التوزيع حسب المجال",
      source: "المصدر: ملف طلبات تنفيذ الأنشطة", // نص واجهة
      years: ["2026"],
      highlight: ["الصحة", "التعليم والأبحاث", "الثقافة والترفيه", "البيئة"],
      // total = عدد البرامج والأنشطة. لم يُضف بعد: «تصنيف اساسي اخرى» (1 نشاط، 1 كيان) و«كيانات غير موجودة في بيانات الكيانات» (11 نشاطًا، 2 كيانان)
      items: [
        { name: "الثقافة والترفيه", counts: {}, total: 2575, stats: [{ label: "عدد الكيانات المساهمة", value: 194 }] },
        { name: "التعليم والأبحاث", counts: {}, total: 1091, stats: [{ label: "عدد الكيانات المساهمة", value: 189 }] },
        { name: "الصحة", counts: {}, total: 4289, stats: [{ label: "عدد الكيانات المساهمة", value: 367 }] },
        { name: "الخدمات الاجتماعية", counts: {}, total: 25174, stats: [{ label: "عدد الكيانات المساهمة", value: 1458 }] },
        { name: "البيئة", counts: {}, total: 1696, stats: [{ label: "عدد الكيانات المساهمة", value: 204 }] },
        { name: "التنمية والإسكان", counts: {}, total: 10370, stats: [{ label: "عدد الكيانات المساهمة", value: 836 }] },
        { name: "التأييد والمؤازرة", counts: {}, total: 513, stats: [{ label: "عدد الكيانات المساهمة", value: 75 }] },
        { name: "دعم العمل الخيري", counts: {}, total: 1074, stats: [{ label: "عدد الكيانات المساهمة", value: 132 }] },
        { name: "الدعوة والإرشاد والتعليم الديني وخدمة ضيوف الرحمن", counts: {}, total: 1948, stats: [{ label: "عدد الكيانات المساهمة", value: 307 }] },
        { name: "الروابط المهنية", counts: {}, total: 426, stats: [{ label: "عدد الكيانات المساهمة", value: 96 }] },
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
      id: "village-projects",
      kicker: "6 ملايين ريال تمويل خارجي",
      title: "استقطاب تمويل خارجي لتنفيذ مشاريع مبادرة القرى التنموية",
      whatWasDone: "نجح فريق المركز في الحصول على تمويل خارجي لمبادرة القرى التنموية، بعد عمل امتد على عدة مراحل شمل إعداد الدراسات التنموية وتقديمها، والتباحث مع صندوق دعم الجمعيات حتى إقرار التمويل.",
      result: "استقطاب 6 ملايين ريال من مصدر تمويل خارجي، موّلت خمسة مشاريع تنموية في القرى المستهدفة، ووسّعت قدرة المبادرة على التنفيذ.",
      department: "تطوير الأعمال",
      contributors: ["أمل حسن", "ماجد سعود"],
      media: "story-village-projects",
      // الصياغة من ملف «صياغة قصص النجاح والمنجزات» شريحة 13
      source: { slide: 13 },
    },
    {
      id: "jadara-incubator",
      kicker: "حاضنة جدارة بالشراكة مع مجلس الجمعيات الأهلية",
      title: "احتضان الجمعيات حديثة التأسيس ضمن رحلة التأسيس",
      whatWasDone: "نجح فريق المركز، بالشراكة مع مجلس الجمعيات الأهلية، في إدراج حاضنة جدارة ضمن رحلة التأسيس بالمركز، لتكون محطة لتطوير الجمعيات حديثة التأسيس وتأهيلها.",
      result: "رفع نضج الجمعيات حديثة التأسيس وجاهزيتها لممارسة أعمالها بكفاءة، عبر تأهيلها منذ مراحلها الأولى ضمن رحلة التأسيس بالمركز.",
      department: "تطوير الأعمال",
      contributors: ["دانة إبراهيم", "بدر منصور"],
      media: "story-jadara-incubator",
      // الصياغة من ملف «صياغة قصص النجاح والمنجزات» شريحة 13
      source: { slide: 13 },
    },
  ],
  achievements: [
    {
      id: "faster-approvals",
      figure: "3.68 يوم متوسط مدة التصريح",
      title: "تصاريح البرامج والأنشطة في أقل من نصف المدة المستهدفة",
      whatWasDone: "نجح فريق المركز في اختصار مدة الموافقة على البرامج والأنشطة، بالمتابعة المستمرة لطلبات المنظمات والتنسيق مع الوحدات الإشرافية.",
      result: "تمكين المنظمات من تنفيذ برامجها وأنشطتها في وقت أقصر، بمتوسط تصريح 3.68 يوم خلال النصف الأول من 2026.",
      department: "تمكين الوحدات الإشرافية",
      contributors: ["شهد ماجد", "عمر عادل"],
      media: "story-faster-approvals",
      // الصياغة من ملف «صياغة قصص النجاح والمنجزات» شريحة 14
      source: { slide: 14 },
    },
    {
      id: "new-supervisory-unit",
      figure: "وحدة إشرافية جديدة",
      kickerSuffix: "في رئاسة الشؤون الدينية",
      title: "توسيع نطاق الإشراف الفني على الجهات الحكومية",
      whatWasDone: "نجح فريق المركز في دراسة طلبات التأسيس وتقديم ورش تعريفية للجهات الحكومية الراغبة في إنشاء وحدات إشرافية.",
      result: "تأسيس وحدة إشرافية في رئاسة الشؤون الدينية بالمسجد الحرام والمسجد النبوي.",
      department: "تمكين الوحدات الإشرافية",
      contributors: ["جود صالح", "ياسر حمد"],
      media: "story-new-supervisory-unit",
      // الصياغة من ملف «صياغة قصص النجاح والمنجزات» شريحة 14
      source: { slide: 14 },
    },
    {
      id: "technical-assessment",
      figure: "معيار فني موحد",
      kickerSuffix: "بالشراكة مع الوحدات الإشرافية",
      title: "إطلاق خدمة التقييم الفني للمنظمات غير الربحية",
      whatWasDone: "نجح فريق المركز في بناء معيار موحد للأداء الفني بالتعاون مع الوحدات الإشرافية، وإطلاقه للخدمة عبر منصة المركز.",
      result: "تقييم المنظمات غير الربحية وفق معيار موحد، بما يتيح المقارنة بينها ومتابعة تطوّر أدائها.",
      department: "تمكين الوحدات الإشرافية",
      contributors: ["رغد فهد", "سلطان مشعل"],
      media: "story-technical-assessment",
      // الصياغة من ملف «صياغة قصص النجاح والمنجزات» شريحة 14
      source: { slide: 14 },
    },
  ],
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
      id: "key-clients-service",
      kicker: "3 خدمات جديدة",
      kickerSuffix: "لكبار العملاء",
      title: "تطوير خدمات لكبار العملاء",
      whatWasDone: "نجح فريق المركز في تصنيف كبار العملاء وفق معايير واضحة، وتصميم خدمات تلائم احتياجات كل فئة.",
      result: "حصول كبار العملاء على خدمة أسرع ومتابعة مباشرة عبر الزيارات التنفيذية والمسار السريع ومدير الحساب.",
      department: "تمكين القطاع غير الربحي والخاص",
      contributors: ["نوف عبدالرحمن", "مشاري خالد"],
      media: "story-key-clients-service",
      // الصياغة من ملف «صياغة قصص النجاح والمنجزات» شريحة 17
      source: { slide: 17 },
    },
    {
      id: "beneficiary-rank",
      kicker: "المركز الرابع",
      kickerSuffix: "حكوميًا في رضا المستفيد",
      title: "تحقيق المركز الرابع في منظور رضا المستفيد",
      whatWasDone: "نجح فريق المركز في معالجة فجوات التجربة الرقمية للمستفيدين ضمن تقييم هيئة الحكومة الرقمية لعام 2026.",
      result: "حصول المركز على المرتبة الرابعة بين الجهات الحكومية بنسبة 94.44% في منظور رضا المستفيد.",
      department: "تجربة المتعاملين",
      contributors: ["أريج سامي", "نايف علي"],
      media: "story-beneficiary-rank",
      // الصياغة من ملف «صياغة قصص النجاح والمنجزات» شريحة 17
      source: { slide: 17 },
    },
    {
      id: "satisfaction-automation",
      kicker: "85%",
      kickerSuffix: "رضا المستفيدين",
      title: "أتمتة قياس رضا المستفيدين",
      whatWasDone: "نجح فريق المركز في أتمتة قياس رضا المستفيدين من خدمات المنظمات غير الربحية، بدلًا من القياس اليدوي.",
      result: "قراءة مستمرة لرضا المستفيدين، بلغت 85% في النصف الأول من 2026 محققةً المستهدف.",
      department: "تجربة المتعاملين",
      contributors: ["حصة ناصر", "راكان سعد"],
      media: "story-satisfaction-automation",
      // الصياغة من ملف «صياغة قصص النجاح والمنجزات» شريحة 17
      source: { slide: 17 },
    },
    {
      id: "ai-complaints",
      kicker: "+ 25 ألف",
      kickerSuffix: "شكوى واستفسار",
      title: "تحليل الشكاوى والاستفسارات بالذكاء الاصطناعي",
      whatWasDone: "نجح فريق المركز في توظيف الذكاء الاصطناعي لتحليل أكثر من 25 ألف طلب بين شكوى واستفسار.",
      result: "تحديد 10 مشكلات متكررة لدى المستفيدين، وإعداد خطط تحسين لمعالجة أسبابها.",
      department: "تجربة المتعاملين",
      contributors: ["العنود فيصل", "زياد ماجد"],
      media: "story-ai-complaints",
      // الصياغة من ملف «صياغة قصص النجاح والمنجزات» شريحة 17
      source: { slide: 17 },
    },
  ],
  achievements: [
    {
      id: "fewer-visits",
      figure: "64.5%",
      kickerSuffix: "زيارات حضورية أقل",
      title: "عن طريق خدمة المتعاملين عن بُعد",
      whatWasDone: "نجح فريق المركز في التواصل الاستباقي مع أصحاب الطلبات المتأخرة، وتوفير الاجتماعات الافتراضية لخدمتهم عن بُعد.",
      result: "انخفاض الزيارات الحضورية بنسبة 64.5%، وإنجاز المتعاملين معاملاتهم دون الحاجة إلى مراجعة المركز.",
      department: "تجربة المتعاملين",
      contributors: ["مها سليمان", "عبدالعزيز راشد"],
      media: "story-fewer-visits",
      // الصياغة من ملف «صياغة قصص النجاح والمنجزات» شريحة 18
      source: { slide: 18 },
    },
    {
      id: "first-contact",
      figure: "92.5%",
      kickerSuffix: "من الطلبات تُحل من أول تواصل",
      title: "رفع نسبة الحل من أول تواصل",
      whatWasDone: "نجح فريق المركز في رفع قدرة الخط الأول على إنهاء الطلبات عند أول تواصل دون تحويلها.",
      result: "حصول المتعاملين على حلول أسرع، بارتفاع نسبة الحل من أول تواصل من 80.5% إلى 92.5%.",
      department: "تجربة المتعاملين",
      contributors: ["غادة محمد", "حمد عبدالله"],
      media: "story-first-contact",
      // الصياغة من ملف «صياغة قصص النجاح والمنجزات» شريحة 18
      source: { slide: 18 },
    },
    {
      id: "license-term",
      figure: "5 سنوات",
      kickerSuffix: "مدة الترخيص الجديدة",
      title: "تيسير إجراءات الترخيص للكيانات",
      whatWasDone: "نجح فريق المركز في تمديد مدة الترخيص إلى خمس سنوات، وتبسيط فتح المكاتب بالاكتفاء بموافقة مجلس إدارة الكيان.",
      result: "تخفيف الأعباء الإدارية على الكيانات، بتجديد أقل تكرارًا وفتح مكاتب دون موافقات إضافية.",
      department: "التراخيص والتصاريح",
      contributors: ["بشاير عمر", "فهد سالم"],
      media: "story-license-term",
      // الصياغة من ملف «صياغة قصص النجاح والمنجزات» شريحة 18
      source: { slide: 18 },
    },
  ],
};

export const pillars: PillarSummary[] = [growthPillar, enablementPillar, satisfactionPillar];

