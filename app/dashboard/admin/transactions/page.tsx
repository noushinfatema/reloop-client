"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api, fmtPrice } from "@/lib/api";
import { Badge, PageTitle } from "@/components/dash";
import { Skeleton, Empty, inputCls } from "@/lib/useMe";
export default function Transactions() {
  const [rows, setRows] = useState<any[] | null>(null);
  const [err, setErr] = useState("");
  const [status, setStatus] = useState("");
  useEffect(() => { setRows(null); api(`/api/notifications/transactions/admin${status ? `?status=${status}` : ""}`).then(setRows).catch(e => setErr(e.message)); }, [status]);
  return <div>
    <PageTitle title="Manage Transactions" sub="Stripe payments recorded in MongoDB (no webhook — verified server-side)." />
    <div className="mb-4 max-w-[220px]"><select className={inputCls} value={status} onChange={e => setStatus(e.target.value)}>
      <option value="">All statuses</option>{["pending", "paid", "failed", "refunded"].map(s => <option key={s} value={s}>{s}</option>)}</select></div>
    {err && <Empty title="Couldn't load transactions" hint={err} />}
    {!rows && !err && <Skeleton className="h-56" />}
    <div className="overflow-x-auto rounded-2xl border border-[#0c5546] bg-[#04382E]">
      <table className="w-full min-w-[760px] text-left text-sm"><thead className="border-b border-[#0c5546] text-[#F9EFDB]/55">
        <tr>{["Transaction ID", "Order", "Buyer", "Seller", "Amount", "Method", "Status", "Date"].map(h => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr></thead>
        <tbody>{rows?.map((t: any) => <tr key={t._id} className="border-b border-white/5">
          <td className="max-w-[180px] truncate px-4 py-3 font-mono text-xs">{t.transactionId || t.stripeSessionId || "—"}</td>
          <td className="px-4 py-3"><Link href={`/dashboard/admin/orders/${t.orderId}`} className="font-mono text-xs text-[#39d353] hover:underline">#{String(t.orderId).slice(-8)}</Link></td>
          <td className="px-4 py-3">{t.buyer?.name || "—"}</td><td className="px-4 py-3">{t.seller?.name || "—"}</td>
          <td className="px-4 py-3 font-semibold">{fmtPrice(t.amount)}</td><td className="px-4 py-3 capitalize">{t.method}</td>
          <td className="px-4 py-3"><Badge v={t.status} /></td><td className="px-4 py-3 text-xs">{t.createdAt ? new Date(t.createdAt).toLocaleDateString() : ""}</td>
        </tr>)}</tbody></table>
    </div>
    {rows?.length === 0 && <div className="mt-4"><Empty title="No transactions yet" hint="Completed Stripe checkouts will appear here." /></div>}
  </div>;
}
