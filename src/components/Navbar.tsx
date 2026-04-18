"use client";
import Link from "next/link";
export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-dark/90 backdrop-blur">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 bg-brand rounded flex items-center justify-center text-white text-xs font-bold">C</div>
          <span className="text-sm font-semibold tracking-tight">ConvertHub</span>
        </Link>
        <div className="flex items-center gap-5 text-sm text-neutral-400">
          <Link href="/converters" className="hover:text-white transition-colors">Converters</Link>
          <Link href="/downloaders" className="hover:text-white transition-colors">Downloaders</Link>
          <a href="https://github.com/ajmaliifthikar-ux" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">GitHub</a>
        </div>
      </div>
    </nav>
  );
}
