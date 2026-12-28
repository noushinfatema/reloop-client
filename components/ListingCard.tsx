"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { api, fmtPrice, CONDITION_LABEL, cartChanged } from "@/lib/api";
import { useMe } from "@/lib/useMe";
import { toast } from "./Toast";

export default function ListingCard({ l }: { l: any }) {
  const img = l.images?.[0] || "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=60";
  const router = useRouter();
  const { me, signedIn } = useMe();
  const [busy, setBusy] = useState(false);
  const inCart = !!me?.cart?.includes(String(l._id));
  async function addToCart() {
    if (!signedIn) { router.push(`/login?next=${encodeURIComponent(`/listings/${l._id}`)}`); return; }
    if (inCart) { router.push("/cart"); return; }
    setBusy(true);
    try {
      await api(`/api/users/me/cart/${l._id}`, { method: "POST" });
      cartChanged();
      toast("Added to cart 🛒");
    } catch (e: any) { toast(e.message, false); } finally { setBusy(false); }
  }
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
      <Link href={`/listings/${l._id}`} className="block aspect-[4/3] overflow-hidden bg-black/10">
        <img src={img} alt={l.title} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" loading="lazy" />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center gap-2 text-[11px]">
          <span className="rounded-full bg-[#C0502A] px-2 py-0.5 font-semibold text-white">{CONDITION_LABEL[l.condition] || l.condition}</span>
          {l.category?.name && <span className="rounded-full bg-[#E9DFCE] px-2 py-0.5 text-[#2B211C]/80">{l.category.name}</span>}
          {l.isFeatured && <span className="rounded-full bg-amber-400/20 px-2 py-0.5 font-semibold text-amber-700">Featured</span>}
        </div>
        <Link href={`/listings/${l._id}`} className="mt-2 line-clamp-1 font-semibold text-[#2B211C] hover:text-[#C0502A]">{l.title}</Link>
        <p className="mt-1 line-clamp-2 text-sm text-[#2B211C]/60">{l.description}</p>
        <p className="mt-2 text-xs text-[#2B211C]/50">📍 {l.location || "Bangladesh"} · 👁 {l.views || 0} views</p>
        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <span className="text-lg font-extrabold text-[#2B211C]">{fmtPrice(l.price)}</span>
          <span className="flex gap-1.5">
            <button onClick={addToCart} disabled={busy} title={inCart ? "In cart — view cart" : "Add to cart"} aria-label="Add to cart" className={`flex h-9 w-9 items-center justify-center rounded-lg text-base transition ${inCart ? "bg-[#2B211C] text-white" : "border border-[#DECBB4] bg-[#F3ECE4] text-[#2B211C] hover:border-[#C0502A] hover:text-[#C0502A]"}`}>
              {inCart ? "✓" : "🛒"}
            </button>
            <Link href={`/listings/${l._id}`} className="rounded-lg bg-[#C0502A] px-3 py-2 text-sm font-semibold text-white transition hover:bg-[#9E3F1E]">View Details</Link>
          </span>
        </div>
      </div>
    </article>
  );
}
