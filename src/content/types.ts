/**
 * أنواع بيانات التقرير. المكوّنات تقرأ من هذه البنية فقط،
 * فإضافة الركيزتين الثانية والثالثة تكون بتعبئة كائن Pillar جديد من دون تعديل المكوّنات.
 */

/** مرجع الصورة أو الفيديو في سجل الوسائط src/content/media.ts */
export type MediaId = string;

export type MediaFit = "cover" | "contain";

export interface MediaItem {
  id: MediaId;
  /** image (افتراضي) أو video. */
  kind?: "image" | "video";
  /** مسار الملف داخل public. اتركه null لإظهار عنصر نائب منسجم مع الهوية. */
  src: string | null;
  /** للفيديو: صورة تظهر قبل التشغيل وعند تفضيل تقليل الحركة. */
  poster?: string | null;
  alt: string;
  /** cover = قصّ لملء الإطار، contain = عرض الصورة كاملة (للوثائق ولقطات الشاشة). */
  fit: MediaFit;
  /** نقطة التركيز عند القص، بصيغة CSS object-position مثل "50% 30%". */
  focus?: string;
  /** نسبة الإطار المقترحة، مثل "16 / 9". */
  ratio: string;
  /** صورة مؤقتة غير معتمدة: تُعلَّم في الواجهة ولا تُعد توثيقًا للمنجز. */
  temporary?: boolean;
  /** وصف موضع الصورة لمن يستبدلها. */
  slot: string;
}

/** طبيعة الرقم: تراكمي حتى تاريخ، أو خاص بفترة. */
export type Period =
  | { kind: "cumulative"; label: string }
  | { kind: "period"; label: string };

export interface Source {
  /** رقم الشريحة في ملف التقرير (pptx). */
  slide: number;
  note?: string;
}

export interface YearComparison {
  id: string;
  label: string;
  current: { year: string; value: number; display: string };
  previous: { year: string; value: number; display: string };
  unit: "count" | "percent";
  period: Period;
  source: Source;
}

export interface Indicator {
  id: string;
  label: string;
  /** تكملة للاسم بخط عادي وأصغر تحت العنوان العريض. */
  labelNote?: string;
  value: number;
  display: string;
  unit: "count" | "percent";
  /** null عندما لا يتوفر مستهدف معتمد في التقرير (لا يُعرض شريط المقارنة). */
  target: { value: number; display: string } | null;
  /** الانحراف عن المستهدف كما ورد في التقرير. */
  reportedDeviation?: string;
  /** نسبة اختلاف تُعرض كما كُتبت (مثل "00%") حين لا يتوفر الرقم بعد، مع اتجاه السهم. */
  deviationDisplay?: { text: string; dir: "up" | "down" | "same" };
  /** ملاحظة قصيرة تحت الأرقام (مثل الطلبات تحت الإجراء). */
  note?: string;
  period: Period;
  source: Source;
}

export interface Story {
  id: string;
  /** العنوان العريض كما في الشريحة (مثل «مقر إقليمي»). */
  kicker: string;
  /** عنوان مختصر يظهر في قائمة القصص الجانبية بدل العنوان الكامل. */
  indexLabel?: string;
  /** إضافة صغيرة بجانب العنوان العريض (مثل «في الرياض»). */
  kickerSuffix?: string;
  /** رقم كبير في سطر مستقل قبل العنوان (مثل «95%»). */
  kickerLead?: string;
  /** كلمة صغيرة بجانب الرقم الكبير (مثل «معاملة»). */
  kickerLeadUnit?: string;
  title: string;
  whatWasDone: string;
  result: string;
  /** جزء من النتيجة يظهر بخط عريض وحده (وبقية النتيجة بخط عادي). */
  emphasis?: string;
  /** قائمة نقطية تظهر بعد النص (مثل أسماء الصناديق). */
  list?: string[];
  department?: string;
  /** المساهمون في هذا النجاح (أسماء مؤقتة حتى تصل الأسماء الفعلية). */
  contributors?: string[];
  /** صورة القصة. بدونها يظهر الرقم أو العنوان العريض (figure) مكانها. */
  media?: MediaId;
  figure?: string;
  source: Source;
}

