"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import ListingCard from "@/components/ListingCard";
import { PageTitle } from "@/components/dash";
import { Skeleton, Empty } from "@/lib/useMe";
import Link from "next/link";
export default function WishlistPage() {
  const [rows, setRows] = useState<any[] | null>(null);
  const [err, setErr] = useState("");
  useEffect(() => { api("/api/users/me/wishlist").then(setRows).catch(e => setErr(e.message)); }, []);
  return <div><PageTitle title="My Wishlist" sub="Saved listings, live from your profile." />
    {err && <Empty title="Couldn't load wishlist" hint={err} />}
    {!rows && !err && <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-64" />)}</div>}
    {rows?.length === 0 && <Empty title="Wishlist is empty" hint="Tap ♡ on any listing to save it here." action={<Link href="/shop" className="inline-block rounded-lg bg-[#C12589] px-4 py-2 font-semibold text-white">Browse</Link>} />}
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{rows?.map((l: any) => <ListingCard key={l._id} l={l} />)}</div>
  </div>;
}
