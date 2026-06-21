"use client";
import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-cream p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-navy mb-1">مرووب</h1>
          <p className="text-navy/50 text-sm">تسجيل الدخول لحسابك</p>
        </div>

        {/* Disclaimer */}
        <div className="bg-sand/10 border border-sand/30 rounded-xl p-3 mb-6 text-xs text-navy/60">
          ⚠️ مرووب منصة إعلانات فقط — لا تتحمل المنصة أي مسؤولية عن الصفقات
          بين البائع والمشتري
        </div>

        {submitted ? (
          <div className="bg-navy/5 border border-navy/15 rounded-xl p-5 text-center">
            <p className="text-2xl mb-3">🚧</p>
            <p className="font-semibold text-navy mb-1">نسخة تجريبية</p>
            <p className="text-navy/60 text-sm leading-relaxed">
              هذه نسخة تجريبية — لا يوجد تسجيل دخول حقيقي حالياً.
              المنصة قيد التطوير.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-4 text-sm text-teal hover:underline"
            >
              العودة
            </button>
          </div>
        ) : (
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-navy mb-1">
                البريد الإلكتروني
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@email.com"
                className="w-full border border-cream rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal text-sm"
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-sm font-medium text-navy">كلمة المرور</label>
                <button type="button" className="text-xs text-teal hover:underline">
                  نسيت كلمة المرور؟
                </button>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border border-cream rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-teal text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-navy text-cream py-3 rounded-xl font-semibold hover:bg-navy2 transition-colors mt-2"
            >
              دخول
            </button>
          </form>
        )}

        {!submitted && (
          <p className="text-center text-sm text-navy/60 mt-6">
            ليس لديك حساب؟{" "}
            <Link href="/auth/register" className="text-teal hover:underline font-medium">
              سجّل الآن
            </Link>
          </p>
        )}

        <div className="mt-4 text-center">
          <Link href="/" className="text-xs text-navy/40 hover:text-navy/60">
            العودة للرئيسية
          </Link>
        </div>
      </div>
    </div>
  );
}
