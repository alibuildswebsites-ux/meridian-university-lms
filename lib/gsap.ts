"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, useGSAP);

export function lockScrollRefresh() {
  document.documentElement.dataset.scrollLock = "1";
}

export function unlockScrollRefresh() {
  delete document.documentElement.dataset.scrollLock;
}

if (typeof document !== "undefined") {
  let refreshTimer: ReturnType<typeof setTimeout> | undefined;
  document.addEventListener("contentvisibilityautostatechange", () => {
    if (document.documentElement.dataset.scrollLock) return;
    clearTimeout(refreshTimer);
    refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 100);
  });
}

export { gsap, ScrollTrigger, useGSAP };
