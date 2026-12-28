"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api, fmtPrice } from "@/lib/api";
import { Badge, PageTitle } from "@/components/dash";
import { Skeleton, Empty, inputCls } from "@/lib/useMe";
import { toast } from "@/components/Toast";

export default function AdminListings() {
  const [d, setD] = useState<any>(null);
  const [err, setErr] = useState("");
  const [q, setQ] = useState(""); const [status, setStatus] = useState("");
  const load = (page = 1) => {
    const p = new URLSearchParams({ page: String(page) });
    if (q) p.set("search", q); if (status) p.set("status", status);
    api(`/api/listings/admin/all?${p}`).then(setD).catch(e => setErr(e.message));
  };
  useEffect(() => { load(); }, []); // eslint-disable-line
  async function act(id: string, body: any, msg: string) {
    try { await api(`/api/listings/${id}/admin-status`, { method: "PATCH", body: JSON.stringify(body) }); toast(msg); load(d?.page || 1); }
    catch (e: any) { toast(e.message, false); }
  }
  async function del(id: string) {
    if (!window.confirm("Remove this listing permanently from public view? Order history is kept.")) return;
    try { await api(`/api/listings/${id}`, { method: "DELETE" }); toast("Listing removed"); load(d?.page || 1); } catch (e: any) { toast(e.message, false); }
  }
  const b = "rounded-lg border border-[#2B211C]/30 px-3 py-1.5 text-xs font-semibold hover:bg-[#EFE6DA]";
  return <div>
    <PageTitle title="Manage Listings" sub="Approve, reject, feature or remove listings." />
    <div className="mb-4 flex flex-wrap gap-2">
      <input className={`${inputCls} max-w-xs`} placeholder="Search…" value={q} onChange={e => setQ(e.target.value)} onKeyDown={e => e.key === "Enter" && load()} />
      <select className={`${inputCls} max-w-[180px]`} value={status} onChange={e => setStatus(e.target.value)}>
        <option value="">All statuses</option>{["pending", "approved", "rejected", "sold", "active"].map(s => <option key={s} value={s}>{s}</option>)}
      </select>
      <button className="rounded-lg bg-[#C0502A] px-4 font-semibold text-white" onClick={() => load()}>Filter</button>
    </div>
    {err && <Empty title="Couldn't load listings" hint={err} />}
    {!d && !err && <Skeleton className="h-64" />}
    <div className="space-y-2">{d?.listings?.map((l: any) => (
      <div key={l._id} className="flex flex-wrap items-center gap-3 rounded-xl border border-[#DECBB4] bg-[#FFFBF4] p-3 text-sm">
        <img src={l.images?.[0] || ""} alt="" className="h-12 w-16 rounded-lg object-cover" />
        <div className="min-w-0 flex-1"><Link href={`/listings/${l._id}`} className="font-semibold hover:underline">{l.title}</Link>
          <p className="text-xs text-[#2B211C]/55">{fmtPrice(l.price)} · {l.seller?.name} · {l.location} · 👁 {l.views || 0}</p></div>
        <Badge v={l.status} />{l.isFeatured && <span className="rounded-full bg-amber-400/20 px-2 py-0.5 text-xs font-semibold text-amber-300">Featured</span>}
        <span className="flex flex-wrap gap-1.5">
          <button className={`${b} !bg-green-600 !border-green-600 text-white`} onClick={() => act(l._id, { status: "approved" }, "Listing approved")}>Approve</button>
          <button className={`${b} !bg-red-600 !border-red-600 text-white`} onClick={() => act(l._id, { status: "rejected" }, "Listing rejected")}>Reject</button>
          <button className={b} onClick={() => act(l._id, { isFeatured: !l.isFeatured }, l.isFeatured ? "Unfeatured" : "Featured")}>{l.isFeatured ? "Unfeature" : "Feature"}</button>
          <button className={`${b} !border-red-500 text-red-300`} onClick={() => del(l._id)}>Remove</button>
        </span>
      </div>))}
      {d?.listings?.length === 0 && <Empty title="No listings match" hint="Adjust search/status filters." />}</div>
    {d && d.totalPages > 1 && <div className="mt-4 flex gap-2"><button disabled={d.page <= 1} onClick={() => load(d.page - 1)} className="rounded-lg border border-[#2B211C]/30 px-4 py-2 text-sm disabled:opacity-40">Prev</button><span className="py-2 text-sm">Page {d.page}/{d.totalPages}</span><button disabled={d.page >= d.totalPages} onClick={() => load(d.page + 1)} className="rounded-lg border border-[#2B211C]/30 px-4 py-2 text-sm disabled:opacity-40">Next</button></div>}
  </div>;
}
