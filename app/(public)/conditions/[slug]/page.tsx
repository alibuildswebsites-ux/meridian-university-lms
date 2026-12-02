import { redirect } from "next/navigation";
export default async function LegacyConditionDetail({ params }: { params: Promise<{ slug: string }> }) { await params; redirect("/programs"); }
