"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { signUp, signIn } from "@/lib/auth-client";
import { inputCls, btn } from "@/lib/useMe";
import { toast } from "@/components/Toast";
import ImageUpload from "@/components/ImageUpload";

export default function RegisterPage() {
  const router = useRouter();
  const [f, setF] = useState({ name: "", email: "", password: "", image: "", role: "user" });
  const [errs, setErrs] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  async function submit(e: any) {
    e.preventDefault();
    const errs: string[] = [];
    if (f.password.length < 6) errs.push("Password must be at least 6 characters.");
    if (!/[A-Z]/.test(f.password)) errs.push("Password needs at least one uppercase letter.");
    if (!/[a-z]/.test(f.password)) errs.push("Password needs at least one lowercase letter.");
    setErrs(errs);
    if (errs.length) return;
    setBusy(true);
    const { error } = await signUp.email({ name: f.name, email: f.email, password: f.password, image: f.image || undefined, role: f.role } as any);
    setBusy(false);
    if (error) { toast(error.message || "Registration failed", false); setErrs([error.message || "Registration failed — email may already exist."]); return; }
    toast(f.role === "seller" ? "Registered as seller — pending admin approval. Please login." : "Account created! Please login.");
    router.push("/login");
  }
  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <div className="rounded-3xl border border-[#DECBB4] bg-[#FFFBF4] p-7 shadow-xl">
        <h1 className="text-2xl font-bold">Create your account</h1><p className="mt-1 text-sm text-[#2B211C]/60">Buy instantly — or register to sell (admin approval required).</p>
        <form onSubmit={submit} className="mt-5 space-y-3">
          <input className={inputCls} placeholder="Full name" required value={f.name} onChange={e => setF({ ...f, name: e.target.value })} />
          <input className={inputCls} type="email" placeholder="Email" required value={f.email} onChange={e => setF({ ...f, email: e.target.value })} />
          <div>
            <label className="mb-1.5 block text-sm font-medium">Profile image (optional)</label>
            <ImageUpload value={f.image} onChange={url => setF(prev => ({ ...prev, image: url }))} label="Upload profile photo" />
          </div>
          <input className={inputCls} type="password" placeholder="Password" required value={f.password} onChange={e => setF({ ...f, password: e.target.value })} />
          <div>
            <label className="text-sm font-medium">I want to…</label>
            <div className="mt-1 grid grid-cols-2 gap-2">
              {[["user", "🛒 Buy"], ["seller", "🏪 Sell"]].map(([v, label]) => (
                <button type="button" key={v} onClick={() => setF({ ...f, role: v })} className={`rounded-lg border px-3 py-2.5 text-sm font-semibold ${f.role === v ? "border-[#C0502A] bg-[#C0502A] text-white" : "border-[#DECBB4] hover:bg-[#EFE6DA]"}`}>{label}</button>))}
            </div>
            {f.role === "seller" && <p className="mt-1 text-xs text-[#2B211C]/55">Seller accounts start as “pending” and must be approved by an admin before listing.</p>}
          </div>
          {errs.length > 0 && <div className="rounded-lg bg-red-500/15 p-3 text-sm text-red-300">{errs.map(x => <p key={x}>• {x}</p>)}</div>}
          <button disabled={busy} className={`${btn} w-full`}>{busy ? "Creating…" : "Register"}</button>
        </form>
        <button className="mt-3 w-full rounded-lg border border-[#2B211C]/25 py-2.5 text-sm font-semibold hover:bg-[#EFE6DA]" onClick={async () => { const { error } = await signIn.social({ provider: "google", callbackURL: "/dashboard/user" }); if (error) toast(error.message || "Google sign-up failed — check server GOOGLE_CLIENT_ID/SECRET env", false); }}>Continue with Google</button>
        <p className="mt-4 text-center text-sm text-[#2B211C]/60">Already have an account? <Link href="/login" className="font-semibold text-[#C0502A] hover:underline">Login</Link></p>
      </div>
    </div>
  );
}
