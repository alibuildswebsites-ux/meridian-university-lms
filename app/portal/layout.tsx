import type { ReactNode } from "react";
import { PortalShell } from "@/components/lms/portal-shell";
import { requireUserContext } from "@/lib/supabase/access";

export default async function LearningPortalLayout({ children }: Readonly<{ children: ReactNode }>) {
  const context = await requireUserContext();
  return <PortalShell userName={context.profile?.full_name || context.email.split("@")[0] || "Learner"} email={context.email} role={context.role}>{children}</PortalShell>;
}
