import { MessageSquare } from "lucide-react";
import { MessageInbox } from "@/components/lms/message-inbox";
import { PortalPageHeading } from "@/components/lms/portal-ui";

export default function MessagesPage() {
  return <main><PortalPageHeading eyebrow="Learning / Communication" title="Messages & announcements" description="Keep course updates and university notices easy to find." action={<span className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-2 text-[10px] text-muted"><MessageSquare className="h-3.5 w-3.5 text-purple" />3 sample messages</span>} /><MessageInbox /></main>;
}
