/** فهرس الأقسام المتاحة في هذه المرحلة. أضف الركيزتين التاليتين هنا عند نشر فصولهما. */
export type NavIcon = "home" | "sector" | "layers" | "growth" | "map" | "chart" | "book" | "star";

export interface NavItem {
  id: string;
  label: string;
  icon: NavIcon;
  children?: { id: string; label: string; icon: NavIcon }[];
}

export const navItems: NavItem[] = [
  { id: "cover", label: "الغلاف", icon: "home" },
  { id: "about", label: "قطاع النمو", icon: "sector" },
  { id: "pillars", label: "ركائز قطاع النمو", icon: "layers" },
  {
    id: "growth",
    label: "النمو والتوسع",
    icon: "growth",
    children: [
      { id: "growth-snapshot", label: "المشهد العام", icon: "map" },
      { id: "growth-indicators", label: "المؤشرات", icon: "chart" },
      { id: "growth-stories", label: "قصص النجاح", icon: "book" },
      { id: "growth-achievements", label: "أبرز المنجزات", icon: "star" },
    ],
  },
];
