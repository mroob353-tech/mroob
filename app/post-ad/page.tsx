"use client";
import { useState } from "react";
import { CATEGORIES, QATAR_REGIONS } from "@/lib/data";

export default function PostAdPage() {
  const [form, setForm] = useState({
    title: "",
    category: "",
    price: "",
    location: "",
    condition: "used" as "new" | "used",
    description: "",
    phone: "",
  });

  const update = <K extends keyof typeof form>(field: K, value: (typeof form)[K]) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-navy">نشر إعلان جديد</h1>
        <p className="text-navy/50 text-sm mt-1">
          أضف تفاصيل إعلانك وتواصل معك المشترون مباشرة — مجاناً
        </p>
      </div>

      <form
        className="bg-white rounded-2xl shadow-sm border border-cream p-6 flex flex-col gap-5"
        onSubmit={(e) => e.preventDefault()}
      >
        {/* Image / Video upload placeholder */}
        <div>
          <label className="block text-sm font-medium text-navy mb-1">
            صور / فيديو
          </label>
          <div className="border-2 border-dashed border-cream rounded-xl p-8 flex flex-col items-center gap-2 text-navy/40 text-sm cursor-pointer hover:border-teal/40 hover:text-teal/60 transition-colors">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            <span>اضغط لإضافة صور أو فيديو</span>
            <span className="text-xs opacity-60">JPG، PNG، MP4 — حتى 10 ميغابايت</span>
          </div>
        </div>

        {/* Product name */}
        <div>
          <label className="block text-sm font-medium text-navy mb-1">
            اسم المنتج <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => update("title", e.target.value)}
            placeholder="مثال: قارب ألومنيوم 18 قدم ياماها..."
            className="w-full border border-cream rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal text-sm"
          />
        </div>

        {/* Price & Condition */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-navy mb-1">
              السعر (ر.ق)
            </label>
            <input
              type="number"
              value={form.price}
              onChange={(e) => update("price", e.target.value)}
              placeholder="0"
              min="0"
              className="w-full border border-cream rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy mb-2">
              الحالة <span className="text-red-400">*</span>
            </label>
            <div className="flex gap-2 h-[46px]">
              {(["used", "new"] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => update("condition", c)}
                  className={`flex-1 rounded-xl text-sm font-medium border transition-colors ${
                    form.condition === c
                      ? "bg-teal text-cream border-teal"
                      : "border-cream text-navy/60 hover:border-teal/40"
                  }`}
                >
                  {c === "new" ? "جديد" : "مستعمل"}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Category & Region */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-navy mb-1">
              الفئة <span className="text-red-400">*</span>
            </label>
            <select
              value={form.category}
              onChange={(e) => update("category", e.target.value)}
              className="w-full border border-cream rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal text-sm bg-white"
            >
              <option value="">اختر فئة</option>
              {CATEGORIES.map((c) => (
                <option key={c.name} value={c.name}>
                  {c.emoji} {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-navy mb-1">
              المنطقة <span className="text-red-400">*</span>
            </label>
            <select
              value={form.location}
              onChange={(e) => update("location", e.target.value)}
              className="w-full border border-cream rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal text-sm bg-white"
            >
              <option value="">اختر منطقة</option>
              {QATAR_REGIONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Short description */}
        <div>
          <label className="block text-sm font-medium text-navy mb-1">
            وصف مختصر <span className="text-red-400">*</span>
          </label>
          <textarea
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            placeholder="صف المنتج بإيجاز: الحالة، الموديل، سبب البيع..."
            rows={3}
            className="w-full border border-cream rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal text-sm resize-none"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium text-navy mb-1">
            رقم التواصل <span className="text-red-400">*</span>
          </label>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder="+974 5000 0000"
            className="w-full border border-cream rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal text-sm"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-teal text-cream py-3.5 rounded-xl font-semibold hover:bg-teal/80 transition-colors text-base mt-2"
        >
          نشر الإعلان مجاناً
        </button>
      </form>

      {/* Safety note */}
      <div className="mt-5 bg-sand/10 border border-sand/30 rounded-xl p-4 text-sm text-navy/60 leading-relaxed">
        <p className="font-medium text-navy/80 mb-1">⚠️ تنبيه هام</p>
        <p>
          مرووب منصة إعلانات فقط — لا تتحمل أي مسؤولية عن الصفقات بين البائع والمشتري.
          تحقق دائماً من المنتج قبل الدفع، ولا تُرسل مبالغ مسبقاً لأشخاص مجهولين.
        </p>
      </div>
    </div>
  );
}
