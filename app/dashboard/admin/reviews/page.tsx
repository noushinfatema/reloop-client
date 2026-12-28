"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { PageTitle } from "@/components/dash";
import { Skeleton, Empty } from "@/lib/useMe";
import { toast } from "@/components/Toast";
export default function AdminReviews() {
  const [rows, setRows] = useState<any[] | null>(null);
  const [err, setErr] = useState("");
  const load = () => api("/api/reviews/admin/all").then(setRows).catch(e => setErr(e.message));
  useEffect(() => { load(); }, []);
  async function del(id: string) {
    if (!window.confirm("Remove this review?")) return;
    try { await api(`/api/reviews/${id}`, { method: "DELETE" }); toast("Review removed"); load(); } catch (e: any) { toast(e.message, false); }
  }
  return <div><PageTitle title="Manage Reviews" sub="Remove abusive or fraudulent reviews." />
    {err && <Empty title="Couldn't load reviews" hint={err} />}
    {!rows && !err && <Skeleton className="h-48" />}
    <div className="space-y-2">{rows?.map((r: any) => (
      <div key={r._id} className="flex flex-wrap items-center gap-3 rounded-xl border border-[#DECBB4] bg-[#FFFBF4] p-3 text-sm">
        <span className="text-amber-300">{"★".repeat(r.rating)}</span><span className="min-w-0 flex-1">{r.comment}</span>
        <span className="text-xs text-[#2B211C]/50">{new Date(r.createdAt).toLocaleDateString()}</span>
        <button className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white" onClick={() => del(r._id)}>Remove</button>
      </div>))}
      {rows?.length === 0 && <Empty title="No reviews" hint="Buyer reviews will appear here." />}</div>
  </div>;
}
