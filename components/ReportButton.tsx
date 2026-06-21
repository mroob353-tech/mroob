"use client";
import { useState } from "react";

export default function ReportButton({ productId }: { productId: string }) {
  const [step, setStep] = useState<"idle" | "confirm" | "done">("idle");

  if (step === "done") {
    return (
      <div className="flex items-center gap-2 text-sm text-navy/60 bg-sand/20 rounded-xl px-4 py-3">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-sand shrink-0">
          <path d="M5 13l4 4L19 7" />
        </svg>
        تم إرسال البلاغ — سنراجعه قريباً
      </div>
    );
  }

  if (step === "confirm") {
    return (
      <div className="border border-red-200 rounded-xl p-4 bg-red-50/50">
        <p className="text-sm text-navy/80 mb-3 font-medium">هل تريد الإبلاغ عن هذا الإعلان؟</p>
        <div className="flex gap-2">
          <button
            onClick={() => setStep("done")}
            className="flex-1 bg-red-500 text-white text-sm py-2 rounded-lg hover:bg-red-600 transition-colors font-medium"
          >
            نعم، أبلّغ عنه
          </button>
          <button
            onClick={() => setStep("idle")}
            className="flex-1 border border-cream text-navy/60 text-sm py-2 rounded-lg hover:bg-cream transition-colors"
          >
            إلغاء
          </button>
        </div>
      </div>
    );
  }

  return (
    <button
      onClick={() => setStep("confirm")}
      className="flex items-center gap-2 text-sm text-navy/40 hover:text-red-500 transition-colors group"
      aria-label={`الإبلاغ عن الإعلان ${productId}`}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
        <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
        <line x1="4" y1="22" x2="4" y2="15" />
      </svg>
      الإبلاغ عن الإعلان
    </button>
  );
}
