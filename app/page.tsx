"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import ListingCard from "@/components/ListingCard";
import { api } from "@/lib/api";
import { Skeleton, Empty, btn, btnGhost } from "@/lib/useMe";

export default function Home() {
  const [featured, setFeatured] = useState<any[] | null>(null);
  const [cats, setCats] = useState<any[]>([]);
  const [err, setErr] = useState("");
  useEffect(() => {
    api("/api/listings/featured").then(setFeatured).catch(e => { setErr(e.message); setFeatured([]); });
    api("/api/categories").then(setCats).catch(() => {});
  }, []);
  return (
    <div>
      <section className="relative overflow-hidden">
        <img src="https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1800&q=70" alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-28">
          <span className="rounded-full bg-[#C0502A] px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">Community Buy &amp; Sell</span>
          <h1 className="mt-4 max-w-2xl text-4xl font-extrabold leading-tight md:text-6xl">Give pre-loved things a <span className="text-[#C0502A]">second loop.</span></h1>
          <p className="mt-4 max-w-xl text-lg text-[#2B211C]/80">Buy and sell quality second-hand electronics, furniture, books and more from verified sellers near you — with moderated listings and secure Stripe checkout.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/shop" className={btn}>Explore Listings →</Link>
            <Link href="/become-seller" className={btnGhost}>Start Selling</Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-6 text-sm text-[#2B211C]/75"><span>✓ Verified sellers</span><span>✓ Moderated listings</span><span>✓ Secure payments</span><span>✓ AI shopping assistant</span></div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="mb-6 flex items-end justify-between"><h2 className="text-2xl font-bold md:text-3xl">Featured Listings</h2><Link href="/shop" className="text-sm font-semibold text-[#C0502A] hover:underline">View all →</Link></div>
        {featured === null && <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="h-72" />)}</div>}
        {err && <Empty title="Couldn't load listings" hint={err} />}
        {featured?.length === 0 && !err && <Empty title="No featured listings yet" hint="Approved sellers' featured items will appear here. Run the seed script or feature a listing from the admin dashboard." action={<Link href="/become-seller" className={btn}>Become a Seller</Link>} />}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{featured?.map(l => <ListingCard key={l._id} l={l} />)}</div>
      </section>

      <section className="bg-[#2B211C] py-12"><div className="mx-auto max-w-7xl px-4">
        <h2 className="text-2xl font-bold text-[#F3ECE4] md:text-3xl">Popular Categories</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {cats.length === 0 && Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-28" />)}
          {cats.map(c => <Link key={c._id} href={`/shop?category=${c._id}`} className="rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] p-4 text-center transition hover:-translate-y-0.5 hover:border-[#C0502A]">
            {c.image ? <img src={c.image} alt="" className="mx-auto h-14 w-full rounded-lg object-cover" /> : <div className="text-3xl">🛍️</div>}
            <p className="mt-2 font-semibold">{c.name}</p><p className="text-xs text-[#2B211C]/55">{c.listingCount || 0} listings</p></Link>)}
        </div>
      </div></section>

      <section className="mx-auto max-w-7xl px-4 py-12">
        <h2 className="text-2xl font-bold md:text-3xl">How ReLoop Works</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {[["1", "Create an account", "Register as a buyer instantly, or apply to sell."], ["2", "Browse or list", "Search real listings, or submit yours for approval."], ["3", "Pay securely", "Stripe Checkout — price always comes from the listing."], ["4", "Receive & review", "Seller ships, you confirm delivery and leave a review."]].map(([n, t, d]) => (
            <div key={n} className="rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] p-5"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C0502A] font-bold text-white">{n}</span><h3 className="mt-3 font-semibold">{t}</h3><p className="mt-1 text-sm text-[#2B211C]/60">{d}</p></div>))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14">
        <h2 className="text-2xl font-bold md:text-3xl">Why Choose ReLoop?</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[["🛡️ Verified Sellers", "Sellers are NIDchecked and approved by admins."], ["🔍 Moderated Listings", "Every listing is reviewed before it goes public."], ["💳 Secure Payments", "Stripe Checkout with server-side verification."], ["⭐ Community Reviews", "Only buyers of delivered orders can review."], ["🤖 AI Assistant", "Describe what you need — get real matches only."]].map(([t, d]) => <div key={t} className="rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] p-4"><h3 className="font-semibold">{t}</h3><p className="mt-1 text-sm text-[#2B211C]/60">{d}</p></div>)}
        </div>
        <div className="mt-10 rounded-3xl bg-[#C0502A] p-8 text-center text-white md:p-12">
          <h3 className="text-2xl font-bold md:text-3xl">Have something to sell?</h3>
          <p className="mx-auto mt-2 max-w-lg text-white/85">Turn your unused items into cash. Apply in minutes, get approved, and list — ReLoop handles buyers and payments.</p>
          <Link href="/become-seller" className="mt-5 inline-block rounded-lg bg-white px-6 py-3 font-bold text-[#C0502A] hover:bg-[#2B211C]">Start Selling →</Link>
        </div>
      </section>
    </div>
  );
}
