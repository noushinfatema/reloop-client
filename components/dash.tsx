"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api, fmtPrice } from "@/lib/api";
import { useMe, inputCls, btn, btnGhost, Skeleton, Empty } from "@/lib/useMe";
import { toast } from "@/components/Toast";
import { confirmDialog } from "./Confirm";
import ImageUpload from "./ImageUpload";

export function PageTitle({ title, sub }: any) {
  return <div className="mb-5"><h1 className="text-2xl font-bold">{title}</h1>{sub && <p className="text-sm text-[#2B211C]/60">{sub}</p>}</div>;
}

export function Stat({ label, value }: any) {
  return <div className="rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] p-4"><p className="text-xs uppercase tracking-wide text-[#2B211C]/50">{label}</p><p className="mt-1 text-2xl font-extrabold">{value ?? 0}</p></div>;
}

export function ProfileForm({ seller = false }: { seller?: boolean }) {
  const { me, reload } = useMe();
  const [f, setF] = useState<any>(null);
  const [busy, setBusy] = useState(false);
  // Adjust-state-during-render pattern (avoids setState-in-effect lint + extra render).
  if (me && !f) setF({ name: me.name, phone: me.phone || "", address: me.address || "", profileImage: me.profileImage || me.image || "", businessName: me.businessName || "", businessDescription: me.businessDescription || "" });
  if (!f) return <Skeleton className="h-64" />;
  async function save(e: any) {
    e.preventDefault(); setBusy(true);
    try { await api("/api/users/me", { method: "PATCH", body: JSON.stringify(f) }); toast("Profile updated"); reload(); }
    catch (err: any) { toast(err.message, false); } finally { setBusy(false); }
  }
  return (
    <form onSubmit={save} className="max-w-xl space-y-3 rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] p-5">
      <p className="text-sm text-[#2B211C]/60">{me?.email} · role: <b>{me?.role}</b>{seller ? ` · seller: ${me?.sellerStatus}` : ""}</p>
      <input className={inputCls} placeholder="Name" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} required />
      <div>
        <label className="mb-1.5 block text-sm font-medium">Profile image</label>
        <ImageUpload value={f.profileImage} onChange={url => setF((prev: any) => ({ ...prev, profileImage: url }))} label="Upload profile photo" />
      </div>
      <input className={inputCls} placeholder="Phone" value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} />
      <input className={inputCls} placeholder="Address" value={f.address} onChange={e => setF({ ...f, address: e.target.value })} />
      {seller && <>
        <input className={inputCls} placeholder="Business name" value={f.businessName} onChange={e => setF({ ...f, businessName: e.target.value })} />
        <textarea className={inputCls} rows={3} placeholder="Business description" value={f.businessDescription} onChange={e => setF({ ...f, businessDescription: e.target.value })} />
      </>}
      <button disabled={busy} className={btn}>{busy ? "Saving…" : "Save Profile"}</button>
    </form>
  );
}

export function NotificationsList() {
  const [rows, setRows] = useState<any[] | null>(null);
  const [err, setErr] = useState("");
  const load = () => api("/api/notifications").then(setRows).catch(e => setErr(e.message));
  useEffect(() => { load(); }, []);
  if (err) return <Empty title="Couldn't load notifications" hint={err} />;
  if (!rows) return <Skeleton className="h-48" />;
  if (!rows.length) return <Empty title="No notifications yet" hint="Order, payment and application updates will appear here." />;
  return <div className="space-y-2">{rows.map(n => (
    <div key={n._id} className={`rounded-xl border border-[#DECBB4] bg-[#FFFBF4] p-4 ${!n.isRead ? "border-l-4 border-l-[#C0502A]" : ""}`}>
      <div className="flex justify-between gap-3"><b className="text-sm">{n.title}</b><span className="text-xs text-[#2B211C]/45">{new Date(n.createdAt).toLocaleString()}</span></div>
      <p className="mt-1 text-sm text-[#2B211C]/70">{n.message}</p>
      <div className="mt-2 flex gap-2">
        {n.link && <Link href={n.link} className="text-xs font-semibold text-[#C0502A] hover:underline">View →</Link>}
        {!n.isRead && <button className="text-xs text-[#2B211C]/60 hover:text-[#C0502A]" onClick={async () => { await api(`/api/notifications/${n._id}/read`, { method: "PATCH" }); load(); }}>Mark read</button>}
      </div>
    </div>))}</div>;
}

