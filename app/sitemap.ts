import type { MetadataRoute } from "next";
import { UNIVERSITY, PROGRAMMES } from "@/lib/university-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = UNIVERSITY.siteUrl;
  const publicRoutes = ["", "/about", "/programs", "/admissions", "/research", "/campus", "/contact", "/login"];
  return [
    ...publicRoutes.map((route) => ({ url: `${base}${route}`, changeFrequency: "monthly" as const, priority: route === "" ? 1 : 0.75 })),
    ...PROGRAMMES.map((programme) => ({ url: `${base}/programs/${programme.slug}`, changeFrequency: "monthly" as const, priority: 0.65 })),
  ];
}
