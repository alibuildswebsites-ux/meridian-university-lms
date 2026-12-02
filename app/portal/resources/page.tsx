import { Library } from "lucide-react";
import { ResourceLibrary } from "@/components/lms/resource-library";
import { PortalPageHeading } from "@/components/lms/portal-ui";

export default function ResourcesPage() {
  return <main><PortalPageHeading eyebrow="Learning / Library" title="Learning resources" description="Find course materials, study references, and supporting documents in one place." action={<span className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-2 text-[10px] text-muted"><Library className="h-3.5 w-3.5 text-purple" />5 sample resources</span>} /><ResourceLibrary /></main>;
}
