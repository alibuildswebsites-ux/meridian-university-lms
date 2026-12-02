"use client";

import type { MouseEvent } from "react";
import { gsap, lockScrollRefresh, unlockScrollRefresh } from "@/lib/gsap";

export function scrollToTop(event: MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
  const root = document.documentElement;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo({ top: 0, behavior: "auto" });
    return;
  }
  const previous = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  lockScrollRefresh();
  gsap.to(window, {
    scrollTo: { y: 0, autoKill: false },
    duration: 0.9,
    ease: "power3.inOut",
    onComplete: () => {
      root.style.scrollBehavior = previous;
      unlockScrollRefresh();
    },
    onInterrupt: () => {
      root.style.scrollBehavior = previous;
      unlockScrollRefresh();
    },
  });
}
