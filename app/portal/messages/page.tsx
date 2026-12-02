import { MessageSquare, Send } from "lucide-react";
import { PortalPageHeading } from "@/components/lms/portal-ui";
import { requireUserContext } from "@/lib/supabase/access";
import type { MessageRecord } from "@/lib/supabase/types";

export default async function MessagesPage() {
  const { supabase, userId } = await requireUserContext();
  const { data: messages, error } = await supabase.from("direct_messages").select("id, sender_id, recipient_id, subject, body, is_read, sent_at").or(`sender_id.eq.${userId},recipient_id.eq.${userId}`).order("sent_at", { ascending: false }).limit(100);
  return <main><PortalPageHeading eyebrow="Learning / Communication" title="Messages" description="Private messages sent to or received by your authenticated account." action={<span className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-2 text-[10px] text-muted"><MessageSquare className="h-3.5 w-3.5 text-purple"/>{messages?.length ?? 0} messages</span>}/>
    {error ? <p className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">{error.message}</p> : null}
    <div className="space-y-3">{((messages ?? []) as unknown as MessageRecord[]).map((message) => { const outgoing = message.sender_id === userId; return <article key={message.id} className="portal-card p-5"><div className="flex flex-wrap items-start justify-between gap-3"><div><span className={`rounded-full px-2.5 py-1 font-mono text-[8px] uppercase tracking-[.12em] ${outgoing ? "bg-surface-2 text-muted" : "bg-purple-soft text-purple"}`}>{outgoing ? "Sent" : "Received"}</span><h2 className="mt-3 font-display text-sm font-semibold">{message.subject}</h2><p className="mt-1 text-[9px] text-muted">{outgoing ? "To" : "From"}: {outgoing ? message.recipient_id : message.sender_id}</p></div><div className="text-right"><p className="text-[9px] text-muted">{new Date(message.sent_at).toLocaleString()}</p>{!outgoing && !message.is_read ? <span className="mt-2 inline-block rounded-full bg-emerald-50 px-2 py-1 text-[8px] font-semibold text-emerald-700">Unread</span> : null}</div></div><p className="mt-4 whitespace-pre-line text-[11px] leading-6 text-muted">{message.body}</p></article>; })}</div>
    {!error && (messages ?? []).length === 0 ? <div className="rounded-2xl border border-dashed border-border bg-white px-6 py-16 text-center"><Send className="mx-auto h-7 w-7 text-purple/60"/><h2 className="mt-4 font-display text-base font-semibold">No messages yet</h2><p className="mx-auto mt-2 max-w-md text-xs leading-6 text-muted">Messages from faculty and university staff will appear here when sent to your account.</p></div> : null}
    <p className="mt-5 rounded-xl border border-border bg-white p-4 text-[10px] leading-5 text-muted">Messaging is currently inbox-first. A directory and recipient picker will be enabled after the institution defines account discoverability and communication rules.</p>
  </main>;
}
