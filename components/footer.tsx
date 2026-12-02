import Link from "next/link";
import { ArrowUpRight, ArrowUp, BookOpen } from "lucide-react";
import { UNIVERSITY } from "@/lib/university-data";

const FOOTER_LINKS = [
  { title: "Explore", links: [{ label: "Programmes", href: "/programs" }, { label: "Admissions", href: "/admissions" }, { label: "Research", href: "/research" }] },
  { title: "University", links: [{ label: "About Meridian", href: "/about" }, { label: "Campus life", href: "/campus" }, { label: "Contact", href: "/contact" }] },
  { title: "Learning", links: [{ label: "Student portal", href: "/login" }, { label: "Course workspace", href: "/portal/courses" }, { label: "Academic calendar", href: "/portal/calendar" }] },
];

export function Footer() {
  return <footer className="bg-hero text-white">
    <div className="mx-auto max-w-7xl border-x border-white/10">
      <div className="grid gap-10 px-6 py-14 sm:px-8 md:grid-cols-[1.3fr_2fr] lg:py-16">
        <div><Link href="/" className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-[10px] border border-white/20 bg-white/[.08]"><BookOpen className="h-4 w-4 text-purple-light"/></span><span className="font-display text-lg font-bold">{UNIVERSITY.name}</span></Link><p className="mt-5 max-w-sm text-sm leading-6 text-white/45">A place to question, create, and build what comes next. Discover a connected university experience.</p><Link href="/admissions" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-purple-light transition hover:text-white">Explore admissions <ArrowUpRight className="h-4 w-4" /></Link></div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">{FOOTER_LINKS.map((group) => <div key={group.title}><p className="font-mono text-[10px] uppercase tracking-[.18em] text-white/40">{group.title}</p><div className="mt-4 flex flex-col gap-3 text-sm text-white/65">{group.links.map((link) => <Link key={link.href} href={link.href} className="transition hover:text-white">{link.label}</Link>)}</div></div>)}</div>
      </div>
      <div className="border-t border-white/10 px-6 py-5 sm:px-8"><div className="flex flex-col gap-4 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between"><span>© {new Date().getFullYear()} {UNIVERSITY.name}. Demo identity and sample content.</span><div className="flex items-center gap-5"><Link href="/contact" className="hover:text-white/70">Contact</Link><a href="#top" className="inline-flex items-center gap-2 text-white/55 hover:text-white">Back to top <ArrowUp className="h-3.5 w-3.5" /></a></div></div></div>
    </div>
  </footer>;
}
