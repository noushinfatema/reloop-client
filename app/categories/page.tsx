"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Skeleton, Empty } from "@/lib/useMe";

export default function CategoriesPage() {
  const [cats, setCats] = useState<any[] | null>(null);
  const [err, setErr] = useState("");
  useEffect(() => { api("/api/categories").then(setCats).catch(e => { setErr(e.message); setCats([]); }); }, []);
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-3xl font-bold">Categories</h1>
      <p className="text-[#2B211C]/60">Live from the database — pick a category to browse matching listings.</p>
      {err && <div className="mt-6"><Empty title="Couldn't load categories" hint={err} /></div>}
      {!cats && <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-36" />)}</div>}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cats?.map(c => <Link key={c._id} href={`/shop?category=${c._id}`} className="group overflow-hidden rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] transition hover:-translate-y-0.5 hover:border-[#C0502A]">
          {c.image ? <img src={c.image} alt={c.name} className="h-36 w-full object-cover" /> : <div className="flex h-36 items-center justify-center bg-[#EFE6DA] text-5xl">🛍️</div>}
          <div className="p-4"><h3 className="font-bold group-hover:text-white">{c.name}</h3><p className="text-sm text-[#2B211C]/60">{c.description}</p><p className="mt-1 text-xs font-semibold text-[#C0502A]">{c.listingCount || 0} active listings →</p></div>
        </Link>)}
      </div>
      {cats?.length === 0 && !err && <Empty title="No categories yet" hint="An admin can add categories from the admin dashboard." />}
    </div>
  );
}
