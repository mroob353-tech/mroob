import { PRODUCTS } from "@/lib/data";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { ReactNode } from "react";
import ReportButton from "@/components/ReportButton";

const s = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.5",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "w-20 h-20",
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

const CONDITION_LABEL: Record<string, string> = { new: "جديد", used: "مستعمل" };

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) notFound();

  const icon = ICONS[product.category];

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Link
        href="/browse"
        className="text-teal text-sm hover:underline mb-6 inline-block"
      >
        ← العودة للتصفح
      </Link>

      <div className="bg-white rounded-2xl shadow-sm border border-cream overflow-hidden">
        {/* Image area — SVG icon */}
        <div className="h-64 bg-gradient-to-br from-navy/10 via-teal/15 to-sand/10 flex items-center justify-center text-teal/50 select-none">
          {icon ?? <span className="text-9xl">{product.emoji}</span>}
        </div>

        <div className="p-6">
          {/* Title & Price */}
          <div className="flex items-start justify-between gap-4 mb-4 flex-wrap">
            <h1 className="text-xl font-bold text-navy leading-snug flex-1">
              {product.title}
            </h1>
            <span className="text-teal font-bold text-2xl whitespace-nowrap">
              {product.price.toLocaleString("ar-QA")} ر.ق
            </span>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6 text-sm">
            <span className="bg-cream rounded-full px-3 py-1 text-navy/70">
              📍 {product.location}
            </span>
            <span className="bg-cream rounded-full px-3 py-1 text-navy/70">
              🏷️ {product.category}
            </span>
            <span className="bg-cream rounded-full px-3 py-1 text-navy/70">
              📅 {product.createdAt}
            </span>
            <span
              className={`rounded-full px-3 py-1 font-medium ${
                product.condition === "new"
                  ? "bg-teal/10 text-teal"
                  : "bg-sand/20 text-navy/60"
              }`}
            >
              {CONDITION_LABEL[product.condition]}
            </span>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h2 className="font-semibold text-navy mb-2">وصف الإعلان</h2>
            <p className="text-navy/70 leading-relaxed">{product.description}</p>
          </div>

          {/* Disclaimer */}
          <div className="bg-sand/10 border border-sand/30 rounded-xl p-4 mb-6 text-sm text-navy/70">
            ⚠️ مرووب منصة إعلانات فقط — لا تتحمل المنصة أي مسؤولية عن الصفقات
            بين البائع والمشتري
          </div>

          {/* Seller */}
          <div className="border-t border-cream pt-5">
            <h2 className="font-semibold text-navy mb-3">معلومات البائع</h2>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-navy/10 rounded-full flex items-center justify-center text-xl">
                👤
              </div>
              <span className="text-navy font-medium">{product.seller}</span>
            </div>
            <a
              href={`tel:${product.phone}`}
              className="block w-full text-center bg-teal text-cream py-3 rounded-xl font-semibold hover:bg-teal/80 transition-colors text-base"
            >
              📞 تواصل مع البائع
            </a>
          </div>

          {/* Report */}
          <div className="mt-5 pt-4 border-t border-cream/60">
            <ReportButton productId={product.id} />
          </div>
        </div>
      </div>

      <p className="text-center text-sm text-navy/40 mt-6">
        تصفح المزيد من إعلانات{" "}
        <Link
          href={`/browse?category=${encodeURIComponent(product.category)}`}
          className="text-teal hover:underline"
        >
          {product.category}
        </Link>
      </p>
    </div>
  );
}
