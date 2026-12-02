import { PortalDashboard } from "@/components/lms/portal-dashboard";
import type { DemoRole } from "@/lib/demo-data/lms";

export default async function PortalHome({ searchParams }: { searchParams: Promise<{ role?: string }> }) {
  const params = await searchParams;
  const role = params.role === "faculty" || params.role === "admin" ? params.role : "student";
  return <PortalDashboard initialRole={role as DemoRole} />;
}
