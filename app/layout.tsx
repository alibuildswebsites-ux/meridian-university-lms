import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, Plus_Jakarta_Sans, Roboto_Mono } from "next/font/google";
import "./globals.css";
import { UNIVERSITY } from "@/lib/university-data";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], display: "swap" });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });
const mono = Roboto_Mono({ variable: "--font-roboto-mono", subsets: ["latin"], weight: ["400", "500"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? UNIVERSITY.siteUrl),
  title: { default: `${UNIVERSITY.name} | A place to think bigger`, template: `%s | ${UNIVERSITY.name}` },
  description: UNIVERSITY.description,
  applicationName: UNIVERSITY.name,
  creator: UNIVERSITY.name,
  publisher: UNIVERSITY.name,
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }, { url: "/favicon.ico" }], apple: "/apple-touch-icon.png" },
  openGraph: { title: UNIVERSITY.name, description: UNIVERSITY.description, type: "website", siteName: UNIVERSITY.name, locale: "en_US", images: [{ url: "/og.png", width: 1200, height: 630, alt: "Meridian University — A place to think bigger" }] },
  twitter: { card: "summary_large_image", title: UNIVERSITY.name, description: UNIVERSITY.description, images: ["/og.png"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0b0a0f" };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en" className={`${jakarta.variable} ${inter.variable} ${mono.variable} antialiased`}><body className="min-h-full">{children}</body></html>;
}
