"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { inputCls, btn, Skeleton, Empty } from "@/lib/useMe";
import { toast } from "@/components/Toast";
import Link from "next/link";

export default function SellerApplicationForm({ signedIn }: { signedIn?: boolean }) {
  const [apps, setApps] = useState<any[] | null>(null);
  const [f, setF] = useState({ businessName: "", businessDescription: "", nidOrDocument: "" });
  const [busy, setBusy] = useState(false);
  const load = () => api("/api/seller-applications/mine").then(setApps).catch(() => setApps([]));
  useEffect(() => { if (signedIn) load(); }, [signedIn]); // eslint-disable-line
  if (!signedIn) return <Empty title="Login required" hint="Create a buyer account first, then apply to sell." action={<Link href={`/login?next=${encodeURIComponent("/become-seller")}`} className={btn}>Login</Link>} />;
  const latest = apps?.[0];
  async function submit(e: any) {
    e.preventDefault(); setBusy(true);
    try { await api("/api/seller-applications", { method: "POST", body: JSON.stringify(f) }); toast("Application submitted — pending admin review"); setF({ businessName: "", businessDescription: "", nidOrDocument: "" }); load(); }
    catch (err: any) { toast(err.message, false); }
    finally { setBusy(false); }
  }
  return (
    <div className="space-y-5">
      {apps === null ? <Skeleton className="h-24" /> : latest ? (
        <div className="rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] p-5">
          <p className="text-sm">Latest application: <b className={latest.status === "approved" ? "text-green-400" : latest.status === "rejected" ? "text-red-300" : "text-amber-300"}>{latest.status}</b></p>
          <p className="mt-1 font-semibold">{latest.businessName}</p><p className="text-sm text-[#2B211C]/65">{latest.businessDescription}</p>
          <p className="mt-1 text-xs text-[#2B211C]/50">{new Date(latest.createdAt).toLocaleDateString()}</p>
          {latest.status === "approved" && <Link href="/dashboard/seller" className={`${btn} mt-3`}>Go to Seller Dashboard</Link>}
        </div>
      ) : null}
      {(!latest || latest.status === "rejected") && (
        <form onSubmit={submit} className="space-y-3 rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] p-5">
          <h2 className="text-lg font-bold">{latest ? "Apply again" : "Apply to become a seller"}</h2>
          <input className={inputCls} placeholder="Business name *" required value={f.businessName} onChange={e => setF({ ...f, businessName: e.target.value })} />
          <textarea className={inputCls} rows={3} placeholder="Business description — what will you sell? *" required value={f.businessDescription} onChange={e => setF({ ...f, businessDescription: e.target.value })} />
          <input className={inputCls} placeholder="NID / document URL or number" value={f.nidOrDocument} onChange={e => setF({ ...f, nidOrDocument: e.target.value })} />
          <p className="text-xs text-[#2B211C]/55">An admin reviews each application. Approval unlocks listing creation; rejection keeps you as a buyer.</p>
          <button disabled={busy} className={btn}>{busy ? "Submitting…" : "Submit Application"}</button>
        </form>
      )}
      {latest?.status === "pending" && <p className="text-sm text-[#2B211C]/65">⏳ Your application is with our admins. You&apos;ll get a notification here once reviewed.</p>}
    </div>
  );
}
