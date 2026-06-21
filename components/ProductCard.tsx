import Link from "next/link";
import type { ReactNode } from "react";
import type { Product } from "@/lib/data";

const s = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.5",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "w-10 h-10",
};

const ICONS: Record<string, ReactNode> = {
  "قوارب وسفن": (
    <svg {...s}>
      <path d="M3 17 L7 11 L17 11 L21 17 Z" />
      <path d="M12 11 L12 4" />
      <path d="M12 4 L18 11" />
      <path d="M1 20 Q5 17.5 9 20 Q13 17.5 17 20 Q19.5 18.5 23 20" />
    </svg>
  ),
  "أدوات الصيد": (
    <svg {...s}>
      <path d="M4 20 L18 4" />
      <circle cx="7" cy="17" r="1.5" />
      <path d="M18 4 L21 4 L21 13" />
      <path d="M21 13 Q21 17 18 17 Q16 17 16 15" />
    </svg>
  ),
  "معدات الغوص": (
    <svg {...s}>
      <path d="M3 9 Q3 5 7 5 L17 5 Q21 5 21 9 L21 14 Q21 17 17 17 L7 17 Q3 17 3 14 Z" />
      <path d="M9 11 L15 11" />
      <path d="M21 8 L23 8 L23 3 Q23 2 22 2 Q21 2 21 3" />
    </svg>
  ),
  "محركات": (
    <svg {...s}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2 L12 6 M12 18 L12 22 M2 12 L6 12 M18 12 L22 12" />
      <path d="M5.6 5.6 L8.5 8.5 M15.5 15.5 L18.4 18.4" />
      <path d="M18.4 5.6 L15.5 8.5 M8.5 15.5 L5.6 18.4" />
    </svg>
  ),
  "إلكترونيات بحرية": (
    <svg {...s}>
      <path d="M4.5 15 Q3.5 12 3.5 11.5 Q3.5 6 12 6 Q20.5 6 20.5 11.5 Q20.5 12 19.5 15" />
      <path d="M7.5 17 Q7 15 7 14 Q7 10 12 10 Q17 10 17 14 Q17 15 16.5 17" />
      <path d="M12 21 L12 14.5" />
      <circle cx="12" cy="14" r="1.5" fill="currentColor" stroke="none" />
      <path d="M9 21 L15 21" />
    </svg>
  ),
  "معدات السلامة": (
    <svg {...s}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3 L12 8 M12 16 L12 21" />
      <path d="M3 12 L8 12 M16 12 L21 12" />
    </svg>
  ),
};

const CONDITION_LABEL: Record<string, string> = {
  new: "جديد",
  used: "مستعمل",
};

export default function ProductCard({ product }: { product: Product }) {
  const icon = ICONS[product.category];

  return (
    <Link
      href={`/product/${product.id}`}
      className="block bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden border border-cream hover:border-teal/30 group"
    >
      <div className="h-44 bg-gradient-to-br from-navy/20 via-teal/15 to-sand/10 flex items-center justify-center text-teal/60 group-hover:from-navy/30 group-hover:via-teal/25 group-hover:to-sand/15 transition-all duration-300 relative">
        {icon ?? <span className="text-6xl select-none">{product.emoji}</span>}
        <span className="absolute top-2 right-2 text-xs px-2 py-0.5 rounded-full bg-white/80 text-navy/60 font-medium">
          {CONDITION_LABEL[product.condition]}
        </span>
      </div>
      <div className="p-3 flex flex-col gap-1">
        <h3 className="font-semibold text-navy text-sm leading-snug line-clamp-2">
          {product.title}
        </h3>
        <p className="text-teal font-bold text-base">
          {product.price.toLocaleString("ar-QA")} ر.ق
        </p>
        <div className="flex items-center justify-between text-xs text-navy/50 mt-1">
          <span>📍 {product.location}</span>
          <span>{product.category}</span>
        </div>
      </div>
    </Link>
  );
}
