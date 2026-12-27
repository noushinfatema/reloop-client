"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Badge, PageTitle } from "@/components/dash";
import { Skeleton, Empty, inputCls, btnGhost } from "@/lib/useMe";
import { toast } from "@/components/Toast";

export default function AdminUsers() {
  const [d, setD] = useState<any>(null);
  const [err, setErr] = useState("");
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<any>(null);
  const load = (search = q, page = 1) => api(`/api/users/admin/all?search=${encodeURIComponent(search)}&page=${page}`).then(setD).catch(e => setErr(e.message));
  useEffect(() => { load(""); }, []); // eslint-disable-line
  async function patch(id: string, body: any, msg: string) {
    try { await api(`/api/users/${id}/admin`, { method: "PATCH", body: JSON.stringify(body) }); toast(msg); load(q, d?.page || 1); setSel(null); }
    catch (e: any) { toast(e.message, false); }
  }
  return <div>
    <PageTitle title="Manage Users" sub="Search, ban/unban and promote users." />
    <div className="mb-4 flex gap-2"><input className={inputCls} placeholder="Search name or email…" value={q} onChange={e => setQ(e.target.value)} onKeyDown={e => e.key === "Enter" && load()} />
      <button className="rounded-lg bg-[#C12589] px-4 font-semibold text-white" onClick={() => load()}>Search</button></div>
    {err && <Empty title="Couldn't load users" hint={err} />}
    {!d && !err && <Skeleton className="h-64" />}
    <div className="space-y-2">{d?.users?.map((u: any) => (
      <div key={u._id} className="flex flex-wrap items-center gap-3 rounded-xl border border-[#0c5546] bg-[#04382E] p-3 text-sm">
        <span className="font-semibold">{u.name}</span><span className="text-[#F9EFDB]/60">{u.email}</span>
        <Badge v={u.role} />{u.role === "seller" && <Badge v={u.sellerStatus} />}{u.isBanned && <span className="rounded-full bg-red-500/20 px-2 py-0.5 text-xs font-semibold text-red-300">banned</span>}
        <span className="ml-auto flex gap-2">
          <button className={btnGhost} onClick={() => setSel(sel?._id === u._id ? null : u)}>Details</button>
          <button className={btnGhost} onClick={() => patch(u._id, { isBanned: !u.isBanned }, u.isBanned ? "User unbanned" : "User banned")}>{u.isBanned ? "Unban" : "Ban"}</button>
          {u.role === "user" && <button className="rounded-lg bg-[#C12589] px-3 py-2 text-sm font-semibold text-white" onClick={() => patch(u._id, { role: "seller", sellerStatus: "approved" }, "Promoted to approved seller")}>Promote to Seller</button>}
        </span>
      </div>))}
      {sel && <div className="rounded-xl border border-[#C12589] bg-[#04382E] p-4 text-sm"><b>{sel.name}</b> — {sel.email} · {sel.role} · sellerStatus: {sel.sellerStatus} · phone: {sel.phone || "—"} · joined {sel.createdAt ? new Date(sel.createdAt).toLocaleDateString() : "—"}</div>}
    </div>
    {d && d.totalPages > 1 && <div className="mt-4 flex gap-2"><button disabled={d.page <= 1} onClick={() => load(q, d.page - 1)} className="rounded-lg border border-[#F9EFDB]/30 px-4 py-2 text-sm disabled:opacity-40">Prev</button><span className="py-2 text-sm">Page {d.page}/{d.totalPages} · {d.total} users</span><button disabled={d.page >= d.totalPages} onClick={() => load(q, d.page + 1)} className="rounded-lg border border-[#F9EFDB]/30 px-4 py-2 text-sm disabled:opacity-40">Next</button></div>}
  </div>;
}
