"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { PRODUCTS } from "@/lib/data";

type StatusFilter = "all" | "reported";

const CONDITION_AR: Record<string, string> = { new: "جديد", used: "مستعمل" };
const STATUS_AR: Record<string, string> = { active: "نشط", reported: "مُبلَّغ" };

export default function AdminPage() {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [deleted, setDeleted] = useState<Set<string>>(new Set());

  const products = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (deleted.has(p.id)) return false;
      if (statusFilter === "reported") return p.status === "reported";
      return true;
    });
  }, [statusFilter, deleted]);

  const reportedCount = PRODUCTS.filter(
    (p) => p.status === "reported" && !deleted.has(p.id)
  ).length;

  function handleDelete(id: string) {
    setDeleted((prev) => new Set([...prev, id]));
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-navy">لوحة التحكم</h1>
          <p className="text-navy/50 text-sm mt-1">إدارة الإعلانات والبلاغات</p>
        </div>
        <div className="flex items-center gap-3">
          {reportedCount > 0 && (
            <span className="bg-red-100 text-red-600 text-sm font-medium px-3 py-1 rounded-full">
              {reportedCount} بلاغ جديد
            </span>
          )}
          <Link
            href="/"
            className="text-sm text-teal hover:underline"
          >
            ← الرئيسية
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-xl border border-cream p-4 text-center">
          <p className="text-3xl font-bold text-navy">{PRODUCTS.length - deleted.size}</p>
          <p className="text-sm text-navy/50 mt-1">إجمالي الإعلانات</p>
        </div>
        <div className="bg-white rounded-xl border border-cream p-4 text-center">
          <p className="text-3xl font-bold text-teal">
            {PRODUCTS.filter((p) => p.status === "active" && !deleted.has(p.id)).length}
          </p>
          <p className="text-sm text-navy/50 mt-1">إعلانات نشطة</p>
        </div>
        <div className="bg-white rounded-xl border border-red-100 p-4 text-center">
          <p className="text-3xl font-bold text-red-500">{reportedCount}</p>
          <p className="text-sm text-navy/50 mt-1">بلاغات معلقة</p>
        </div>
      </div>

      {/* Filter */}
      <div className="flex gap-2 mb-5">
        <button
          onClick={() => setStatusFilter("all")}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
            statusFilter === "all"
              ? "bg-navy text-cream"
              : "bg-white border border-cream text-navy/60 hover:border-navy/30"
          }`}
        >
          جميع الإعلانات
        </button>
        <button
          onClick={() => setStatusFilter("reported")}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
            statusFilter === "reported"
              ? "bg-red-500 text-white"
              : "bg-white border border-cream text-navy/60 hover:border-red-200"
          }`}
        >
          المُبلَّغ عنها فقط
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-cream overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-cream bg-cream/30 text-navy/60 text-right">
                <th className="px-4 py-3 font-medium">الإعلان</th>
                <th className="px-4 py-3 font-medium">الفئة</th>
                <th className="px-4 py-3 font-medium">السعر</th>
                <th className="px-4 py-3 font-medium">حالة المنتج</th>
                <th className="px-4 py-3 font-medium">البائع</th>
                <th className="px-4 py-3 font-medium">حالة الإعلان</th>
                <th className="px-4 py-3 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {products.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-navy/40">
                    لا توجد إعلانات
                  </td>
                </tr>
              ) : (
                products.map((p) => (
                  <tr
                    key={p.id}
                    className={`border-b border-cream/60 hover:bg-cream/20 transition-colors ${
                      p.status === "reported" ? "bg-red-50/30" : ""
                    }`}
                  >
                    <td className="px-4 py-3">
                      <Link
                        href={`/product/${p.id}`}
                        className="font-medium text-navy hover:text-teal transition-colors line-clamp-1 max-w-[180px] block"
                      >
                        {p.title}
                      </Link>
                      <span className="text-navy/40 text-xs">{p.createdAt}</span>
                    </td>
                    <td className="px-4 py-3 text-navy/70">{p.category}</td>
                    <td className="px-4 py-3 text-teal font-semibold whitespace-nowrap">
                      {p.price.toLocaleString("ar-QA")} ر.ق
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        p.condition === "new"
                          ? "bg-teal/10 text-teal"
                          : "bg-sand/20 text-navy/60"
                      }`}>
                        {CONDITION_AR[p.condition]}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-navy/70 whitespace-nowrap">{p.seller}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        p.status === "reported"
                          ? "bg-red-100 text-red-600"
                          : "bg-green-50 text-green-700"
                      }`}>
                        {STATUS_AR[p.status]}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="text-xs text-red-400 hover:text-red-600 transition-colors px-2 py-1 rounded hover:bg-red-50"
                      >
                        حذف
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-xs text-navy/30 text-center mt-6">
        لوحة تحكم تجريبية — بدون مصادقة حقيقية
      </p>
    </div>
  );
}
