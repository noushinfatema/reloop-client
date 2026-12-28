"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { Badge, PageTitle } from "@/components/dash";
import { Skeleton, Empty, inputCls, btn } from "@/lib/useMe";
import { toast } from "@/components/Toast";

export default function AdminSellers() {
  const [apps, setApps] = useState<any[] | null>(null);
  const [sellers, setSellers] = useState<any[] | null>(null);
  const [filter, setFilter] = useState("");
  const [err, setErr] = useState("");
  const load = () => {
    api(`/api/seller-applications${filter ? `?status=${filter}` : ""}`).then(setApps).catch(e => setErr(e.message));
    api("/api/users/admin/all?role=seller&limit=100").then(d => setSellers(d.users)).catch(() => {});
  };
  useEffect(load, [filter]); // eslint-disable-line
  async function review(id: string, status: string) {
    try { await api(`/api/seller-applications/${id}`, { method: "PATCH", body: JSON.stringify({ status }) }); toast(`Application ${status}`); load(); }
    catch (e: any) { toast(e.message, false); }
  }
  async function patchUser(id: string, body: any, msg: string) {
    try { await api(`/api/users/${id}/admin`, { method: "PATCH", body: JSON.stringify(body) }); toast(msg); load(); }
    catch (e: any) { toast(e.message, false); }
  }
  return <div>
    <PageTitle title="Manage Sellers" sub="Review applications and seller accounts." />
    <h2 className="font-bold">Seller Applications</h2>
    <div className="my-3"><select className={`${inputCls} max-w-[220px]`} value={filter} onChange={e => setFilter(e.target.value)}>
      <option value="">All statuses</option>{["pending", "approved", "rejected"].map(s => <option key={s} value={s}>{s}</option>)}</select></div>
    {err && <Empty title="Couldn't load applications" hint={err} />}
    {!apps && !err && <Skeleton className="h-48" />}
    <div className="space-y-3">{apps?.map(a => (
      <div key={a._id} className="rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] p-4">
        <div className="flex flex-wrap items-center gap-2"><b>{a.businessName}</b><Badge v={a.status} />
          <span className="text-sm text-[#2B211C]/60">{a.user?.name} · {a.user?.email}</span></div>
        <p className="mt-1 text-sm text-[#2B211C]/70">{a.businessDescription}</p>
        <p className="text-xs text-[#2B211C]/50">NID/document: {a.nidOrDocument || "—"} · {new Date(a.createdAt).toLocaleDateString()}</p>
        {a.status === "pending" && <div className="mt-3 flex gap-2">
          <button className={btn} onClick={() => review(a._id, "approved")}>Approve</button>
          <button className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white" onClick={() => review(a._id, "rejected")}>Reject</button></div>}
      </div>))}
      {apps?.length === 0 && <Empty title="No applications" hint="New seller applications will appear here." />}</div>
    <h2 className="mt-8 font-bold">Seller Accounts</h2>
    <div className="mt-3 space-y-2">{sellers?.map((u: any) => (
      <div key={u._id} className="flex flex-wrap items-center gap-3 rounded-xl border border-[#DECBB4] bg-[#FFFBF4] p-3 text-sm">
        <b>{u.businessName || u.name}</b><span className="text-[#2B211C]/60">{u.email}</span><Badge v={u.sellerStatus} />{u.isBanned && <span className="text-red-300">banned</span>}
        <span className="ml-auto flex gap-2">
          <Link href={`/shop?sellerId=${u._id}`} className="rounded-lg border border-[#2B211C]/30 px-3 py-2 hover:bg-[#EFE6DA]">Listings</Link>
          <button className="rounded-lg border border-[#2B211C]/30 px-3 py-2 hover:bg-[#EFE6DA]" onClick={() => patchUser(u._id, { isBanned: !u.isBanned }, u.isBanned ? "Seller unbanned" : "Seller banned")}>{u.isBanned ? "Unban" : "Suspend/Ban"}</button>
        </span>
      </div>))}{sellers?.length === 0 && <p className="text-sm text-[#2B211C]/55">No seller accounts yet.</p>}</div>
  </div>;
}
