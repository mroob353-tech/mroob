import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <header className="bg-cream text-navy sticky top-0 z-40 shadow border-b border-sand/30">
      <div className="max-w-6xl mx-auto px-4 h-24 grid grid-cols-3 items-center">

        {/* Right: navigation links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/browse" className="hover:text-teal transition-colors">
            تصفح الإعلانات
          </Link>
          <Link href="/auth/login" className="hover:text-teal transition-colors">
            دخول
          </Link>
          <Link href="/admin" className="hover:text-teal transition-colors text-navy/50">
            لوحة التحكم
          </Link>
        </nav>

        {/* Center: logo */}
        <div className="flex justify-center">
          <Link href="/">
            <Image
              src="/logo.png"
              alt="مرووب"
              height={80}
              width={123}
              className="object-contain h-20 w-auto"
              priority
            />
          </Link>
        </div>

        {/* Left: CTA links */}
        <nav className="hidden md:flex items-center gap-3 text-sm font-medium justify-end">
          <Link
            href="/auth/register"
            className="border border-navy text-navy px-4 py-1.5 rounded-lg hover:bg-navy/10 transition-colors"
          >
            تسجيل
          </Link>
          <Link
            href="/post-ad"
            className="bg-teal text-cream px-5 py-2 rounded-lg hover:bg-teal/80 transition-colors"
          >
            + أضف إعلان
          </Link>
        </nav>

        {/* Mobile: placeholder to keep logo centered */}
        <div className="md:hidden" />

      </div>
    </header>
  );
}