export function OrdersTable({ as, base }: { as: "buyer" | "seller" | "admin"; base: string }) {
  const [data, setData] = useState<any>(null);
  const [err, setErr] = useState("");
  const [status, setStatus] = useState("");
  const q = status ? `?status=${status}` : "";
  const path = as === "admin" ? `/api/orders/admin/all${q}` : `/api/orders?as=${as}${status ? `&status=${status}` : ""}`;
  useEffect(() => { api(path).then(setData).catch(e => setErr(e.message)); }, [path]); // eslint-disable-line
  if (err) return <Empty title="Couldn't load orders" hint={err} />;
  if (!data) return <Skeleton className="h-64" />;
  if (!data.orders?.length) return <Empty title="No orders yet" hint={as === "seller" ? "Sales will appear here once buyers pay." : "When you buy something, it will show up here."} />;
  return (
    <div>
      <div className="mb-3 flex gap-2"><select className={`${inputCls} max-w-[220px]`} value={status} onChange={e => setStatus(e.target.value)}>
        <option value="">All statuses</option>{["pending", "confirmed", "shipped", "delivered", "cancelled", "refunded"].map(s => <option key={s} value={s}>{s}</option>)}
      </select></div>
      <div className="overflow-x-auto rounded-2xl border border-[#DECBB4] bg-[#FFFBF4]">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-[#DECBB4] text-[#2B211C]/55"><tr>{["Order", "Listing", as === "seller" ? "Buyer" : "Seller", "Amount", "Payment", "Status", ""].map(h => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr></thead>
          <tbody>{data.orders.map((o: any) => (
            <tr key={o._id} className="border-b border-black/5 hover:bg-white/5">
              <td className="px-4 py-3 font-mono text-xs">#{String(o._id).slice(-8)}</td>
              <td className="px-4 py-3">{o.listing?.title || "Listing"}</td>
              <td className="px-4 py-3">{(as === "seller" ? o.buyer?.name : o.seller?.name) || "—"}</td>
              <td className="px-4 py-3 font-semibold">{fmtPrice(o.amount)}</td>
              <td className="px-4 py-3"><Badge v={o.paymentStatus} /></td>
              <td className="px-4 py-3"><Badge v={o.status} /></td>
              <td className="px-4 py-3"><Link href={`${base}/${o._id}`} className="font-semibold text-[#C0502A] hover:underline">Details</Link></td>
            </tr>))}</tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-[#2B211C]/50">Page {data.page} of {data.totalPages} · {data.total} orders</p>
    </div>
  );
}
export function Badge({ v }: any) {
  const colors: any = { paid: "bg-green-700/10 text-green-800", unpaid: "bg-amber-600/15 text-amber-800", delivered: "bg-green-700/10 text-green-800", confirmed: "bg-[#C0502A]/10 text-[#C0502A]", shipped: "bg-[#A47864]/20 text-[#6E4F3E]", cancelled: "bg-red-600/10 text-red-700", refunded: "bg-red-600/10 text-red-700", failed: "bg-red-600/10 text-red-700", pending: "bg-amber-600/15 text-amber-800", approved: "bg-green-700/10 text-green-800", rejected: "bg-red-600/10 text-red-700", sold: "bg-[#E9DFCE] text-[#2B211C]/70", active: "bg-green-700/10 text-green-800" };
  return <span className={`rounded-full px-2 py-0.5 text-xs font-semibold capitalize ${colors[v] || "bg-[#E9DFCE]"}`}>{v}</span>;
}

export async function act(fn: () => Promise<any>, okMsg: string, reload?: () => void) {
  try { await fn(); toast(okMsg); reload?.(); } catch (e: any) { toast(e.message, false); }
}
export { confirmDialog };
