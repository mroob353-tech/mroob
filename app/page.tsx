"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PRODUCTS, CATEGORIES } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import CategoryCard from "@/components/CategoryCard";

type ConditionFilter = "all" | "new" | "used";

const FILTER_LABELS: Record<ConditionFilter, string> = {
  all: "الكل",
  new: "جديد",
  used: "مستعمل",
};

export default function Home() {
  const router = useRouter();
  const [conditionFilter, setConditionFilter] = useState<ConditionFilter>("all");
  const [heroSearch, setHeroSearch] = useState("");

  function handleSearch() {
    const q = heroSearch.trim();
    router.push(q ? `/browse?q=${encodeURIComponent(q)}` : "/browse");
  }

  const filteredProducts = useMemo(() => {
    const active = PRODUCTS.filter((p) => p.status === "active");
    if (conditionFilter === "all") return active.slice(0, 8);
    return active.filter((p) => p.condition === conditionFilter).slice(0, 8);
  }, [conditionFilter]);

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-navy2 via-navy to-teal text-cream overflow-hidden">
        {/* Decorative water lines */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.06] pointer-events-none"
          preserveAspectRatio="xMidYMid slice"
          viewBox="0 0 1200 400"
          aria-hidden="true"
        >
          <path d="M-200,80  Q150,20  450,80  Q750,140 1050,80  Q1300,20  1500,80"  fill="none" stroke="white" strokeWidth="2.5"/>
          <path d="M-200,160 Q150,100 450,160 Q750,220 1050,160 Q1300,100 1500,160" fill="none" stroke="white" strokeWidth="2.5"/>
          <path d="M-200,240 Q150,180 450,240 Q750,300 1050,240 Q1300,180 1500,240" fill="none" stroke="white" strokeWidth="2.5"/>
          <path d="M-200,320 Q150,260 450,320 Q750,380 1050,320 Q1300,260 1500,320" fill="none" stroke="white" strokeWidth="2.5"/>
        </svg>

        {/* Stats — top-right, vertical */}
        <div className="absolute top-6 right-4 md:right-8 text-right text-cream/55 text-xs flex flex-col gap-2 z-10 select-none">
          <span>⚓ +533 معدة بحرية</span>
          <span>🆓 نشر مجاني بالكامل</span>
        </div>

        {/* Content */}
        <div className="relative max-w-3xl mx-auto text-center py-16 px-4 pb-24">

          {/* Why Mroob */}
          <div className="mb-10">
            <div className="flex justify-center mb-4">
              <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center">
                {/* Compass SVG — navy ring, teal N needle, sand S needle */}
                <svg viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8" aria-hidden="true">
                  <circle cx="12" cy="12" r="9.5" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
                  <path d="M12 2.5 L12 4 M12 20 L12 21.5 M2.5 12 L4 12 M20 12 L21.5 12" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" />
                  <path d="M12 6 L10.5 12.5 L13.5 12.5 Z" fill="#0F6B7A" stroke="#0F6B7A" strokeWidth="0.4" />
                  <path d="M12 18 L10.5 11.5 L13.5 11.5 Z" fill="#C8A86B" stroke="#C8A86B" strokeWidth="0.4" />
                  <circle cx="12" cy="12" r="1.3" fill="rgba(255,255,255,0.6)" stroke="none" />
                </svg>
              </div>
            </div>

            <h2 className="text-lg font-semibold text-cream/90 mb-4">لماذا مرووب؟</h2>

            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="h-px w-12 bg-cream/20" />
              <div className="w-1.5 h-1.5 rounded-full bg-sand/70" />
              <div className="h-px w-12 bg-cream/20" />
            </div>

            <div className="flex flex-col gap-4 text-right max-w-xl mx-auto">
              <p className="text-sm text-cream/65 leading-[1.9]">
                لأن الصيد في ثقافتنا هو رحلة تجمع الأصحاب. اخترنا اسم موقعنا تيمُّناً
                بقرية{" "}
                <span className="text-sand font-medium">مروب</span>{" "}
                التاريخية، التي مثّلت أكبر تجمّع ومستوطنة بشرية في قطر عبر العصور الوسطى.
              </p>
              <p className="text-sm text-cream/65 leading-[1.9]">
                منصتنا هي{" "}
                <span className="text-sand font-medium">«فرضة ومجلس»</span>{" "}
                يفتح أبوابه لجميع الصيادين من كل مكان، ليعرضوا سلعهم ومعداتهم الخاصة،
                ويتبادلوا الخبرات والأدوات التي تعينهم على لفح البحر.
              </p>
            </div>

            <div className="h-px w-20 bg-cream/15 mx-auto mt-8" />
          </div>

          {/* Main subtitle */}
          <p className="text-cream/85 text-xl md:text-2xl mb-10 leading-relaxed">
            شراء وبيع معدات الصيد والبحر في جميع أنحاء قطر
          </p>

          {/* Search bar */}
          <div className="flex gap-2 max-w-xl mx-auto mb-5">
            <input
              type="text"
              value={heroSearch}
              onChange={(e) => setHeroSearch(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="ابحث عن قارب، محرك، معدة غوص..."
              className="flex-1 rounded-xl px-4 py-3 text-navy bg-white focus:outline-none focus:ring-2 focus:ring-teal"
            />
            <button
              onClick={handleSearch}
              className="bg-teal text-white px-6 py-3 rounded-xl font-semibold hover:bg-teal/80 transition-colors whitespace-nowrap shadow-lg"
            >
              بحث
            </button>
          </div>

          {/* Filter pills + CTA — RTL order: جديد | مستعمل | أضف إعلانك | الكل */}
          <div className="flex justify-center gap-2 flex-wrap">
            {(["new", "used"] as ConditionFilter[]).map((f) => (
              <button
                key={f}
                onClick={() => setConditionFilter(f)}
                className={`px-5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                  conditionFilter === f
                    ? "bg-white text-navy shadow"
                    : "bg-white/15 text-cream/80 hover:bg-white/25"
                }`}
              >
                {FILTER_LABELS[f]}
              </button>
            ))}
            <Link
              href="/post-ad"
              className="px-5 py-1.5 rounded-full text-sm font-semibold bg-sand text-navy hover:bg-sand/80 transition-all duration-200 shadow-sm"
            >
              + أضف إعلانك
            </Link>
            <button
              onClick={() => setConditionFilter("all")}
              className={`px-5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                conditionFilter === "all"
                  ? "bg-white text-navy shadow"
                  : "bg-white/15 text-cream/80 hover:bg-white/25"
              }`}
            >
              الكل
            </button>
          </div>
        </div>

        {/* Wave divider — cream fill to blend into page background */}
        <svg
          className="absolute bottom-0 left-0 w-full h-14 block"
          viewBox="0 0 1440 56"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,28 C240,56 480,0 720,28 C960,56 1200,0 1440,28 L1440,56 L0,56 Z"
            fill="#F0EDE8"
          />
        </svg>
      </section>

      {/* Categories */}
      <section className="max-w-6xl mx-auto px-4 py-10 w-full">
        <h2 className="text-xl font-bold text-navy mb-6">تصفح حسب الفئة</h2>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {CATEGORIES.map((cat) => (
            <CategoryCard key={cat.name} category={cat} />
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-6xl mx-auto px-4 pb-10 w-full">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-navy">
            أحدث الإعلانات
            {conditionFilter !== "all" && (
              <span className="text-base font-normal text-navy/50 mr-2">
                — {FILTER_LABELS[conditionFilter]}
              </span>
            )}
          </h2>
          <Link href="/browse" className="text-teal text-sm hover:underline">
            عرض الكل ←
          </Link>
        </div>
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-navy/40">
            <p className="text-lg mb-2">لا توجد إعلانات في هذه الفئة حالياً</p>
            <Link href="/browse" className="text-teal text-sm hover:underline">
              تصفح جميع الإعلانات
            </Link>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-teal via-teal to-navy2 text-cream py-12 px-4 text-center">
        <h2 className="text-2xl font-bold mb-3">لديك معدة بحرية للبيع؟</h2>
        <p className="text-cream/80 mb-6">
          انشر إعلانك مجاناً وتواصل مع آلاف الصيادين والبحارة في قطر
        </p>
        <Link
          href="/post-ad"
          className="inline-block bg-white text-teal font-bold px-8 py-3 rounded-xl hover:bg-cream transition-colors"
        >
          + أضف إعلانك الآن
        </Link>
      </section>
    </div>
  );
}
