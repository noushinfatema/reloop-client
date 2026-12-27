"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { PageTitle } from "@/components/dash";
import { Skeleton, Empty } from "@/lib/useMe";
export default function ReviewsPage() {
  const [rows, setRows] = useState<any[] | null>(null);
  const [err, setErr] = useState("");
  useEffect(() => { api("/api/reviews/mine").then(setRows).catch(e => setErr(e.message)); }, []);
  return <div><PageTitle title="My Reviews" sub="One review per delivered order." />
    {err && <Empty title="Couldn't load reviews" hint={err} />}
    {!rows && !err && <Skeleton className="h-40" />}
    {rows?.length === 0 && <Empty title="No reviews yet" hint="After an order is delivered you can review it from the order page." />}
    <div className="space-y-3">{rows?.map(r => (
      <div key={r._id} className="rounded-2xl border border-[#0c5546] bg-[#04382E] p-4">
        <span className="text-amber-300">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</span>
        <p className="mt-1 text-sm">{r.comment}</p>
        {r.listing && <Link href={`/listings/${r.listing._id}`} className="text-xs font-semibold text-[#39d353] hover:underline">{r.listing.title} →</Link>}
        <p className="text-xs text-[#F9EFDB]/45">{new Date(r.createdAt).toLocaleDateString()}</p>
      </div>))}</div>
  </div>;
}
