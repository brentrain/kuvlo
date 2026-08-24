"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabaseClient";

type Profile = { plan?: string; subscription_status?: string | null; polar_subscription_id?: string | null };

export default function BillingPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile>({});
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const authorizedFetch = async (url: string, init?: RequestInit) => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) throw new Error("Please sign in again.");
    return fetch(url, { ...init, headers: { ...init?.headers, Authorization: `Bearer ${session.access_token}` } });
  };

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push("/auth"); return; }
      const { data } = await supabase.from("company_profiles").select("plan,subscription_status,polar_subscription_id").eq("user_id", user.id).maybeSingle();
      setProfile(data || {});
      setLoading(false);
    }
    load();
  }, [router]);

  async function begin(endpoint: string) {
    setBusy(true); setError(null);
    try {
      const response = await authorizedFetch(endpoint, { method: "POST" });
      const result = await response.json();
      if (!response.ok || !result.url) throw new Error(result.error || "Could not continue.");
      window.location.href = result.url;
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not continue.");
      setBusy(false);
    }
  }

  if (loading) return <div className="p-6 text-slate-200">Loading billing…</div>;
  const pro = profile.plan === "pro";
  const hasPolarSubscription = Boolean(profile.polar_subscription_id);

  return (
    <div className="space-y-6 p-3 text-center sm:p-6">
      <div className="mx-auto max-w-2xl">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-300">Billing</p>
        <h1 className="mt-2 text-3xl font-black text-white">Your Kuvlo subscription</h1>
        <p className="mt-2 text-slate-300">Upgrade Kuvlo when you need more than five clients. Polar securely handles subscription checkout and management.</p>
      </div>
      {error && <div className="rounded-xl border border-rose-400/30 bg-rose-400/10 p-4 text-rose-200">{error}</div>}
      <div className="mx-auto w-full max-w-2xl">
        <section className="rounded-2xl border border-white/10 bg-slate-900/80 p-5">
          <div className="flex flex-col items-center justify-center gap-3"><h2 className="text-xl font-bold text-white">Your Kuvlo plan</h2><span className="rounded-full bg-cyan-300 px-3 py-1 text-xs font-black uppercase text-slate-950">{pro ? "Pro" : "Free"}</span></div>
          <p className="mt-4 text-slate-300">{pro ? "Unlimited clients and full access to Kuvlo." : "Use every core tool with up to 5 clients. Upgrade to Kuvlo Pro for $29/month when you are ready."}</p>
          <button onClick={() => begin(hasPolarSubscription ? "/api/billing/portal" : "/api/billing/checkout")} disabled={busy} className="mt-6 w-full rounded-xl bg-gradient-to-r from-cyan-300 to-sky-400 px-5 py-3 font-black text-slate-950 disabled:opacity-50">{busy ? "Opening…" : hasPolarSubscription ? "Manage subscription" : "Upgrade to Pro"}</button>
          {profile.subscription_status && <p className="mt-3 text-xs text-slate-400">Subscription status: {profile.subscription_status.replaceAll("_", " ")}</p>}
        </section>
      </div>
      <p className="text-xs text-slate-400">Kuvlo never stores card numbers. Polar securely handles checkout and payment details.</p>
    </div>
  );
}