export interface Achievement {
  id: string;
  figure: string;
  /** السطر الثاني من العنوان العريض (مثل «في رئاسة الشؤون الدينية»). */
  kickerSuffix?: string;
  title: string;
  whatWasDone: string;
  result: string;
  /** جزء من النتيجة يظهر بخط عريض وحده (وبقية النتيجة بخط عادي). */
  emphasis?: string;
  /** قائمة نقطية تظهر بعد النص (مثل أسماء الصناديق). */
  list?: string[];
  department?: string;
  /** المساهمون في هذا النجاح (أسماء مؤقتة حتى تصل الأسماء الفعلية). */
  contributors?: string[];
  media?: MediaId;
  source: Source;
}

export interface RegionDatum {
  iso: string;
  name: string;
  /** قيمة السنة الحالية. */
  count: number;
  /** قيمة السنة الماضية. null = غير متوفرة بعد (يظهر «بانتظار البيانات» ولا يُرسم سهم). */
  previous: number | null;
  /** صورة المنطقة في التلميح. */
  media: MediaId;
}

export interface RegionDataset {
  id: string;
  title: string;
  entityType: string;
  period: Period;
  currentYear: string;
  previousYear: string;
  total: number;
  regions: RegionDatum[];
  source: Source;
  /** خطوات القراءة المصاحبة للخريطة المثبتة. highlight = رموز ISO المراد إبرازها. */
  steps: { id: string; text: string; highlight: string[] }[];
}

/** قيمة معنونة تُعرض كما هي في التلميح أو البطاقة (مثل «عدد المنظمات: 886»). */
export interface Stat {
  label: string;
  value: number;
  /** نص القيمة كما يُعرض (مثل «92%») بدل تنسيق الرقم. */
  display?: string;
}

/** نسبة جاهزة للعرض كما وردت في البيانات (مثل "+25.95%"). */
export interface Percent {
  value: number;
  display: string;
}

/** الرسم الأول: أعداد المنظمات حسب النوع في كل سنة (دائرتان). */
export interface EntityTypeGrowth {
  title: string;
  description?: string;
  source: string;
  previousYear: string;
  currentYear: string;
  /** تسمية المجموع في وسط كل دائرة. */
  totalLabel: string;
  /** تسمية الإضافات في تفاصيل الرسم. */
  addedLabel: string;
  /** عبارة النمو بجانب دائرة السنة الحالية. */
  growthNote?: string;
  /** previous = رصيد 2025، current = رصيد 2026 التراكمي، added = إضافات 2026. */
  /** current = كل السنوات (على الدائرة)؛ yearly = عدد كل سنة (في التلميح) */
  /** growth = نسبة الزيادة كما وردت في جدول المصدر (تُعرض كما هي بدل حسابها) */
  /** stats = بيانات تُعرض في التلميح بدل الإجمالي وعدد السنة ونسبة النمو (مثل ركيزة التمكين) */
  items: { name: string; previous?: number; added?: number; current: number; yearly?: Record<string, number>; growth?: string; stats?: Stat[] }[];
}

/** الخريطة: نسبة نمو رصيد المنظمات في كل منطقة. */
export interface RegionGrowth {
  title: string;
  /** عنوان مفتاح الألوان. */
  legendTitle: string;
  note: string;
  source: string;
  /** نص قائمة اختيار المنطقة على الجوال. */
  pickLabel: string;
  previousYear: string;
  currentYear: string;
  /** previous/current: عدد المنظمات في المنطقة لكل سنة. null = غير متوفر (لا يُعرض). */
  /** total: عدد كل السنوات، ويظهر على المنطقة */
  /** stats = بيانات التلميح بدل الإجمالي وعدد السنة ونسبة النمو؛ ويُلوَّن بـ total عند غياب growth */
  items: { iso: string; name: string; growth?: Percent; previous: number | null; current: number | null; total?: number; stats?: Stat[] }[];
}

