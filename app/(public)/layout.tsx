import type { ReactNode } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export default function PublicLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <><Header /><div id="top">{children}</div><Footer /></>;
}
