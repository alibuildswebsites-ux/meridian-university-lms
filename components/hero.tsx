"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowDownRight, ArrowUpRight, BookOpen, Orbit, Sparkles } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

export function Hero() {
  const scope = useRef<HTMLElement>(null);
  const reduce = usePrefersReducedMotion();

  useGSAP(() => {
    if (reduce || !scope.current) return;
    gsap.fromTo("[data-hero-item]", { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power3.out" });
    gsap.fromTo("[data-hero-stat]", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, delay: 0.35, ease: "power3.out" });
    gsap.fromTo("[data-orbit]", { rotate: -12, scale: 0.92, opacity: 0 }, { rotate: 0, scale: 1, opacity: 1, duration: 1.3, delay: 0.25, ease: "power2.out" });
  }, { scope, dependencies: [reduce] });

  return <section ref={scope} className="relative isolate overflow-hidden bg-background">
    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_-10%,rgba(90,68,196,.13),transparent_70%)]" />
    <div className="grid-pattern pointer-events-none absolute inset-0 opacity-55" />
    <div className="relative mx-auto max-w-7xl border-x border-border">
      <div className="grid min-h-[610px] items-center gap-10 px-6 py-16 sm:px-8 lg:grid-cols-[1.1fr_.9fr] lg:px-12 lg:py-20">
        <div className="relative z-10 max-w-3xl">
          <div data-hero-item className="inline-flex items-center gap-2 rounded-full border border-purple/20 bg-purple-soft px-3 py-1.5 font-mono text-[10px] uppercase tracking-[.16em] text-purple"><span className="h-1.5 w-1.5 rounded-full bg-purple" /> A connected university experience</div>
          <h1 data-hero-item className="mt-7 font-display text-[2.65rem] font-bold leading-[.99] tracking-[-.065em] text-foreground sm:text-6xl lg:text-[4.6rem]">A sharper way to <span className="text-purple">shape</span> what comes next.</h1>
          <p data-hero-item className="mt-6 max-w-xl text-[15px] leading-7 text-muted sm:text-lg">Bring your questions, ambition, and ideas. Discover programmes, learn alongside people who challenge you, and turn possibility into meaningful work.</p>
          <div data-hero-item className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/programs" className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-purple px-6 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#4f3aae]">Explore programmes <ArrowUpRight className="h-4 w-4" /></Link>
            <Link href="/admissions" className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border-strong bg-surface px-6 text-sm font-semibold text-foreground transition hover:-translate-y-0.5 hover:border-purple/50">How to apply <ArrowDownRight className="h-4 w-4" /></Link>
          </div>
          <div data-hero-item className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-muted"><span className="inline-flex items-center gap-2"><BookOpen className="h-4 w-4 text-purple" /> Learn with purpose</span><span className="inline-flex items-center gap-2"><Orbit className="h-4 w-4 text-purple" /> Think across disciplines</span><span className="inline-flex items-center gap-2"><Sparkles className="h-4 w-4 text-purple" /> Make ideas matter</span></div>
        </div>
        <div data-orbit className="relative mx-auto w-full max-w-[490px] py-5 lg:py-0">
          <div className="relative aspect-square overflow-hidden rounded-[34px] border border-white/15 bg-[#0b0a0f] p-5 text-white shadow-[0_35px_90px_-35px_rgba(39,28,80,.55)] sm:p-7">
            <div className="grid-pattern-dark pointer-events-none absolute inset-0 opacity-65" />
            <div className="absolute -right-14 -top-14 h-72 w-72 rounded-full bg-purple/25 blur-3xl" />
            <div className="relative flex h-full flex-col justify-between">
              <div className="flex items-start justify-between"><div><p className="font-mono text-[10px] uppercase tracking-[.2em] text-white/40">The Meridian approach</p><p className="mt-2 font-display text-xl font-semibold tracking-[-.03em]">Knowledge in motion.</p></div><span className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-white/[.05]"><Orbit className="h-5 w-5 text-purple-light" /></span></div>
              <div className="relative mx-auto my-5 grid aspect-square w-[76%] place-items-center">
                <div className="absolute inset-0 rounded-full border border-white/10" />
                <div className="absolute inset-[12%] rounded-full border border-dashed border-purple-light/45" />
                <div className="absolute inset-[26%] rounded-full border border-white/10" />
                <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/15 to-transparent" />
                <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                <div className="relative grid h-[38%] w-[38%] place-items-center rounded-[28px] border border-purple-light/50 bg-purple/25 shadow-[0_0_65px_rgba(143,123,229,.25)]"><span className="font-display text-5xl font-extrabold tracking-[-.08em]">M</span><span className="absolute -bottom-7 font-mono text-[8px] uppercase tracking-[.2em] text-purple-light">Curiosity</span></div>
                <span className="absolute left-[9%] top-[25%] h-2.5 w-2.5 rounded-full bg-purple-light shadow-[0_0_18px_4px_rgba(143,123,229,.35)]" />
                <span className="absolute bottom-[17%] right-[12%] h-2 w-2 rounded-full bg-white/70" />
                <span className="absolute right-[7%] top-[28%] h-1.5 w-1.5 rounded-full bg-purple-light/70" />
              </div>
              <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-5">
                {[{ n: "01", t: "Discover" }, { n: "02", t: "Develop" }, { n: "03", t: "Contribute" }].map((item) => <div key={item.n}><p className="font-mono text-[9px] text-purple-light">{item.n}</p><p className="mt-1 text-xs font-semibold text-white/75">{item.t}</p></div>)}
              </div>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-4 rounded-2xl border border-border bg-surface px-4 py-3 shadow-[0_18px_45px_-25px_rgba(20,15,40,.3)] sm:-left-8"><p className="font-mono text-[9px] uppercase tracking-[.16em] text-muted">Learning, connected</p><p className="mt-1 text-sm font-semibold">Ideas into impact.</p></div>
        </div>
      </div>
      <div className="grid grid-cols-3 border-t border-border">
        {[{ value: "06", label: "Featured programmes" }, { value: "05", label: "Academic areas" }, { value: "03", label: "Learning pathways" }].map((stat) => <div key={stat.label} data-hero-stat className="border-r border-border px-3 py-5 text-center last:border-r-0 sm:py-6"><p className="font-mono text-2xl font-extrabold tracking-[-.04em] text-purple sm:text-3xl">{stat.value}</p><p className="mt-1 text-[10px] text-muted sm:text-sm">{stat.label}</p></div>)}
      </div>
    </div>
  </section>;
}
