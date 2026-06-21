"use client";
import { useState } from "react";
import Link from "next/link";

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
  });

  const update = (field: keyof typeof form, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-cream p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-navy mb-1">مرووب</h1>
          <p className="text-navy/50 text-sm">إنشاء حساب جديد مجاناً</p>
        </div>

        {/* Disclaimer */}
        <div className="bg-sand/10 border border-sand/30 rounded-xl p-3 mb-6 text-xs text-navy/60">
          ⚠️ مرووب منصة إعلانات فقط — لا تتحمل المنصة أي مسؤولية عن الصفقات
          بين البائع والمشتري
        </div>

        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => e.preventDefault()}
        >
          <div>
            <label className="block text-sm font-medium text-navy mb-1">
              الاسم الكامل
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              placeholder="محمد العلي"
              className="w-full border border-cream rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy mb-1">
              البريد الإلكتروني
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              placeholder="example@email.com"
              className="w-full border border-cream rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy mb-1">
              رقم الهاتف
            </label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              placeholder="+974 5000 0000"
              className="w-full border border-cream rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy mb-1">
              كلمة المرور
            </label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => update("password", e.target.value)}
              placeholder="••••••••"
              className="w-full border border-cream rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy mb-1">
              تأكيد كلمة المرور
            </label>
            <input
              type="password"
              value={form.confirm}
              onChange={(e) => update("confirm", e.target.value)}
              placeholder="••••••••"
              className="w-full border border-cream rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal text-sm"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-teal text-cream py-3 rounded-xl font-semibold hover:bg-teal/80 transition-colors mt-2"
          >
            إنشاء الحساب
          </button>
        </form>

        <p className="text-center text-sm text-navy/60 mt-6">
          لديك حساب بالفعل؟{" "}
          <Link
            href="/auth/login"
            className="text-teal hover:underline font-medium"
          >
            سجّل دخولك
          </Link>
        </p>
      </div>
    </div>
  );
}