/** الرسم الأخير: نسب التصنيفات الرئيسية للسنتين معًا (والعدد في التلميح). */
export interface CategoryShares {
  title: string;
  note?: string;
  source: string;
  years: string[];
  /** تصنيفات تُميَّز بلون في البطاقات */
  highlight?: string[];
  /** total = عدد كل السنوات، ويظهر على البطاقة؛ counts = أعداد كل سنة عند المرور */
  /** growth = نسبة الزيادة كما في جدول المصدر (تُعرض كما هي بدل حسابها) */
  /** stats = بيانات تحت العدد بدل عدد السنة ونسبة الزيادة */
  /** display = نص يُعرض بدل العدد (مثل «92%» لنسبة الرضا)، وحينها لا يظهر سطر السنة تحته */
  items: { name: string; counts: Record<string, number>; total: number; growth?: string; stats?: Stat[]; display?: string }[];
  /** بند خارج التصنيفات (الصناديق الأهلية) يُعرض في شريط أسفل البطاقات */
  extra?: { name: string; counts: Record<string, number>; total: number; growth?: string; stats?: Stat[] };
}

/** «المشهد العام» الخاص بكل ركيزة: يُعرض في بداية فصلها. */
/** مؤشر ربعي خلال السنة: بطاقات صغيرة ثم خط يربط نتائج الأرباع، مع خط المستهدف. */
export interface QuarterTrend {
  title: string;
  description?: string;
  source?: string;
  /** النسبة المحققة: رقم كبير أعلى البطاقة مثل رقم بطاقة الخريطة */
  headline: { value: number; display: string; decimals?: number };
  target?: { value: number; label: string };
  points: { label: string; value: number; display: string }[];
  /** سنة الأرباع، تُكتب أعلى الرسم */
  year?: string;
  /** حدود المحور الرأسي (بالنسبة المئوية) */
  yMin: number;
  yMax: number;
}

/** نسب الرضا حسب الخدمة: إجمالي كبير ثم عمود أفقي لكل خدمة */
export interface ServiceSatisfaction {
  title: string;
  description?: string;
  total: { value: number; display: string; label: string };
  items: { name: string; value: number; display: string }[];
}

export interface PillarSnapshot {
  /** اسم القسم في الفهرس الجانبي فقط. */
  kicker: string;
  heading?: string;
  intro: string;
  headline?: { value: number; display: string; label: string; period: Period; source?: string };
  entityTypes?: EntityTypeGrowth;
  /** الجهات المشرفة (شعارات فقط، والاسم نص بديل للشعار). */
  supervisors?: { title: string; source?: string; note?: string; items: { name: string; logo: string; count?: string }[] };
  /** يحل محل «التوزيع حسب نوع المنظمة» في البطاقة الوسطى */
  trend?: QuarterTrend;
  /** رضا المتعاملين حسب الخدمة: البطاقة الأولى بدل التوزيع حسب النوع */
  services?: ServiceSatisfaction;
  regionGrowth?: RegionGrowth;
  categories?: CategoryShares;
  map?: RegionDataset;
  comparisons?: YearComparison[];
  distribution?: {
    title: string;
    period: Period;
    items: { name: string; count: number }[];
    source: Source;
  };
}

export interface PillarSummary {
  id: string;
  number: string;
  name: string;
  question: string;
  /** التعريف الموجز من شريحة «ركائز قطاع النمو». */
  definition: string;
  /** هل فصل الركيزة منشور في هذه المرحلة؟ */
  available: boolean;
  /** صورة البطاقة في فاصل الركائز. */
  media: MediaId;
}

export interface Pillar extends PillarSummary {
  opener: {
    media: MediaId;
    headline: { indicatorId: string };
  };
  /** «المشهد العام»: اختياري حتى تصل بياناته (الركيزتان الثانية والثالثة). */
  snapshot?: PillarSnapshot;
  indicators: {
    heading: string;
    intro: string;
    bullets: { lead: string; rest: string }[];
    stakeholders: string[];
    departments: string[];
    items: Indicator[];
  };
  stories: Story[];
  achievements: Achievement[];
}

export interface Department {
  id: string;
  name: string;
  role: string;
  icon: "license" | "enable" | "experience" | "business" | "shield";
  /** الركائز التي تظهر فيها الإدارة ضمن «الإدارات المساهمة» في التقرير. */
  pillars: string[];
}
