import Link from "next/link";
import type { ReactNode } from "react";
import type { Category } from "@/lib/data";

const s = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.5",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "w-7 h-7",
};

const ICONS: Record<string, ReactNode> = {
  "قوارب وسفن": (
    <svg {...s}>
      {/* Hull */}
      <path d="M3 17 L7 11 L17 11 L21 17 Z" />
      {/* Mast */}
      <path d="M12 11 L12 4" />
      {/* Sail */}
      <path d="M12 4 L18 11" />
      {/* Water */}
      <path d="M1 20 Q5 17.5 9 20 Q13 17.5 17 20 Q19.5 18.5 23 20" />
    </svg>
  ),

  "أدوات الصيد": (
    <svg {...s}>
      {/* Rod */}
      <path d="M4 20 L18 4" />
      {/* Reel */}
      <circle cx="7" cy="17" r="1.5" />
      {/* Line from tip */}
      <path d="M18 4 L21 4 L21 13" />
      {/* Hook */}
      <path d="M21 13 Q21 17 18 17 Q16 17 16 15" />
    </svg>
  ),

  "معدات الغوص": (
    <svg {...s}>
      {/* Mask frame */}
      <path d="M3 9 Q3 5 7 5 L17 5 Q21 5 21 9 L21 14 Q21 17 17 17 L7 17 Q3 17 3 14 Z" />
      {/* Nose bridge */}
      <path d="M9 11 L15 11" />
      {/* Snorkel */}
      <path d="M21 8 L23 8 L23 3 Q23 2 22 2 Q21 2 21 3" />
    </svg>
  ),

  "محركات": (
    <svg {...s}>
      {/* Inner hub */}
      <circle cx="12" cy="12" r="3" />
      {/* 8-point gear spokes */}
      <path d="M12 2 L12 6 M12 18 L12 22 M2 12 L6 12 M18 12 L22 12" />
      <path d="M5.6 5.6 L8.5 8.5 M15.5 15.5 L18.4 18.4" />
      <path d="M18.4 5.6 L15.5 8.5 M8.5 15.5 L5.6 18.4" />
    </svg>
  ),

  "إلكترونيات بحرية": (
    <svg {...s}>
      {/* Outer arc */}
      <path d="M4.5 15 Q3.5 12 3.5 11.5 Q3.5 6 12 6 Q20.5 6 20.5 11.5 Q20.5 12 19.5 15" />
      {/* Middle arc */}
      <path d="M7.5 17 Q7 15 7 14 Q7 10 12 10 Q17 10 17 14 Q17 15 16.5 17" />
      {/* Antenna pole */}
      <path d="M12 21 L12 14.5" />
      {/* Signal dot */}
      <circle cx="12" cy="14" r="1.5" fill="currentColor" stroke="none" />
      {/* Base stand */}
      <path d="M9 21 L15 21" />
    </svg>
  ),

  "معدات السلامة": (
    <svg {...s}>
      {/* Outer ring */}
      <circle cx="12" cy="12" r="9" />
      {/* Inner ring (hole) */}
      <circle cx="12" cy="12" r="4" />
      {/* Cross straps */}
      <path d="M12 3 L12 8 M12 16 L12 21" />
      <path d="M3 12 L8 12 M16 12 L21 12" />
    </svg>
  ),
};

export default function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/browse?category=${encodeURIComponent(category.name)}`}
      className="flex flex-col items-center gap-3 bg-white rounded-2xl p-5 shadow-sm hover:shadow-lg transition-all duration-300 border border-cream hover:border-teal/40 group"
    >
      <div className="w-14 h-14 rounded-xl bg-teal/10 flex items-center justify-center text-teal group-hover:bg-teal group-hover:text-cream transition-all duration-300">
        {ICONS[category.name] ?? <span className="text-2xl">{category.emoji}</span>}
      </div>
      <span className="text-sm font-semibold text-navy group-hover:text-teal transition-colors text-center leading-snug">
        {category.name}
      </span>
      <span className="text-xs text-navy/40">{category.count} إعلان</span>
    </Link>
  );
}
