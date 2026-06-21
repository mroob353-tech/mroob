import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import DisclaimerBar from "@/components/DisclaimerBar";
import Navbar from "@/components/Navbar";
import BottomNav from "@/components/BottomNav";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
});

export const metadata: Metadata = {
  title: "مرووب — إعلانات قطر",
  description: "منصة إعلانات مبوبة لسوق قطر",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className="min-h-screen flex flex-col bg-cream text-navy">
        <Navbar />
        <main className="flex-1 pb-16 md:pb-0">{children}</main>
        <BottomNav />
        <DisclaimerBar />
      </body>
    </html>
  );
}
