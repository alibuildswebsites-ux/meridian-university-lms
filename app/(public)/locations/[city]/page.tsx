import { redirect } from "next/navigation";
export default async function LegacyLocationRoute({ params }: { params: Promise<{ city: string }> }) { await params; redirect("/campus"); }
