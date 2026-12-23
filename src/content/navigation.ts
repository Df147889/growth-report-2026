/** فهرس الأقسام المتاحة في هذه المرحلة. أضف الركيزتين التاليتين هنا عند نشر فصولهما. */
export type NavIcon = "home" | "sector" | "layers" | "growth" | "enable" | "experience" | "map" | "chart" | "book" | "star";

export interface NavItem {
  id: string;
  label: string;
  icon: NavIcon;
  children?: { id: string; label: string; icon: NavIcon }[];
}

export const navItems: NavItem[] = [
  { id: "cover", label: "الرئيسية", icon: "home" },
  { id: "about", label: "قطاع النمو", icon: "sector" },
  { id: "pillars", label: "ركائز قطاع النمو", icon: "layers" },
  {
    id: "growth",
    label: "نموّ موجّه",
    icon: "growth",
    children: [
      { id: "growth-snapshot", label: "المشهد العام", icon: "map" },
      { id: "growth-indicators", label: "المؤشرات", icon: "chart" },
      { id: "growth-stories", label: "قصص النجاح", icon: "book" },
    ],
  },
  {
    id: "enablement",
    label: "تمكين فاعل",
    icon: "enable",
    children: [
      { id: "enablement-snapshot", label: "المشهد العام", icon: "map" },
      { id: "enablement-indicators", label: "المؤشرات", icon: "chart" },
      { id: "enablement-stories", label: "قصص النجاح", icon: "book" },
    ],
  },
  {
    id: "satisfaction",
    label: "تجربة متميزة",
    icon: "experience",
    children: [
      { id: "satisfaction-snapshot", label: "المشهد العام", icon: "map" },
      { id: "satisfaction-indicators", label: "المؤشرات", icon: "chart" },
      { id: "satisfaction-stories", label: "قصص النجاح", icon: "book" },
    ],
  },
  { id: "events", label: "لحظات نتشاركها", icon: "star" },
];
