import type { MetadataRoute } from "next";
import { UNIVERSITY } from "@/lib/university-data";

export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/portal/"] }], sitemap: `${UNIVERSITY.siteUrl}/sitemap.xml` };
}
