"use client";
import Link from "next/link";
import { fmtPrice, CONDITION_LABEL } from "@/lib/api";
export default function ListingCard({ l }: { l: any }) {
  const img = l.images?.[0] || "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=60";
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
      <Link href={`/listings/${l._id}`} className="block aspect-[4/3] overflow-hidden bg-black/20">
        <img src={img} alt={l.title} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" loading="lazy" />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center gap-2 text-[11px]">
          <span className="rounded-full bg-[#C0502A] px-2 py-0.5 font-semibold text-white">{CONDITION_LABEL[l.condition] || l.condition}</span>
          {l.category?.name && <span className="rounded-full bg-[#E9DFCE] px-2 py-0.5 text-[#2B211C]/80">{l.category.name}</span>}
          {l.isFeatured && <span className="rounded-full bg-amber-400/20 px-2 py-0.5 font-semibold text-amber-300">Featured</span>}
        </div>
        <Link href={`/listings/${l._id}`} className="mt-2 line-clamp-1 font-semibold text-[#2B211C] hover:text-[#C0502A]">{l.title}</Link>
        <p className="mt-1 line-clamp-2 text-sm text-[#2B211C]/60">{l.description}</p>
        <p className="mt-2 text-xs text-[#2B211C]/50">📍 {l.location || "Bangladesh"} · 👁 {l.views || 0} views</p>
        <div className="mt-auto flex items-end justify-between pt-3">
          <span className="text-lg font-extrabold text-[#2B211C]">{fmtPrice(l.price)}</span>
          <Link href={`/listings/${l._id}`} className="rounded-lg bg-[#C0502A] px-3 py-2 text-sm font-semibold text-white hover:bg-[#9E3F1E]">View Details</Link>
        </div>
      </div>
    </article>
  );
}
