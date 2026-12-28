"use client";
import { useEffect, useState } from "react";
import { api, fmtPrice } from "@/lib/api";
import { Stat, PageTitle } from "@/components/dash";
import { Skeleton, Empty } from "@/lib/useMe";

function Bars({ rows, title }: any) {
  const max = Math.max(1, ...rows.map((r: any) => r.count || 0));
  return <div className="rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] p-4"><h3 className="font-bold">{title}</h3>
    {rows.length === 0 ? <p className="mt-2 text-sm text-[#2B211C]/55">No data yet.</p> : rows.slice(-12).map((r: any) => (
      <div key={r.month} className="mt-2 flex items-center gap-2 text-xs"><span className="w-16">{r.month}</span><div className="h-4 flex-1 rounded bg-[#E9DFCE]"><div className="h-4 rounded bg-[#C0502A]" style={{ width: `${Math.round(((r.count || 0) / max) * 100)}%` }} /></div><span>{r.count}</span></div>))}
  </div>;
}
export default function AdminOverview() {
  const [d, setD] = useState<any>(null);
  const [err, setErr] = useState("");
  useEffect(() => { api("/api/dashboard/admin").then(setD).catch(e => setErr(e.message)); }, []);
  if (err) return <Empty title="Couldn't load admin analytics" hint={err} />;
  if (!d) return <Skeleton className="h-80" />;
  return (
    <div>
      <PageTitle title="Admin Overview" sub="Platform analytics from MongoDB aggregation pipelines." />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Total Users" value={d.users.totalUsers} /><Stat label="Total Sellers" value={d.users.totalSellers} />
        <Stat label="Pending Sellers" value={d.users.pendingSellers} /><Stat label="Approved Sellers" value={d.users.approvedSellers} />
        <Stat label="Total Listings" value={d.listings.totalListings} /><Stat label="Pending Listings" value={d.listings.pendingListings} />
        <Stat label="Total Orders" value={d.orders.totalOrders} /><Stat label="Total Revenue" value={fmtPrice(d.orders.totalRevenue)} />
        <Stat label="Pending Orders" value={d.orders.pendingOrders} /><Stat label="Delivered Orders" value={d.orders.deliveredOrders} />
      </div>
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <Bars rows={d.monthlyOrders || []} title="Monthly Orders" />
        <Bars rows={d.monthlyListings || []} title="Monthly Listings" />
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] p-4"><h3 className="font-bold">Listing Status</h3>
          {d.statusDistribution?.map((s: any) => <p key={s.status} className="mt-1 flex justify-between text-sm capitalize"><span>{s.status}</span><b>{s.count}</b></p>)}</div>
        <div className="rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] p-4"><h3 className="font-bold">Popular Categories</h3>
          {d.popularCategories?.map((c: any) => <p key={c.name} className="mt-1 flex justify-between text-sm"><span>{c.name}</span><b>{c.count}</b></p>)}</div>
        <div className="rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] p-4"><h3 className="font-bold">Seller Applications</h3>
          {d.sellerTrends?.map((s: any) => <p key={s.status} className="mt-1 flex justify-between text-sm capitalize"><span>{s.status}</span><b>{s.count}</b></p>)}
          <p className="mt-2 text-sm">Monthly revenue (latest): <b>{fmtPrice(d.monthlyRevenue?.slice(-1)[0]?.revenue || 0)}</b></p></div>
      </div>
    </div>
  );
}
