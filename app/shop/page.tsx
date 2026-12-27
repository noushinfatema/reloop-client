"use client";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import ListingCard from "@/components/ListingCard";
import { api } from "@/lib/api";
import { Skeleton, Empty, inputCls, btn } from "@/lib/useMe";

function ShopInner() {
  const sp = useSearchParams();
  const router = useRouter();
  const [data, setData] = useState<any>(null);
  const [cats, setCats] = useState<any[]>([]);
  const [err, setErr] = useState("");
  const params = new URLSearchParams(sp.toString());
  const set = (k: string, v: string) => { if (v) params.set(k, v); else params.delete(k); if (k !== "page") params.set("page", "1"); router.replace(`/shop?${params.toString()}`, { scroll: false }); };

  useEffect(() => { api("/api/categories").then(setCats).catch(() => {}); }, []);
  useEffect(() => {
    setData(null);
    const q = new URLSearchParams(sp.toString());
    if (!q.get("limit")) q.set("limit", "12");
    api(`/api/listings?${q.toString()}`).then(setData).catch(e => setErr(e.message));
  }, [sp.toString()]); // eslint-disable-line

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-3xl font-bold">Browse Listings</h1>
      <p className="text-sm text-[#F9EFDB]/60">Server-side search, filters &amp; pagination — synced with the URL.</p>
      <div className="mt-5 grid gap-3 rounded-2xl border border-[#0c5546] bg-[#04382E] p-4 md:grid-cols-4">
        <input className={inputCls} placeholder="Search title / description…" defaultValue={sp.get("search") || ""} key={sp.get("search") || ""} onKeyDown={e => { if (e.key === "Enter") set("search", (e.target as HTMLInputElement).value); }} />
        <select className={inputCls} value={sp.get("category") || ""} onChange={e => set("category", e.target.value)}>
          <option value="">All categories</option>{cats.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
        <select className={inputCls} value={sp.get("condition") || ""} onChange={e => set("condition", e.target.value)}>
          <option value="">Any condition</option>{["new", "like-new", "used", "refurbished"].map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select className={inputCls} value={sp.get("sort") || "newest"} onChange={e => set("sort", e.target.value)}>
          <option value="newest">Newest first</option><option value="price_asc">Price: low → high</option><option value="price_desc">Price: high → low</option><option value="popular">Most popular</option>
        </select>
        <input className={inputCls} type="number" placeholder="Min price (৳)" defaultValue={sp.get("minPrice") || ""} onBlur={e => set("minPrice", e.target.value)} />
        <input className={inputCls} type="number" placeholder="Max price (৳)" defaultValue={sp.get("maxPrice") || ""} onBlur={e => set("maxPrice", e.target.value)} />
        <input className={inputCls} placeholder="Location…" defaultValue={sp.get("location") || ""} onBlur={e => set("location", e.target.value)} />
        <button className={btn} onClick={() => router.replace("/shop")}>Clear filters</button>
      </div>

      {err && <div className="mt-6"><Empty title="Couldn't load listings" hint={err} /></div>}
      {!data && !err && <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="h-72" />)}</div>}
      {data && data.listings?.length === 0 && <div className="mt-6"><Empty title="No results found" hint="Try a broader search or clear the filters." /></div>}
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{data?.listings?.map((l: any) => <ListingCard key={l._id} l={l} />)}</div>
      {data && data.totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-2">
          <button disabled={data.page <= 1} onClick={() => set("page", String(data.page - 1))} className="rounded-lg border border-[#F9EFDB]/30 px-4 py-2 text-sm disabled:opacity-40">← Prev</button>
          <span className="text-sm">Page {data.page} of {data.totalPages} · {data.total} results</span>
          <button disabled={data.page >= data.totalPages} onClick={() => set("page", String(data.page + 1))} className="rounded-lg border border-[#F9EFDB]/30 px-4 py-2 text-sm disabled:opacity-40">Next →</button>
        </div>
      )}
    </div>
  );
}
export default function ShopPage() { return <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-8"><Skeleton className="h-96" /></div>}><ShopInner /></Suspense>; }
