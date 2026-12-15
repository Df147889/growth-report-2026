import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
};

export const IconTeam = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="7" r="2.6" />
    <circle cx="5.5" cy="9" r="2" />
    <circle cx="18.5" cy="9" r="2" />
    <path d="M7.5 20v-3.2a4.5 4.5 0 0 1 9 0V20M2.5 19v-2a3 3 0 0 1 4-2.8M21.5 19v-2a3 3 0 0 0-4-2.8" />
  </svg>
);

export const IconHandshake = (p: P) => (
  <svg {...base} {...p}>
    <path d="M2.5 11.5 6 8l3 1 3-2 3.5 1 3 1.5 3-.5M2.5 11.5l4.5 4.5M21.5 9.5 17 15" />
    <path d="m9 13.5 2.2 2.2a1.4 1.4 0 0 0 2 0l.3-.3M11 11.5l3.2 3.2a1.4 1.4 0 0 0 2-2L13 9.5M7 16l1.5 1.5a1.4 1.4 0 0 0 2-2" />
  </svg>
);

export const IconBank = (p: P) => (
  <svg {...base} {...p}>
    <path d="M3 9.5 12 4l9 5.5M4.5 9.5h15M6 10v7M10 10v7M14 10v7M18 10v7M3.5 20h17M4.5 17.5h15" />
  </svg>
);

export const IconArrowLeft = (p: P) => (
  <svg {...base} {...p}>
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
);

export const IconArrowRight = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const IconArrowDown = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 5v14M6 13l6 6 6-6" />
  </svg>
);

export const IconDownload = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
  </svg>
);

export const IconClose = (p: P) => (
  <svg {...base} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const IconPlus = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const IconMenu = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 7h16M4 12h16M4 17h10" />
  </svg>
);

export const IconTable = (p: P) => (
  <svg {...base} {...p}>
    <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
    <path d="M3.5 9.5h17M3.5 14.5h17M10 9.5v10" />
  </svg>
);

export const IconImage = (p: P) => (
  <svg {...base} {...p}>
    <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
    <circle cx="9" cy="10" r="1.8" />
    <path d="m4 18 5.5-5 4 3.5 2.5-2 4 3.5" />
  </svg>
);

export const IconCheck = (p: P) => (
  <svg {...base} {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

export const IconTrendDown = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 7l6 6 4-4 6 6M20 10v5h-5" />
  </svg>
);

export const audienceIcons = {
  team: IconTeam,
  handshake: IconHandshake,
  bank: IconBank,
} as const;

export const IconPlay = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M10 8.5v7l5.5-3.5z" />
  </svg>
);

export const IconPin = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
    <circle cx="12" cy="10" r="2.4" />
  </svg>
);

export const IconArrowUp = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 19V5M6 11l6-6 6 6" />
  </svg>
);

export const IconArrowUpLeft = (p: P) => (
  <svg {...base} {...p}>
    <path d="M17 17 7 7M7 15V7h8" />
  </svg>
);

/* أيقونات الإدارات */
export const IconLicense = (p: P) => (
  <svg {...base} {...p}>
    <path d="M7 3.5h7l4 4V19a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 19V5a1.5 1.5 0 0 1 1-1.5z" />
    <path d="M14 3.5V8h4M9 13l2 2 4-4" />
  </svg>
);
export const IconEnable = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 20V9M8 13l4-4 4 4" />
    <path d="M5 20h14M7 6.5a5 5 0 0 1 10 0" />
  </svg>
);
export const IconExperience = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4.5 6.5A2 2 0 0 1 6.5 4.5h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H11l-4 3.5v-3.5h-.5a2 2 0 0 1-2-2z" />
    <path d="M9 10.5h.01M15 10.5h.01M9.5 13a3.5 3.5 0 0 0 5 0" />
  </svg>
);
export const IconBusiness = (p: P) => (
  <svg {...base} {...p}>
    <rect x="3.5" y="7.5" width="17" height="12" rx="2" />
    <path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3.5 12.5h17M12 11.5v2" />
  </svg>
);
export const IconShield = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 3.5 19 6v5.5c0 4.2-3 7.6-7 9-4-1.4-7-4.8-7-9V6z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);

export const departmentIcons = {
  license: IconLicense,
  enable: IconEnable,
  experience: IconExperience,
  business: IconBusiness,
  shield: IconShield,
} as const;

export const IconGrowth = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 19.5h16M6.5 16l4-4.5 3 2.5 5-6M15 8h3.5v3.5" />
  </svg>
);

export const IconBook = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 6.5C10.5 5 8 4.5 4.5 4.5v13c3.5 0 6 .5 7.5 2 1.5-1.5 4-2 7.5-2v-13C16 4.5 13.5 5 12 6.5zM12 6.5v13" />
  </svg>
);

export const IconHome = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z" />
  </svg>
);

export const IconLayers = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 4 3.5 8.5 12 13l8.5-4.5zM3.5 12.5 12 17l8.5-4.5M3.5 16.5 12 21l8.5-4.5" />
  </svg>
);

export const IconSector = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 3.5v6M12 14.5v6M4.5 7.5l5 3M14.5 13.5l5 3M4.5 16.5l5-3M14.5 10.5l5-3" />
  </svg>
);

export const IconChart = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 20V11M10 20V5M15 20v-7M20 20v-4" />
  </svg>
);

export const IconStar = (p: P) => (
  <svg {...base} {...p}>
    <path d="m12 4 2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 16.3l-4.8 2.6.9-5.4-3.9-3.8 5.4-.8z" />
  </svg>
);

export const IconTarget = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="8" />
    <circle cx="12" cy="12" r="4" />
    <path d="M12 12h.01" />
  </svg>
);

export const IconCoins = (p: P) => (
  <svg {...base} {...p}>
    <ellipse cx="9" cy="7" rx="5" ry="2.5" />
    <path d="M4 7v4c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5V7" />
    <path d="M10 15.6c.9 1.1 2.8 1.9 5 1.9 2.8 0 5-1.1 5-2.5v-4c0-1.2-1.6-2.2-3.8-2.4" />
    <path d="M14 13.5v-1" />
  </svg>
);
