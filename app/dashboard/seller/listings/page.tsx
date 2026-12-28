"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api, fmtPrice } from "@/lib/api";
import { Badge, PageTitle } from "@/components/dash";
import { Skeleton, Empty, btn, btnGhost } from "@/lib/useMe";
import { toast } from "@/components/Toast";

export default function SellerListings() {
  const [data, setData] = useState<any>(null);
  const [err, setErr] = useState("");
  const load = (page = 1) => api(`/api/listings/mine?page=${page}`).then(setData).catch(e => setErr(e.message));
  useEffect(() => { load(); }, []);
  async function del(id: string) {
    if (!window.confirm("Remove this listing? Order history is preserved.")) return;
    try { await api(`/api/listings/${id}`, { method: "DELETE" }); toast("Listing removed"); load(data.page || 1); } catch (e: any) { toast(e.message, false); }
  }
  return <div>
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <PageTitle title="My Listings" sub="Status, views and sales at a glance." />
      <Link href="/dashboard/seller/listings/create" className={btn}>+ New Listing</Link>
    </div>
    {err && <Empty title="Couldn't load listings" hint={err} />}
    {!data && !err && <Skeleton className="h-72" />}
    {data?.listings?.length === 0 && <Empty title="No listings yet" hint="Create your first listing — it will be pending until an admin approves it." action={<Link href="/dashboard/seller/listings/create" className={btn}>Create Listing</Link>} />}
    <div className="space-y-3">{data?.listings?.map((l: any) => (
      <div key={l._id} className="flex flex-wrap items-center gap-3 rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] p-3">
        <img src={l.images?.[0] || ""} alt="" className="h-16 w-20 rounded-xl object-cover" />
        <div className="min-w-0 flex-1"><p className="truncate font-semibold">{l.title}</p><p className="text-sm text-[#2B211C]/60">{fmtPrice(l.price)} · {l.location} · 👁 {l.views || 0}</p></div>
        <Badge v={l.status} />
        <div className="flex gap-2">
          <Link href={`/listings/${l._id}`} className={btnGhost}>View</Link>
          <Link href={`/dashboard/seller/listings/${l._id}/edit`} className={btnGhost}>Edit</Link>
          <button onClick={() => del(l._id)} className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-500">Delete</button>
        </div>
      </div>))}</div>
    {data && data.totalPages > 1 && <div className="mt-4 flex gap-2">
      <button disabled={data.page <= 1} onClick={() => load(data.page - 1)} className="rounded-lg border border-[#2B211C]/30 px-4 py-2 text-sm disabled:opacity-40">Prev</button>
      <span className="py-2 text-sm">Page {data.page}/{data.totalPages}</span>
      <button disabled={data.page >= data.totalPages} onClick={() => load(data.page + 1)} className="rounded-lg border border-[#2B211C]/30 px-4 py-2 text-sm disabled:opacity-40">Next</button>
    </div>}
  </div>;
}
