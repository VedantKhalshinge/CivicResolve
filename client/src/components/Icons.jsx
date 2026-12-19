import React from "react";

const base = (className = "w-5 h-5") => ({
  className,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.65",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
});

export function LeafMark({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 19C5.5 11.5 10.5 6 19 5C18 13.5 12.5 18.5 5 19Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5 19L12.5 11.5"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
    </svg>
  );
}

export const BellIcon = ({ className }) => (
  <svg {...base(className)}>
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
  </svg>
);

export const MenuIcon = ({ className }) => (
  <svg {...base(className)}>
    <path d="M4 7h16" />
    <path d="M4 12h16" />
    <path d="M4 17h16" />
  </svg>
);

export const CloseIcon = ({ className }) => (
  <svg {...base(className)}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

export const ArrowRightIcon = ({ className }) => (
  <svg {...base(className)}>
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

export const SearchIcon = ({ className }) => (
  <svg {...base(className)}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

export const CameraIcon = ({ className }) => (
  <svg {...base(className)}>
    <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z" />
    <circle cx="12" cy="13" r="3.2" />
  </svg>
);

export const UploadIcon = ({ className }) => (
  <svg {...base(className)}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" x2="12" y1="3" y2="15" />
  </svg>
);

export const MapPinIcon = ({ className }) => (
  <svg {...base(className)}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="2.75" />
  </svg>
);

export const CheckCircleIcon = ({ className }) => (
  <svg {...base(className)}>
    <circle cx="12" cy="12" r="9" />
    <path d="m8.8 12.2 2.2 2.2 4.5-4.7" />
  </svg>
);

export const XCircleIcon = ({ className }) => (
  <svg {...base(className)}>
    <circle cx="12" cy="12" r="9" />
    <path d="m14.8 9.2-5.6 5.6" />
    <path d="m9.2 9.2 5.6 5.6" />
  </svg>
);

export const SparkleIcon = ({ className }) => (
  <svg {...base(className)}>
    <path d="M12 3l1.9 5.3L19.5 10l-5.6 1.7L12 17l-1.9-5.3L4.5 10l5.6-1.7L12 3Z" />
    <path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" />
  </svg>
);

export const RoadIcon = ({ className }) => (
  <svg {...base(className)}>
    <path d="M4 19 8 5" />
    <path d="M20 19 16 5" />
    <path d="M12 6v2" />
    <path d="M12 11v2" />
    <path d="M12 16v2" />
  </svg>
);

export const WasteIcon = ({ className }) => (
  <svg {...base(className)}>
    <path d="M3 6h18" />
    <path d="M8 6V4h8v2" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <path d="M10 11v6" />
    <path d="M14 11v6" />
  </svg>
);

export const LightIcon = ({ className }) => (
  <svg {...base(className)}>
    <path d="M15 14c.2-1 .7-1.7 1.5-2.5a5 5 0 1 0-9 0c.8.8 1.3 1.5 1.5 2.5" />
    <path d="M9 18h6" />
    <path d="M10 22h4" />
  </svg>
);

export const WaterIcon = ({ className }) => (
  <svg {...base(className)}>
    <path d="M12 3s6.5 7.2 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10.2 12 3 12 3Z" />
  </svg>
);

export const DrainIcon = ({ className }) => (
  <svg {...base(className)}>
    <path d="M3 8c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 2-2" />
    <path d="M3 13c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 2-2" />
    <path d="M3 18c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 2-2" />
  </svg>
);

export const CleanIcon = ({ className }) => (
  <svg {...base(className)}>
    <path d="M12 3v5" />
    <path d="M6.5 10.5c2.2 0 4.2-.8 5.5-2.5 1.3 1.7 3.3 2.5 5.5 2.5" />
    <path d="M7 10.5 5.5 20h13L17 10.5" />
    <path d="M9.5 16.5v-2" />
    <path d="M14.5 16.5v-2" />
  </svg>
);

export const PlusIcon = ({ className }) => (
  <svg {...base(className)}>
    <path d="M12 5v14" />
    <path d="M5 12h14" />
  </svg>
);

export const GlobeIcon = ({ className }) => (
  <svg {...base(className)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18" />
    <path d="M12 3a14 14 0 0 1 0 18" />
    <path d="M12 3a14 14 0 0 0 0 18" />
  </svg>
);

export const TableIcon = ({ className }) => (
  <svg {...base(className)}>
    <rect x="3" y="4" width="18" height="16" rx="2.5" />
    <path d="M3 10h18" />
    <path d="M9 10v10" />
  </svg>
);

export const MapIcon = ({ className }) => (
  <svg {...base(className)}>
    <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21 3 6" />
    <path d="M9 3v15" />
    <path d="M15 6v15" />
  </svg>
);

export const UsersIcon = ({ className }) => (
  <svg {...base(className)}>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
    <path d="M16 11.3a3.5 3.5 0 0 0 0-6.6" />
    <path d="M18.5 14a5.5 5.5 0 0 1 3 6" />
  </svg>
);

export const ChartIcon = ({ className }) => (
  <svg {...base(className)}>
    <path d="M4 20V10" />
    <path d="M10 20V4" />
    <path d="M16 20v-7" />
    <path d="M22 20H2" />
  </svg>
);

export const BuildingIcon = ({ className }) => (
  <svg {...base(className)}>
    <rect x="4" y="3" width="16" height="18" rx="2" />
    <path d="M9 8h1" />
    <path d="M14 8h1" />
    <path d="M9 12h1" />
    <path d="M14 12h1" />
    <path d="M10 21v-4h4v4" />
  </svg>
);

export const FileTextIcon = ({ className }) => (
  <svg {...base(className)}>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
    <path d="M14 2v6h6" />
    <path d="M8 13h8" />
    <path d="M8 17h5" />
  </svg>
);

export const ClockIcon = ({ className }) => (
  <svg {...base(className)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

export const StarIcon = ({ className, filled = false }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth="1.65"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polygon points="12 2.5 14.9 8.7 21.7 9.5 16.6 14.2 18 20.9 12 17.5 6 20.9 7.4 14.2 2.3 9.5 9.1 8.7 12 2.5" />
  </svg>
);

export const ShieldCheckIcon = ({ className }) => (
  <svg {...base(className)}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

export const ChevronLeftIcon = ({ className }) => (
  <svg {...base(className)}>
    <path d="m15 18-6-6 6-6" />
  </svg>
);

export const BriefcaseIcon = ({ className }) => (
  <svg {...base(className)}>
    <rect x="2" y="7" width="20" height="14" rx="2.5" />
    <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
    <path d="M2 13h20" />
  </svg>
);
