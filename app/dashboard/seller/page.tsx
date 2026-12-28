"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api, fmtPrice } from "@/lib/api";
import { Stat, Badge, PageTitle } from "@/components/dash";
import { Skeleton, Empty } from "@/lib/useMe";

function Bars({ rows, label }: any) {
  const max = Math.max(1, ...rows.map((r: any) => r.count || 0));
  return <div className="rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] p-4"><h3 className="font-bold">{label}</h3>
    {rows.length === 0 ? <p className="mt-2 text-sm text-[#2B211C]/55">No data yet.</p> : rows.map((r: any) => (
      <div key={r.month} className="mt-2 flex items-center gap-2 text-xs"><span className="w-16">{r.month}</span><div className="h-4 flex-1 rounded bg-[#E9DFCE]"><div className="h-4 rounded bg-[#C0502A]" style={{ width: `${Math.round(((r.count || 0) / max) * 100)}%` }} /></div><span>{r.count}</span></div>))}
  </div>;
}
export default function SellerOverview() {
  const [d, setD] = useState<any>(null);
  const [err, setErr] = useState("");
  useEffect(() => { api("/api/dashboard/seller").then(setD).catch(e => setErr(e.message)); }, []);
  if (err) return <Empty title="Couldn't load seller dashboard" hint={err} />;
  if (!d) return <Skeleton className="h-72" />;
  return (
    <div>
      <PageTitle title="Seller Overview" sub="Aggregated live from MongoDB." />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Total Listings" value={d.listings.total} /><Stat label="Active" value={d.listings.active} />
        <Stat label="Pending" value={d.listings.pending} /><Stat label="Sold" value={d.listings.sold} />
        <Stat label="Orders Received" value={d.orders.totalOrders} /><Stat label="Revenue" value={fmtPrice(d.orders.revenue)} />
        <Stat label="Pending Shipments" value={d.orders.pendingShipments} /><Stat label="Total Views" value={d.listings.views} />
      </div>
      <div className="mt-5"><Bars rows={d.monthlySales || []} label="Monthly Sales (paid orders)" /></div>
      <h2 className="mt-8 font-bold">Recent Orders</h2>
      {d.recentOrders?.length ? <div className="mt-3 space-y-2">{d.recentOrders.map((o: any) => (
        <div key={o._id} className="flex flex-wrap items-center gap-3 rounded-xl border border-[#DECBB4] bg-[#FFFBF4] p-3 text-sm">
          <span className="font-semibold">{o.listing?.title || "Order"}</span><span className="text-[#2B211C]/60">Buyer: {o.buyer?.name || "—"}</span>
          <span>{fmtPrice(o.amount)}</span><Badge v={o.paymentStatus} /><Badge v={o.status} />
          <Link href={`/dashboard/seller/sales/${o._id}`} className="ml-auto font-semibold text-[#C0502A] hover:underline">View →</Link>
        </div>))}</div> : <div className="mt-3"><Empty title="No sales yet" hint="Paid orders from buyers will appear here." /></div>}
    </div>
  );
}
