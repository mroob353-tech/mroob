"use client";
import Link from "next/link";

export default function AccountPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-navy mb-2">حسابي</h1>
      <p className="text-navy/50 text-sm mb-8">إدارة ملفك الشخصي وإعلاناتك</p>

      {/* Profile card */}
      <div className="bg-white rounded-2xl border border-cream shadow-sm p-6 mb-5 flex items-center gap-4">
        <div className="w-16 h-16 bg-navy/10 rounded-full flex items-center justify-center text-3xl shrink-0">
          👤
        </div>
        <div className="flex-1">
          <p className="font-semibold text-navy">زائر</p>
          <p className="text-sm text-navy/50 mt-0.5">لم تسجّل دخولاً بعد</p>
        </div>
        <Link
          href="/auth/login"
          className="bg-teal text-cream text-sm px-4 py-2 rounded-lg hover:bg-teal/80 transition-colors font-medium"
        >
          دخول
        </Link>
      </div>

      {/* Mock sections */}
      <div className="flex flex-col gap-3">
        {[
          { label: "إعلاناتي", desc: "لا توجد إعلانات منشورة بعد" },
          { label: "المفضلة", desc: "لا توجد إعلانات محفوظة" },
          { label: "الإشعارات", desc: "لا توجد إشعارات" },
        ].map(({ label, desc }) => (
          <div
            key={label}
            className="bg-white rounded-xl border border-cream p-4 flex items-center justify-between"
          >
            <div>
              <p className="font-medium text-navy text-sm">{label}</p>
              <p className="text-xs text-navy/40 mt-0.5">{desc}</p>
            </div>
            <span className="text-navy/20 text-lg">←</span>
          </div>
        ))}
      </div>

      <p className="text-xs text-navy/30 text-center mt-8">
        نسخة تجريبية — المصادقة قيد التطوير
      </p>
    </div>
  );
}
