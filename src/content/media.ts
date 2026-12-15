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
    src: "/images/temp/cover-ncnp-building.png",
    alt: "واجهة مبنى المركز الوطني لتنمية القطاع غير الربحي",
    fit: "cover",
    focus: "30% 45%",
    ratio: "16 / 9",
    temporary: true,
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
    slot: "افتتاحية ركيزة النمو والتوسع — قصّ تحريري عمودي، 1200×1500 بكسل",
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
    alt: "صورة ركيزة النمو والتوسع",
    fit: "cover",
    ratio: "1 / 1",
    slot: "بطاقة الركيزة في فاصل الركائز — 1200×1200 بكسل",
  },
  {
    id: "pillar-card-enablement",
    src: "/images/temp/cover-ncnp-building.png", // تجريبية
    temporary: true,
    focus: "45% 40%",
    alt: "صورة ركيزة التمكين والتطوير",
    fit: "cover",
    ratio: "1 / 1",
    slot: "بطاقة الركيزة في فاصل الركائز — 1200×1200 بكسل",
  },
  {
    id: "pillar-card-satisfaction",
    src: "/images/temp/pillar-growth-riyadh.jpg", // تجريبية
    temporary: true,
    focus: "75% 60%",
    alt: "صورة ركيزة الرضا والحماية",
    fit: "cover",
    ratio: "1 / 1",
    slot: "بطاقة الركيزة في فاصل الركائز — 1200×1200 بكسل",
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
    src: "/images/final/story-fund-models.webp",
    alt: "جدول معايير تحديد الصناديق الأهلية ذات الأولوية للبدء، ونماذج الصناديق الخمسة",
    fit: "contain", // وثيقة/مخطط: يُعرض كاملًا من دون قص
    ratio: "4 / 3",
    slot: "قصة نجاح — وثيقة أو مخطط يُعرض كاملًا داخل الإطار من دون قص (fit: contain)",
  },
  {
    id: "story-workshops",
    src: null,
    alt: "صورة لقصة ورش تعريف بالأنماط غير الربحية ومتطلبات تأسيسها",
    fit: "cover",
    focus: "50% 50%",
    ratio: "4 / 3",
    slot: "قصة نجاح — 1600×1600 بكسل، تُقص حول نقطة التركيز في البطاقة",
  },
  {
    id: "story-key-accounts",
    src: null,
    alt: "صورة لقصة خط أعمال لاستقطاب كبار العملاء من القطاع الخاص",
    fit: "cover",
    focus: "50% 50%",
    ratio: "4 / 3",
    slot: "قصة نجاح — 1600×1600 بكسل، تُقص حول نقطة التركيز في البطاقة",
  },
  {
    id: "story-village-projects",
    src: null,
    alt: "صورة لقصة تمويل خمسة مشاريع في القرى التنموية",
    fit: "cover",
    focus: "50% 50%",
    ratio: "4 / 3",
    slot: "قصة نجاح — 1600×1600 بكسل، تُقص حول نقطة التركيز في البطاقة",
  },
  {
    id: "story-jadara-incubator",
    src: null,
    alt: "صورة لقصة إتاحة التعريف بحاضنة جدارة",
    fit: "cover",
    focus: "50% 50%",
    ratio: "4 / 3",
    slot: "قصة نجاح — 1600×1600 بكسل، تُقص حول نقطة التركيز في البطاقة",
  },
  {
    id: "story-faster-approvals",
    src: null,
    alt: "صورة لقصة تسريع الموافقة على البرامج والأنشطة",
    fit: "cover",
    focus: "50% 50%",
    ratio: "4 / 3",
    slot: "قصة نجاح — 1600×1600 بكسل، تُقص حول نقطة التركيز في البطاقة",
  },
  {
    id: "story-new-supervisory-unit",
    src: null,
    alt: "صورة لقصة توسيع نطاق الإشراف الفني",
    fit: "cover",
    focus: "50% 50%",
    ratio: "4 / 3",
    slot: "قصة نجاح — 1600×1600 بكسل، تُقص حول نقطة التركيز في البطاقة",
  },
  {
    id: "story-technical-assessment",
    src: null,
    alt: "صورة لقصة إطلاق خدمة التقييم الفني",
    fit: "cover",
    focus: "50% 50%",
    ratio: "4 / 3",
    slot: "قصة نجاح — 1600×1600 بكسل، تُقص حول نقطة التركيز في البطاقة",
  },
  {
    id: "story-key-clients-service",
    src: null,
    alt: "صورة لقصة تطوير خدمة كبار العملاء",
    fit: "cover",
    focus: "50% 50%",
    ratio: "4 / 3",
    slot: "قصة نجاح — 1600×1600 بكسل، تُقص حول نقطة التركيز في البطاقة",
  },
  {
    id: "story-beneficiary-rank",
    src: null,
    alt: "صورة لقصة المركز الرابع في منظور رضا المستفيد",
    fit: "cover",
    focus: "50% 50%",
    ratio: "4 / 3",
    slot: "قصة نجاح — 1600×1600 بكسل، تُقص حول نقطة التركيز في البطاقة",
  },
  {
    id: "story-satisfaction-automation",
    src: null,
    alt: "صورة لقصة أتمتة قياس رضا المستفيدين",
    fit: "cover",
    focus: "50% 50%",
    ratio: "4 / 3",
    slot: "قصة نجاح — 1600×1600 بكسل، تُقص حول نقطة التركيز في البطاقة",
  },
  {
    id: "story-ai-complaints",
    src: null,
    alt: "صورة لقصة تحليل الشكاوى والاستفسارات بالذكاء الاصطناعي",
    fit: "cover",
    focus: "50% 50%",
    ratio: "4 / 3",
    slot: "قصة نجاح — 1600×1600 بكسل، تُقص حول نقطة التركيز في البطاقة",
  },
  {
    id: "story-fewer-visits",
    src: null,
    alt: "صورة لقصة خفض الزيارات الحضورية",
    fit: "cover",
    focus: "50% 50%",
    ratio: "4 / 3",
    slot: "قصة نجاح — 1600×1600 بكسل، تُقص حول نقطة التركيز في البطاقة",
  },
  {
    id: "story-first-contact",
    src: null,
    alt: "صورة لقصة رفع نسبة الحل من أول تواصل",
    fit: "cover",
    focus: "50% 50%",
    ratio: "4 / 3",
    slot: "قصة نجاح — 1600×1600 بكسل، تُقص حول نقطة التركيز في البطاقة",
  },
  {
    id: "story-license-term",
    src: null,
    alt: "صورة لقصة تمديد مدة الترخيص وتيسير فتح المكاتب",
    fit: "cover",
    focus: "50% 50%",
    ratio: "4 / 3",
    slot: "قصة نجاح — 1600×1600 بكسل، تُقص حول نقطة التركيز في البطاقة",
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
 * "عبدالعزيز الشمري": "/images/final/people/abdulaziz-alshammari.jpg",
 * الاسم بلا صورة يظهر بأيقونة شخص في مكان الصورة.
 */
const peoplePhotos: Record<string, string> = {
  "عبدالعزيز الشمري": "/images/final/people/abdulaziz-alshammari.jpg",
  "تركي المطيري": "/images/final/people/turki-almutairi.jpg",
  "بدر المقحم": "/images/final/people/badr-almuqhim.jpg",
};

export function personPhoto(name: string): string | null {
  const src = peoplePhotos[name];
  return src ? asset(src) : null;
}
