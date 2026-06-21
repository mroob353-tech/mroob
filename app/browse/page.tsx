"use client";
import { Suspense, useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { PRODUCTS, CATEGORIES, QATAR_REGIONS } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

function BrowseContent() {
  const searchParams = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") ?? ""
  );
  const [selectedRegion, setSelectedRegion] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [search, setSearch] = useState(searchParams.get("q") ?? "");

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (selectedCategory && p.category !== selectedCategory) return false;
      if (selectedRegion && p.location !== selectedRegion) return false;
      if (minPrice && p.price < Number(minPrice)) return false;
      if (maxPrice && p.price > Number(maxPrice)) return false;
      if (
        search &&
        !p.title.includes(search) &&
        !p.description.includes(search)
      )
        return false;
      return true;
    });
  }, [selectedCategory, selectedRegion, minPrice, maxPrice, search]);

  const clearFilters = () => {
    setSelectedCategory("");
    setSelectedRegion("");
    setMinPrice("");
    setMaxPrice("");
    setSearch("");
  };

  const hasFilters =
    selectedCategory || selectedRegion || minPrice || maxPrice || search;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-navy mb-6">تصفح الإعلانات</h1>

      {/* Filters */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-cream mb-6">
        <div className="flex flex-wrap gap-3">
          <input
            type="text"
            placeholder="ابحث في الإعلانات..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 min-w-[180px] border border-cream rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-teal"
          />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border border-cream rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-teal bg-white min-w-[130px]"
          >
            <option value="">كل الفئات</option>
            {CATEGORIES.map((c) => (
              <option key={c.name} value={c.name}>
                {c.emoji} {c.name}
              </option>
            ))}
          </select>
          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="border border-cream rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-teal bg-white min-w-[120px]"
          >
            <option value="">كل المناطق</option>
            {QATAR_REGIONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
          <input
            type="number"
            placeholder="من (ر.ق)"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-28 border border-cream rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-teal"
          />
          <input
            type="number"
            placeholder="إلى (ر.ق)"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-28 border border-cream rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-teal"
          />
          {hasFilters && (
            <button
              onClick={clearFilters}
              className="px-4 py-2 text-sm text-navy/60 hover:text-navy transition-colors underline"
            >
              مسح الفلاتر
            </button>
          )}
        </div>
      </div>

      {/* Results count */}
      <p className="text-sm text-navy/60 mb-4">
        {filtered.length} إعلان{hasFilters ? " مطابق للفلاتر" : ""}
      </p>

      {/* Products Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-navy/40">
          <p className="text-5xl mb-4">🔍</p>
          <p className="text-lg font-medium">لا توجد نتائج</p>
          <p className="text-sm mt-2">جرّب تغيير الفلاتر أو البحث بكلمة أخرى</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function BrowsePage() {
  return (
    <Suspense>
      <BrowseContent />
    </Suspense>
  );
}
