"use client";
import Link from "next/link";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "@/lib/auth-client";
import { clearJwtCache, api } from "@/lib/api";
import { inputCls, btn } from "@/lib/useMe";
import { toast } from "@/components/Toast";

function LoginInner() {
  const router = useRouter();
  const sp = useSearchParams();
  const [f, setF] = useState({ email: "", password: "" });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  async function submit(e: any) {
    e.preventDefault(); setBusy(true); setErr("");
    const { error } = await signIn.email({ email: f.email, password: f.password });
    setBusy(false);
    if (error) { setErr(error.message || "Login failed"); toast(error.message || "Login failed", false); return; }
    clearJwtCache();
    toast("Welcome back!");
    const next = sp.get("next");
    if (next) { router.push(next); return; }
    try {
      const me = await api("/api/users/me");
      router.push(me.role === "admin" ? "/dashboard/admin" : me.role === "seller" ? "/dashboard/seller" : "/dashboard/user");
    } catch { router.push("/"); }
    router.refresh();
  }
  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <div className="rounded-3xl border border-[#DECBB4] bg-[#FFFBF4] p-7 shadow-xl">
        <h1 className="text-2xl font-bold">Welcome back</h1><p className="mt-1 text-sm text-[#2B211C]/60">Login to buy, sell and track your orders.</p>
        <form onSubmit={submit} className="mt-5 space-y-3">
          <input className={inputCls} type="email" placeholder="Email" required value={f.email} onChange={e => setF({ ...f, email: e.target.value })} />
          <input className={inputCls} type="password" placeholder="Password" required value={f.password} onChange={e => setF({ ...f, password: e.target.value })} />
          {err && <p className="rounded-lg bg-red-500/15 p-2 text-sm text-red-300">{err}</p>}
          <div className="text-right"><button type="button" className="text-xs text-[#2B211C]/60 hover:text-white" onClick={() => toast("Use “Forgot password” via email reset coming from BetterAuth — contact support@reloop.example for now.")}>Forgot password?</button></div>
          <button disabled={busy} className={`${btn} w-full`}>{busy ? "Logging in…" : "Login"}</button>
        </form>
        <button className="mt-3 w-full rounded-lg border border-[#2B211C]/25 py-2.5 text-sm font-semibold hover:bg-[#EFE6DA]" onClick={async () => { const { error } = await signIn.social({ provider: "google", callbackURL: "/dashboard/user" }); if (error) toast(error.message || "Google sign-in failed — check server GOOGLE_CLIENT_ID/SECRET env", false); }}>Continue with Google</button>
        <p className="mt-4 text-center text-sm text-[#2B211C]/60">New to ReLoop? <Link href="/register" className="font-semibold text-[#C0502A] hover:underline">Register</Link></p>
      </div>
    </div>
  );
}
export default function LoginPage() { return <Suspense><LoginInner /></Suspense>; }
