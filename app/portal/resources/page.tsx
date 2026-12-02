import { ExternalLink, Library } from "lucide-react";
import { PortalPageHeading } from "@/components/lms/portal-ui";
import { requireUserContext } from "@/lib/supabase/access";
import type { ResourceRecord } from "@/lib/supabase/types";

export default async function ResourcesPage() {
  const { supabase } = await requireUserContext();
  const { data: resources, error } = await supabase.from("learning_resources").select("id, title, description, resource_type, resource_url, storage_path, created_at, courses(code, title)").order("created_at", { ascending: false });
  return <main><PortalPageHeading eyebrow="Learning / Library" title="Learning resources" description="Course materials and supporting references published for your enrolled modules." action={<span className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-2 text-[10px] text-muted"><Library className="h-3.5 w-3.5 text-purple"/>{resources?.length ?? 0} resources</span>}/>
    {error ? <p className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">{error.message}</p> : null}
    <div className="grid gap-3 md:grid-cols-2">{((resources ?? []) as unknown as ResourceRecord[]).map((item) => <article key={item.id} className="portal-card flex items-start gap-3 p-4"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-purple-soft text-purple"><Library className="h-4 w-4"/></span><div className="min-w-0 flex-1"><p className="font-mono text-[8px] uppercase tracking-[.13em] text-purple">{item.courses?.code ?? "Course"} · {item.resource_type}</p><h2 className="mt-1 text-xs font-semibold">{item.title}</h2><p className="mt-1 text-[10px] leading-5 text-muted">{item.description || "No description provided."}</p>{item.resource_url ? <a href={item.resource_url} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-[10px] font-semibold text-purple">Open resource <ExternalLink className="h-3 w-3"/></a> : item.storage_path ? <p className="mt-3 text-[9px] text-muted">Stored resource · ask course staff for access</p> : null}</div></article>)}</div>
    {!error && (resources ?? []).length === 0 ? <div className="rounded-2xl border border-dashed border-border bg-white px-6 py-16 text-center"><Library className="mx-auto h-7 w-7 text-purple/60"/><h2 className="mt-4 font-display text-base font-semibold">No materials have been shared</h2><p className="mx-auto mt-2 max-w-md text-xs leading-6 text-muted">Your instructors will publish lecture notes, links, and other course materials here.</p></div> : null}
  </main>;
}
