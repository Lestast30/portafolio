"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="flex justify-between items-center px-12 py-6 border-b border-white/5 sticky top-0 bg-[#0e0e0e] z-10">
      <span className="text-sm font-medium tracking-widest text-white/40">ECV</span>
      <div className="flex gap-8">
        <Link href="/" className={`text-sm transition-colors ${pathname === "/" ? "text-white" : "text-white/40 hover:text-white"}`}>
          Inicio
        </Link>
        <Link href="/about" className={`text-sm transition-colors ${pathname === "/about" ? "text-white" : "text-white/40 hover:text-white"}`}>
          Acerca de
        </Link>
        <Link href="/work" className={`text-sm transition-colors ${pathname === "/work" ? "text-white" : "text-white/40 hover:text-white"}`}>
          Trabajo
        </Link>
      </div>
    </nav>
  );
}