import type { MetadataRoute } from "next";
import { UNIVERSITY } from "@/lib/university-data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: UNIVERSITY.name,
    short_name: UNIVERSITY.shortName,
    description: UNIVERSITY.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f7f7f9",
    theme_color: "#5a44c4",
    lang: "en",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "maskable" }],
  };
}
