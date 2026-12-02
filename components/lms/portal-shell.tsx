"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, BookOpen, CalendarDays, ChevronRight, ClipboardList, GraduationCap, LayoutDashboard, Library, LogOut, Menu, MessageSquare, Settings2, ShieldCheck, UsersRound, X } from "lucide-react";
import { UNIVERSITY } from "@/lib/university-data";

const PRIMARY_LINKS = [
  { href: "/portal", label: "Overview", icon: LayoutDashboard },
  { href: "/portal/courses", label: "My courses", icon: BookOpen },
  { href: "/portal/assignments", label: "Assignments", icon: ClipboardList, count: "2" },
  { href: "/portal/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/portal/grades", label: "Grades", icon: GraduationCap },
  { href: "/portal/resources", label: "Resources", icon: Library },
  { href: "/portal/messages", label: "Messages", icon: MessageSquare, count: "2" },
];

const WORKSPACE_LINKS = [
  { href: "/portal/faculty", label: "Faculty tools", icon: UsersRound },
  { href: "/portal/admin", label: "Administration", icon: ShieldCheck },
];

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return <>
    <div className="px-3"><p className="px-3 pb-2 font-mono text-[9px] uppercase tracking-[.17em] text-white/35">Learning</p>{PRIMARY_LINKS.map((item) => { const active = item.href === "/portal" ? pathname === "/portal" : pathname.startsWith(item.href); return <Link key={item.href} href={item.href} onClick={onNavigate} className={`mb-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-[12px] font-medium transition ${active ? "bg-white/[.11] text-white shadow-[inset_2px_0_0_#8f7be5]" : "text-white/55 hover:bg-white/[.06] hover:text-white"}`}><item.icon className={`h-4 w-4 ${active ? "text-purple-light" : "text-white/40"}`} /><span className="flex-1">{item.label}</span>{item.count ? <span className="rounded-full bg-purple/80 px-1.5 py-0.5 font-mono text-[9px] text-white">{item.count}</span> : null}</Link>; })}</div>
    <div className="mt-7 border-t border-white/10 px-3 pt-6"><p className="px-3 pb-2 font-mono text-[9px] uppercase tracking-[.17em] text-white/35">Workspaces</p>{WORKSPACE_LINKS.map((item) => { const active = pathname.startsWith(item.href); return <Link key={item.href} href={item.href} onClick={onNavigate} className={`mb-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-[12px] font-medium transition ${active ? "bg-white/[.11] text-white shadow-[inset_2px_0_0_#8f7be5]" : "text-white/55 hover:bg-white/[.06] hover:text-white"}`}><item.icon className={`h-4 w-4 ${active ? "text-purple-light" : "text-white/40"}`} />{item.label}</Link>; })}</div>
  </>;
}

export function PortalShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  return <div className="portal-shell flex min-h-screen bg-[#f7f7f9]">
    <aside className="hidden w-[250px] shrink-0 flex-col bg-[#0b0a0f] text-white lg:flex">
      <div className="border-b border-white/10 px-5 py-5"><Link href="/" className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-xl border border-white/15 bg-white/[.07] font-display text-sm font-extrabold">M</span><span><span className="block font-display text-sm font-bold">{UNIVERSITY.name}</span><span className="mt-0.5 block font-mono text-[8px] uppercase tracking-[.18em] text-white/35">Learning environment</span></span></Link></div>
      <div className="portal-scrollbar flex-1 overflow-y-auto py-6"><NavLinks /></div>
      <div className="border-t border-white/10 p-4"><div className="rounded-xl border border-white/10 bg-white/[.04] p-3"><p className="font-mono text-[8px] uppercase tracking-[.16em] text-purple-light">Demo environment</p><p className="mt-2 text-[10px] leading-5 text-white/45">Sample records only. No authenticated session is active.</p></div><Link href="/" className="mt-4 flex items-center gap-2 px-2 py-2 text-[11px] text-white/45 transition hover:text-white"><ArrowLeft className="h-3.5 w-3.5" />Back to public website</Link></div>
    </aside>
    <div className="min-w-0 flex-1">
      <header className="sticky top-0 z-30 flex h-[68px] items-center justify-between border-b border-border bg-white/90 px-4 backdrop-blur-xl sm:px-7 lg:px-9">
        <div className="flex items-center gap-3"><button type="button" onClick={() => setMobileOpen(true)} className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted lg:hidden" aria-label="Open portal navigation"><Menu className="h-4 w-4" /></button><div><p className="font-mono text-[9px] uppercase tracking-[.15em] text-muted">Meridian / Learning</p><p className="mt-0.5 text-xs font-semibold">Academic workspace</p></div></div>
        <div className="flex items-center gap-3"><span className="hidden rounded-full border border-purple/15 bg-purple-soft px-3 py-1.5 font-mono text-[9px] uppercase tracking-[.12em] text-purple sm:inline-flex">Preview mode</span><div className="grid h-9 w-9 place-items-center rounded-full bg-[#211a35] font-display text-[10px] font-bold text-white">MU</div><div className="hidden sm:block"><p className="text-xs font-semibold">Demo account</p><p className="text-[10px] text-muted">Role-based preview</p></div><Link href="/login" aria-label="Return to demo role selection" className="ml-1 grid h-8 w-8 place-items-center rounded-lg text-muted transition hover:bg-surface-2 hover:text-purple"><Settings2 className="h-4 w-4" /></Link></div>
      </header>
      <div className="mx-auto max-w-[1500px] px-4 py-6 sm:px-7 sm:py-8 lg:px-9">{children}</div>
    </div>
    {mobileOpen ? <div className="fixed inset-0 z-50 flex lg:hidden"><button type="button" className="absolute inset-0 bg-black/45" aria-label="Close navigation overlay" onClick={() => setMobileOpen(false)} /><aside className="animate-mobile-in relative flex w-[min(85vw,300px)] flex-col bg-[#0b0a0f] text-white"><div className="flex items-center justify-between border-b border-white/10 px-5 py-5"><span className="font-display text-sm font-bold">{UNIVERSITY.name}</span><button type="button" onClick={() => setMobileOpen(false)} aria-label="Close navigation" className="grid h-8 w-8 place-items-center rounded-lg text-white/60 hover:bg-white/10"><X className="h-4 w-4" /></button></div><div className="flex-1 overflow-y-auto py-6"><NavLinks onNavigate={() => setMobileOpen(false)} /></div><div className="border-t border-white/10 p-4"><Link href="/" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 text-[11px] text-white/55"><LogOut className="h-3.5 w-3.5" />Back to university website <ChevronRight className="ml-auto h-3.5 w-3.5" /></Link></div></aside></div> : null}
  </div>;
}
