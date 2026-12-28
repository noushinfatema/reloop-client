"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api, fmtPrice } from "@/lib/api";
import { Stat, Badge, PageTitle } from "@/components/dash";
import { Skeleton, Empty, btnGhost } from "@/lib/useMe";

export default function UserOverview() {
  const [d, setD] = useState<any>(null);
  const [err, setErr] = useState("");
  useEffect(() => { api("/api/dashboard/user").then(setD).catch(e => setErr(e.message)); }, []);
  if (err) return <Empty title="Couldn't load dashboard" hint={err} />;
  if (!d) return <Skeleton className="h-72" />;
  return (
    <div>
      <PageTitle title="Buyer Overview" sub="Your activity on ReLoop, calculated on the server." />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <Stat label="Total Orders" value={d.totalOrders} /><Stat label="Delivered" value={d.delivered} /><Stat label="Cancelled" value={d.cancelled} />
        <Stat label="Total Spent" value={fmtPrice(d.totalSpent)} /><Stat label="Wishlist" value={d.wishlistCount} />
      </div>
      <h2 className="mt-8 font-bold">Recent Orders</h2>
      {d.recentOrders?.length ? <div className="mt-3 space-y-2">{d.recentOrders.map((o: any) => (
        <div key={o._id} className="flex flex-wrap items-center gap-3 rounded-xl border border-[#DECBB4] bg-[#FFFBF4] p-3 text-sm">
          <span className="font-semibold">{o.listing?.title || "Order"}</span><span>{fmtPrice(o.amount)}</span><Badge v={o.paymentStatus} /><Badge v={o.status} />
          <Link href={`/dashboard/user/orders/${o._id}`} className="ml-auto font-semibold text-[#C0502A] hover:underline">View →</Link>
        </div>))}</div> : <div className="mt-3"><Empty title="No orders yet" hint="Browse listings and buy your first item." action={<Link href="/shop" className={btnGhost}>Browse</Link>} /></div>}
      <h2 className="mt-8 font-bold">Recent Reviews</h2>
      <div className="mt-3 space-y-2">{d.recentReviews?.length ? d.recentReviews.map((r: any) => <div key={r._id} className="rounded-xl border border-[#DECBB4] bg-[#FFFBF4] p-3 text-sm"><span className="text-amber-300">{"★".repeat(r.rating)}</span> {r.comment}</div>) : <p className="text-sm text-[#2B211C]/55">No reviews yet.</p>}</div>
    </div>
  );
}
