"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff, LoaderCircle, LockKeyhole, Mail, UserRound } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Mode = "signin" | "signup";

export function AuthForm() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("signin");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const supabase = createClient();
      if (mode === "signup") {
        const { data, error: authError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { full_name: fullName.trim() },
            emailRedirectTo: `${window.location.origin}/auth/callback?next=/portal`,
          },
        });
        if (authError) throw authError;
        if (data.session) {
          router.replace("/portal");
          router.refresh();
          return;
        }
        setMessage("Your account has been created. Check your email to confirm the address, then sign in.");
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (authError) throw authError;
        router.replace("/portal");
        router.refresh();
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Authentication failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }


  return <div>
    <div className="grid grid-cols-2 rounded-xl border border-border bg-surface-2 p-1">
      <button type="button" onClick={() => { setMode("signin"); setError(""); setMessage(""); }} className={`h-10 rounded-lg text-xs font-semibold transition ${mode === "signin" ? "bg-white text-foreground shadow-sm" : "text-muted hover:text-foreground"}`}>Sign in</button>
      <button type="button" onClick={() => { setMode("signup"); setError(""); setMessage(""); }} className={`h-10 rounded-lg text-xs font-semibold transition ${mode === "signup" ? "bg-white text-foreground shadow-sm" : "text-muted hover:text-foreground"}`}>Create account</button>
    </div>

    <div className="my-5 flex items-center gap-3"><span className="h-px flex-1 bg-border"/><span className="font-mono text-[9px] uppercase tracking-[.14em] text-muted">email account</span><span className="h-px flex-1 bg-border"/></div>

    <form onSubmit={handleSubmit} className="space-y-4">
      {mode === "signup" ? <label className="block text-xs font-semibold">Full name<span className="relative mt-2 block"><UserRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"/><input required autoComplete="name" value={fullName} onChange={(event) => setFullName(event.target.value)} className="portal-input h-12 pl-10" placeholder="Your name"/></span></label> : null}
      <label className="block text-xs font-semibold">University email<span className="relative mt-2 block"><Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"/><input required type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} className="portal-input h-12 pl-10" placeholder="you@example.edu"/></span></label>
      <label className="block text-xs font-semibold">Password<span className="relative mt-2 block"><LockKeyhole className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"/><input required minLength={8} type={showPassword ? "text" : "password"} autoComplete={mode === "signup" ? "new-password" : "current-password"} value={password} onChange={(event) => setPassword(event.target.value)} className="portal-input h-12 pl-10 pr-11" placeholder="At least 8 characters"/><button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted"><Eye className={showPassword ? "hidden" : "h-4 w-4"}/><EyeOff className={showPassword ? "h-4 w-4" : "hidden"}/></button></span></label>
      {error ? <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-[11px] leading-5 text-red-700">{error}</p> : null}
      {message ? <p role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-[11px] leading-5 text-emerald-800">{message}</p> : null}
      <button type="submit" disabled={busy} className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-purple text-xs font-semibold text-white transition hover:bg-[#4f3aae] disabled:cursor-not-allowed disabled:opacity-60">{busy ? <LoaderCircle className="h-4 w-4 animate-spin"/> : null}{mode === "signin" ? "Sign in to learning portal" : "Create student account"}{!busy ? <ArrowRight className="h-4 w-4"/> : null}</button>
    </form>
    <p className="mt-5 text-[10px] leading-5 text-muted">New accounts receive student access by default. Faculty and administrator privileges are assigned separately by an authorised administrator.</p>
  </div>;
}
