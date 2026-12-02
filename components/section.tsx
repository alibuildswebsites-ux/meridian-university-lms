import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionProps = { id?: string; ariaLabelledby?: string; children: ReactNode; className?: string; containerClassName?: string; dark?: boolean };
export function Section({ id, ariaLabelledby, children, className, containerClassName, dark = false }: SectionProps) {
  return <section id={id} aria-labelledby={ariaLabelledby} className={cn("relative scroll-mt-20 border-b py-20 sm:py-24 lg:py-28", dark ? "border-white/10 bg-hero text-hero-text" : "border-border bg-background", className)}>
    <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8", containerClassName)}>{children}</div>
  </section>;
}
export function SectionHeading({ eyebrow, title, description, align = "left", id, dark = false }: { eyebrow?: string; title: string; description?: string; align?: "left" | "center"; id?: string; dark?: boolean }) {
  return <div className={cn("mb-12 flex max-w-3xl flex-col gap-4", align === "center" && "mx-auto items-center text-center")}>
    {eyebrow ? <p className={cn("font-mono text-[11px] font-medium uppercase tracking-[0.18em]", dark ? "text-purple-light" : "text-purple")}>{eyebrow}</p> : null}
    <h2 id={id} className={cn("font-display text-3xl font-bold leading-[1.06] tracking-[-0.04em] sm:text-4xl lg:text-5xl", dark ? "text-white" : "text-foreground")}>{title}</h2>
    {description ? <p className={cn("max-w-2xl text-[15px] leading-7", dark ? "text-white/60" : "text-muted")}>{description}</p> : null}
  </div>;
}
