"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, BookOpen, Menu, X } from "lucide-react";
import { UNIVERSITY } from "@/lib/university-data";

const NAV_ITEMS = [
  { label: "Programmes", href: "/programs" },
  { label: "Admissions", href: "/admissions" },
  { label: "Research", href: "/research" },
  { label: "Campus life", href: "/campus" },
  { label: "About", href: "/about" },
] as const;

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return <>
    <header className="sticky top-0 z-50 w-full bg-[#0a0812] text-white shadow-[0_1px_0_rgba(255,255,255,.08)]">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex h-[68px] items-center justify-between gap-4">
          <Link href="/" className="flex shrink-0 items-center gap-3" aria-label={`${UNIVERSITY.name} home`}>
            <span className="grid h-9 w-9 place-items-center rounded-[10px] border border-white/20 bg-white/[.08]"><BookOpen className="h-4 w-4 text-purple-light"/></span>
            <span><span className="block font-display text-[15px] font-bold leading-tight tracking-[-.02em]">{UNIVERSITY.name}</span><span className="mt-0.5 block font-mono text-[9px] uppercase tracking-[.2em] text-white/40">Learn · Discover · Advance</span></span>
          </Link>
          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => <Link key={item.href} href={item.href} className="rounded-full px-3 py-2 font-mono text-[12px] font-medium text-white/65 transition-colors hover:bg-white/[.06] hover:text-white">{item.label}</Link>)}
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/login" className="hidden h-10 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-white/75 transition hover:text-white sm:inline-flex">LMS sign in</Link>
            <Link href="/admissions" className="hidden h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-[#14111a] transition hover:bg-purple-light hover:text-white md:inline-flex">Apply now <ArrowUpRight className="h-4 w-4" /></Link>
            <button type="button" onClick={() => setMobileOpen((value) => !value)} aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/80 transition hover:bg-white/10 xl:hidden">{mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
          </div>
        </div>
      </div>
    </header>
    {mobileOpen ? <div className="animate-mobile-in fixed inset-0 top-[68px] z-40 overflow-y-auto bg-[#0b0a0f] text-white xl:hidden">
      <nav aria-label="Mobile navigation" className="px-6 pb-8 pt-5">
        {NAV_ITEMS.map((item, index) => <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} className="flex items-center justify-between border-b border-white/10 py-5 font-display text-xl font-semibold"><span><span className="mr-4 font-mono text-[10px] text-purple-light">0{index + 1}</span>{item.label}</span><ArrowUpRight className="h-4 w-4 text-white/40" /></Link>)}
        <div className="mt-7 grid gap-3"><Link href="/login" onClick={() => setMobileOpen(false)} className="flex h-12 items-center justify-center rounded-full border border-white/20 text-sm font-semibold">LMS sign in</Link><Link href="/admissions" onClick={() => setMobileOpen(false)} className="flex h-12 items-center justify-center gap-2 rounded-full bg-purple px-4 text-sm font-semibold text-white">Start your application <ArrowUpRight className="h-4 w-4" /></Link></div>
      </nav>
    </div> : null}
  </>;
}
