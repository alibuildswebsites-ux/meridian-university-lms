import type { ReactNode } from "react";
import { PortalShell } from "@/components/lms/portal-shell";

export default function LearningPortalLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <PortalShell>{children}</PortalShell>;
}
