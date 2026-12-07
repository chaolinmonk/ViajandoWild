import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
};

export const IconSafari = (p: P) => (
  <svg {...base} {...p}>
    <path d="M3 17c2.5-4 5-6 9-6s6.5 2 9 6" />
    <circle cx="12" cy="7" r="3" />
    <path d="M2 20h20" />
  </svg>
);

export const IconMountain = (p: P) => (
  <svg {...base} {...p}>
    <path d="M3 19 10 7l4 6 2.5-3.5L21 19z" />
    <path d="M8.5 11.5 10 9l1.7 2.6" />
  </svg>
);

export const IconCulture = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 20h16" />
    <path d="M6 20V10m4 10V10m4 10V10m4 10V10" />
    <path d="M3 10h18L12 4 3 10Z" />
  </svg>
);

export const IconPrivate = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 16v-3.2L6 8h12l2 4.8V16" />
    <path d="M3 16h18" />
    <circle cx="7.5" cy="17.5" r="1.5" />
    <circle cx="16.5" cy="17.5" r="1.5" />
  </svg>
);

export const IconPlane = (p: P) => (
  <svg {...base} {...p}>
    <path d="M10.5 20.5 12 15l7.5-2.5a2 2 0 1 0-1.4-3.7L12 10 6.5 3.5 4.5 4l3 7-4 1.5-2-1.5-1.5.5 2.5 3.5L4.5 17l2-1.5L10.5 20.5Z" />
  </svg>
);

export const IconBed = (p: P) => (
  <svg {...base} {...p}>
    <path d="M3 18v-8m0 4h18v4" />
    <path d="M3 12V7m0 5a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3" />
    <path d="M21 18v-4a3 3 0 0 0-3-3" />
    <circle cx="7.5" cy="9.5" r="1.5" />
  </svg>
);

export const IconMeal = (p: P) => (
  <svg {...base} {...p}>
    <path d="M6 3v8a2 2 0 0 0 4 0V3M8 11v10" />
    <path d="M17 3c-1.5 1.5-2 3.5-2 6 0 1.5.7 2.5 2 3v9" />
  </svg>
);

export const IconCalendar = (p: P) => (
  <svg {...base} {...p}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 10h18M8 3v4m8-4v4" />
  </svg>
);

export const IconPin = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);

export const IconUsers = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="9" cy="8" r="3.2" />
    <path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" />
    <path d="M16 5.5a3.2 3.2 0 0 1 0 6.2M17.5 14.8c2.1.7 3.5 2.5 3.5 5.2" />
  </svg>
);

export const IconGlobe = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3Z" />
  </svg>
);

export const IconCompass = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
  </svg>
);

export const IconCheck = (p: P) => (
  <svg {...base} {...p}>
    <path d="m4.5 12.5 5 5 10-11" />
  </svg>
);

export const IconClose = (p: P) => (
  <svg {...base} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const IconArrowRight = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 12h16m-6-6 6 6-6 6" />
  </svg>
);

export const IconArrowLeft = (p: P) => (
  <svg {...base} {...p}>
    <path d="M20 12H4m6-6-6 6 6 6" />
  </svg>
);

export const IconSearch = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-4.3-4.3" />
  </svg>
);

export const IconPhone = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4.5 5.5A1.5 1.5 0 0 1 6 4h2.2a1 1 0 0 1 1 .8l.7 3a1 1 0 0 1-.5 1.1L8 10.2a12 12 0 0 0 5.8 5.8l1.3-1.4a1 1 0 0 1 1.1-.5l3 .7a1 1 0 0 1 .8 1V18a1.5 1.5 0 0 1-1.5 1.5C10.6 19.5 4.5 13.4 4.5 5.5Z" />
  </svg>
);

export const IconMail = (p: P) => (
  <svg {...base} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3.5 7 8.5 6 8.5-6" />
  </svg>
);

export const IconQuote = (p: P) => (
  <svg {...base} {...p}>
    <path d="M9 7c-2.5 1.5-4 4-4 7v3h5v-5H6.5C6.7 10 7.6 8.6 9 7.7Zm10 0c-2.5 1.5-4 4-4 7v3h5v-5h-3.5C16.7 10 17.6 8.6 19 7.7Z" />
  </svg>
);

export const IconCamera = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" />
    <circle cx="12" cy="13" r="3.2" />
  </svg>
);
