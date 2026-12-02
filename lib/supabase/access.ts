import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type AppRole = "student" | "faculty" | "admin";

export async function getUserContext() {
  const supabase = await createClient();
  const { data: claimsData, error: claimsError } = await supabase.auth.getClaims();
  if (claimsError || !claimsData?.claims || typeof claimsData.claims.sub !== "string") return null;
  const userId = claimsData.claims.sub;

  const [{ data: profile }, { data: roleRows }] = await Promise.all([
    supabase.from("profiles").select("id, full_name, avatar_url, programme").eq("id", userId).maybeSingle(),
    supabase.from("user_roles").select("role").eq("user_id", userId),
  ]);

  const roles = (roleRows ?? []).map((item: { role: AppRole }) => item.role);
  const role: AppRole = roles.includes("admin") ? "admin" : roles.includes("faculty") ? "faculty" : "student";
  return { supabase, userId, profile, roles, role, email: typeof claimsData.claims.email === "string" ? claimsData.claims.email : "" };
}

export async function requireUserContext() {
  const context = await getUserContext();
  if (!context) redirect("/login");
  return context;
}

export async function requireRole(allowed: AppRole[]) {
  const context = await requireUserContext();
  if (!allowed.some((role) => context.roles.includes(role))) redirect("/portal");
  return context;
}
