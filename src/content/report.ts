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
    "يعنى قطاع النمو في المركز الوطني لتنمية القطاع غير الربحي بتوسيع قاعدة المنظمات والصناديق غير الربحية، ورفع قدرتها على أداء دورها والاستمرار، وتحسين تجربة المتعاملين والمستفيدين من خدماتها.",
  role:
    "ويوجّه القطاع جهود التأسيس والتسجيل نحو المناطق والتخصصات ذات الأولوية التنموية، ويمكّن المنظمات والجهات الحكومية المشرفة عليها من خلال تطوير القدرات والإشراف الفني وتيسير التصاريح. كما يطوّر خدمات ومنتجات ونماذج أعمال، ويعمل مع الشركاء على إتاحة فرص التمويل، ويستفيد من قياس الرضا ومتابعة الشكاوى والاستفسارات لتحسين الخدمات. وتتكامل هذه الجهود لتعزيز استدامة المنظمات، وتوسيع أثرها في المجتمع، ودعم مساهمة القطاع غير الربحي في الاقتصاد الوطني.",
  departmentsHeading: "إدارات القطاع",
  audienceHeading: "من يخدمهم القطاع",
  audiences: [
    { id: "npo", name: "المنظمات غير الربحية", detail: "الجمعيات والمؤسسات والصناديق", icon: "handshake" },
    { id: "gov", name: "الجهات الحكومية", detail: "الوحدات الإشرافية والجهات الشريكة", icon: "bank" },
    { id: "society", name: "المجتمع", detail: "المستفيدون في المدن والقرى والمحافظات", icon: "team" },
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
    "يوجّه قطاع النمو تأسيس المنظمات والصناديق نحو المناطق والتخصصات ذات الأولوية، ويطوّر قدرات المنظمات والجهات المشرفة عليها، ويعمل على تحسين تجربة المتعاملين والمستفيدين. وتنتظم هذه الجهود من خلال ثلاث ركائز رئيسية.",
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
  question: "كيف وسّع قطاع النمو قاعدة المنظمات والصناديق غير الربحية؟",
  definition:
    "نوسّع حضور المنظمات والصناديق غير الربحية بتوجيه تأسيسها نحو المناطق والتخصصات ذات الأولوية، لتصل الخدمات إلى المجتمعات التي تحتاج إليها.",
  available: true,
  media: "pillar-card-growth",
  opener: {
    media: "pillar-growth",
    headline: { indicatorId: "npo-growth" },
  },
  snapshot: {
    kicker: "المشهد العام", // يظهر في الفهرس الجانبي فقط
    intro:
      "وجّه قطاع النمو تأسيس المنظمات والصناديق غير الربحية نحو المناطق والتخصصات ذات الأولوية، ووسّع خيارات التأسيس وطوّر مسارات تسجيل الكيانات ذات الطبيعة الخاصة.",
    // الرقم الرئيسي من تقرير الترخيص، مستقل عن مجاميع الرسوم أدناه
    headline: {
      value: 8356,
      display: "8,356",
      label: "كيانًا غير ربحي مرخّصًا خلال العام 2026",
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
      // رصيد 2025 (7,087) مقابل رصيد 2026 التراكمي (8,389) = رصيد 2025 + إضافات 2026 (1,302)
      items: [
        { name: "جمعية أهلية", previous: 5564, added: 852, current: 6416 },
        { name: "صندوق عائلي", previous: 945, added: 332, current: 1277 },
        { name: "مؤسسة أهلية", previous: 578, added: 118, current: 696 },
        { name: "صندوق أهلي", previous: 21, added: 5, current: 26 },
      ],
    },
    // طريقة الحساب: إضافات 2026 في المنطقة ÷ رصيد المنطقة في 2025 × 100
    regionGrowth: {
      title: "نمو رصيد الكيانات حسب المنطقة",
      legendTitle: "نسبة النمو", // نص واجهة
      note: "نسبة النمو مقارنة برصيد الكيانات في 2025.",
      source: "المصدر: ملف بيانات الكيانات", // نص واجهة
      pickLabel: "اختر المنطقة", // نص واجهة
      previousYear: "2025",
      currentYear: "2026",
      // من ملف بيانات الكيانات: previous = رصيد 2025، current = رصيد 2026 التراكمي (2025 + إضافات 2026)
      items: [
        { iso: "SA-12", name: "الجوف", growth: { value: 25.95, display: "+25.95%" }, previous: 185, current: 233 },
        { iso: "SA-08", name: "الحدود الشمالية", growth: { value: 25.58, display: "+25.58%" }, previous: 129, current: 162 },
        { iso: "SA-14", name: "عسير", growth: { value: 21.14, display: "+21.14%" }, previous: 563, current: 682 },
        { iso: "SA-02", name: "مكة المكرمة", growth: { value: 20.23, display: "+20.23%" }, previous: 1374, current: 1652 },
        { iso: "SA-05", name: "القصيم", growth: { value: 19.77, display: "+19.77%" }, previous: 698, current: 836 },
        { iso: "SA-09", name: "جازان", growth: { value: 19.2, display: "+19.20%" }, previous: 323, current: 385 },
        { iso: "SA-01", name: "الرياض", growth: { value: 18.19, display: "+18.19%" }, previous: 1891, current: 2235 },
        { iso: "SA-04", name: "الشرقية", growth: { value: 17.84, display: "+17.84%" }, previous: 611, current: 720 },
        { iso: "SA-03", name: "المدينة المنورة", growth: { value: 16.59, display: "+16.59%" }, previous: 428, current: 499 },
        { iso: "SA-11", name: "الباحة", growth: { value: 15.92, display: "+15.92%" }, previous: 201, current: 233 },
        { iso: "SA-10", name: "نجران", growth: { value: 14.89, display: "+14.89%" }, previous: 141, current: 162 },
        { iso: "SA-07", name: "تبوك", growth: { value: 10.49, display: "+10.49%" }, previous: 143, current: 158 },
        { iso: "SA-06", name: "حائل", growth: { value: 8.0, display: "+8.00%" }, previous: 400, current: 432 },
      ],
    },
    categories: {
      title: "التوزيع حسب تصنيف الكيان",
      note: "النسب من الكيانات التي لديها تصنيف رئيسي، بحسب سنة الإنشاء المسجّلة.",
      source: "المصدر: ملف بيانات الكيانات", // نص واجهة
      years: ["2025", "2026"],
      items: [
        { name: "الخدمات الاجتماعية", shares: { "2025": { value: 26.58, display: "26.58%" }, "2026": { value: 24.05, display: "24.05%" } }, counts: { "2025": 1627, "2026": 233 } },
        { name: "البيئة", shares: { "2025": { value: 4.8, display: "4.80%" }, "2026": { value: 13.11, display: "13.11%" } }, counts: { "2025": 294, "2026": 127 } },
        {
          name: "الدعوة والإرشاد والتعليم الديني وخدمة ضيوف الرحمن",
          shares: { "2025": { value: 18.37, display: "18.37%" }, "2026": { value: 11.66, display: "11.66%" } }, counts: { "2025": 1124, "2026": 113 },
        },
        { name: "الصحة", shares: { "2025": { value: 7.35, display: "7.35%" }, "2026": { value: 11.15, display: "11.15%" } }, counts: { "2025": 450, "2026": 108 } },
        { name: "التعليم والأبحاث", shares: { "2025": { value: 6.08, display: "6.08%" }, "2026": { value: 9.29, display: "9.29%" } }, counts: { "2025": 372, "2026": 90 } },
        { name: "التنمية والإسكان", shares: { "2025": { value: 18.99, display: "18.99%" }, "2026": { value: 8.98, display: "8.98%" } }, counts: { "2025": 1162, "2026": 87 } },
        { name: "الثقافة والترفيه", shares: { "2025": { value: 5.51, display: "5.51%" }, "2026": { value: 8.98, display: "8.98%" } }, counts: { "2025": 337, "2026": 87 } },
        { name: "دعم العمل الخيري", shares: { "2025": { value: 7.25, display: "7.25%" }, "2026": { value: 6.81, display: "6.81%" } }, counts: { "2025": 444, "2026": 66 } },
        { name: "الروابط المهنية", shares: { "2025": { value: 3.3, display: "3.30%" }, "2026": { value: 3.92, display: "3.92%" } }, counts: { "2025": 202, "2026": 38 } },
        { name: "التأييد والمؤازرة", shares: { "2025": { value: 1.72, display: "1.72%" }, "2026": { value: 2.06, display: "2.06%" } }, counts: { "2025": 105, "2026": 20 } },
      ],
    },
  },
  indicators: {
    heading: "كيف توسّعت قاعدة المنظمات والصناديق غير الربحية؟",
    intro:
      "يعمل قطاع النمو من خلال ركيزة النمو والتوسع على توسيع قاعدة المنظمات والصناديق غير الربحية من خلال:",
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
    stakeholders: ["المجتمع"],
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
      contributors: ["محمد خالد", "نورة علي"],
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
      contributors: ["سارة أحمد", "عبدالله فهد"],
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
      contributors: ["ريم سعد", "خالد ناصر"],
      media: "story-fund-models",
      // الصياغة من ملف «صياغة قصص النجاح والمنجزات» شريحة 9
      source: { slide: 9 },
    },
  ],
  achievements: [
    {
      id: "workshops",
      figure: "6 ورش عمل تعريفية",
      title: "رفع جاهزية طلبات تأسيس الكيانات غير الربحية",
      whatWasDone: "نفّذ فريق المركز ست ورش عمل للتعريف بأنماط الكيانات غير الربحية ومتطلبات تأسيس كل نمط، مع معالجة الأخطاء المتكررة في الطلبات.",
      result: "تحسين جودة طلبات التأسيس الواردة، وتقليل الطلبات المعادة بسبب نقص المتطلبات أو اختيار نمط غير مناسب.",
      department: "التراخيص والتصاريح",
      contributors: ["هند عبدالعزيز", "فيصل عمر"],
      media: "story-workshops",
      // الصياغة من ملف «صياغة قصص النجاح والمنجزات» شريحة 10
      source: { slide: 10 },
    },
    {
      id: "key-accounts",
      figure: "65 جهة من القطاع الخاص",
      title: "تأسيس خط أعمال لاستقطاب كبار العملاء",
      whatWasDone: "حصر فريق المركز 65 جهة من القطاع الخاص عبر التواصل المباشر وشبكة العلاقات، وصنّفها في قاعدة بيانات حسب القطاع.",
      result: "توفّر قاعدة بيانات جاهزة يُبنى عليها إطلاق خدمات إدارة علاقات كبار العملاء واستقطاب شراكاتهم مع القطاع غير الربحي.",
      department: "تمكين القطاع غير الربحي والخاص",
      contributors: ["لمى يوسف", "تركي سلمان"],
      media: "story-key-accounts",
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
    "نمكّن المنظمات غير الربحية من تنفيذ برامجها والاستمرار عبر تطوير قدراتها وإتاحة حلول للتمويل والتشغيل، وندعم الجهات المشرفة عليها في أداء دورها الإشرافي.",
  available: true,
  media: "pillar-card-enablement",
  opener: { media: "pillar-card-enablement", headline: { indicatorId: "permit-time" } },
  indicators: {
    heading: "ما الذي تحقق في تمكين المنظمات وتطوير خدماتها؟",
    intro:
      "يعمل قطاع النمو من خلال ركيزة التمكين والتطوير على تعزيز قدرات المنظمات غير الربحية والجهات المشرفة عليها عبر:",
    bullets: [
      { lead: "تطوير قدرات المنظمات", rest: " على تنفيذ برامجها، وتيسير إصدار التصاريح لها." },
      { lead: "تمكين الجهات المشرفة", rest: " من أداء دورها وتطوير أدوات الإشراف الفني." },
      { lead: "تطوير خدمات ومنتجات ونماذج أعمال", rest: " تدعم استدامة المنظمات." },
    ],
    stakeholders: ["المنظمات غير الربحية", "الجهات الحكومية"],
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
    stakeholders: ["المنظمات غير الربحية", "الجهات الحكومية", "المجتمع"],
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

