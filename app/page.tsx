"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import ListingCard from "@/components/ListingCard";
import { api } from "@/lib/api";
import { Skeleton, Empty, btn, btnGhost } from "@/lib/useMe";

const HERO_WORDS = ["phones", "furniture", "books", "fashion", "gadgets"];

function HeroCard({ l, className = "", delay = "0s" }: any) {
  return (
    <Link href={l?._id ? `/listings/${l._id}` : "/shop"} className={`group block w-56 overflow-hidden rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] shadow-xl transition duration-300 hover:!rotate-0 hover:scale-[1.03] ${className}`} style={{ animationDelay: delay }}>
      {l?.images?.[0] ? <img src={l.images[0]} alt={l.title} className="h-32 w-full object-cover" /> : <div className="flex h-32 items-center justify-center bg-[#EFE6DA] text-4xl">🛍️</div>}
      <div className="p-3">
        <p className="line-clamp-1 text-sm font-bold text-[#2B211C] group-hover:text-[#C0502A]">{l?.title || "Featured listing"}</p>
        <p className="mt-0.5 text-xs font-semibold text-[#C0502A]">{l ? `৳${Number(l.price).toLocaleString("en-IN")}` : "—"} <span className="font-normal text-[#A47864]">· {l?.condition || ""} · {l?.location || ""}</span></p>
      </div>
    </Link>
  );
}

export default function Home() {
  const [featured, setFeatured] = useState<any[] | null>(null);
  const [cats, setCats] = useState<any[]>([]);
  const [err, setErr] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  useEffect(() => {
    api("/api/listings/featured").then(setFeatured).catch(e => { setErr(e.message); setFeatured([]); });
    api("/api/categories").then(setCats).catch(() => {});
    const t = setInterval(() => setWordIdx(i => (i + 1) % HERO_WORDS.length), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <div>
      <section className="relative overflow-hidden">
        <div aria-hidden className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#C0502A]/15 blur-3xl" />
        <div aria-hidden className="absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-[#A47864]/20 blur-3xl" />
        <div aria-hidden className="absolute inset-0 opacity-[0.35]" style={{ backgroundImage: "radial-gradient(#DECBB4 1.2px, transparent 1.2px)", backgroundSize: "26px 26px" }} />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 md:py-24 lg:grid-cols-2">
          <div className="animate-rise">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#DECBB4] bg-[#FFFBF4] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-[#C0502A] shadow-sm">
              <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C0502A] opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-[#C0502A]" /></span>
              Community Buy &amp; Sell
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-[1.08] md:text-6xl">
              Give pre-loved{" "}
              <span key={wordIdx} className="animate-word text-[#C0502A]">{HERO_WORDS[wordIdx]}</span><br />
              a <span className="relative inline-block">second loop.
                <svg aria-hidden viewBox="0 0 220 12" className="absolute -bottom-1 left-0 w-full text-[#A47864]" preserveAspectRatio="none"><path d="M3 9c60-6 150-6 214-3" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" /></svg>
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#2B211C]/75">Buy and sell quality second-hand goods from verified sellers near you — every listing moderated, every payment secured by Stripe.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/shop" className={`${btn} px-6 py-3 text-base shadow-md transition hover:-translate-y-0.5`}>Explore Listings →</Link>
              <Link href="/become-seller" className={`${btnGhost} px-6 py-3 text-base transition hover:-translate-y-0.5`}>Start Selling</Link>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-[#2B211C]/70">
              <span><span className="text-[#C0502A]">✓</span> Verified sellers</span>
              <span><span className="text-[#C0502A]">✓</span> Moderated listings</span>
              <span><span className="text-[#C0502A]">✓</span> Secure payments</span>
              <span><span className="text-[#C0502A]">✓</span> AI shopping assistant</span>
            </div>
          </div>

          {/* Animated real-listing showcase */}
          <div className="relative mx-auto hidden h-[440px] w-full max-w-lg md:block" aria-hidden={false}>
            <div className="absolute left-1/2 top-1/2 w-64 -translate-x-1/2 -translate-y-1/2 -rotate-2 transition duration-300 hover:rotate-0">
              <HeroCard l={featured?.[0]} />
            </div>
            <div className="animate-floaty absolute left-0 top-2 rotate-[5deg]">
              <HeroCard l={featured?.[1]} delay="0.6s" />
            </div>
            <div className="animate-floaty-delay absolute bottom-0 right-0 -rotate-[5deg]">
              <HeroCard l={featured?.[2]} delay="1.1s" />
            </div>
            <div className="absolute -top-3 right-4 h-28 w-28">
              <svg viewBox="0 0 100 100" className="animate-spin-slow h-full w-full text-[#2B211C]">
                <defs><path id="circ" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
                <text fontSize="10.5" letterSpacing="2.5" fill="currentColor" fontWeight="700"><textPath href="#circ">REUSE • RESELL • REPEAT • </textPath></text>
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-2xl text-[#C0502A]">↻</span>
            </div>
            <span className="animate-floaty absolute -left-2 bottom-16 rounded-full border border-[#DECBB4] bg-[#FFFBF4] px-3.5 py-2 text-xs font-bold text-[#2B211C] shadow-lg" style={{ animationDelay: "0.4s" }}>🛡️ Verified Seller</span>
            <span className="animate-floaty-delay absolute right-2 top-40 rounded-full border border-[#DECBB4] bg-[#FFFBF4] px-3.5 py-2 text-xs font-bold text-[#2B211C] shadow-lg">💳 Stripe Secure Payment</span>
          </div>
        </div>
      </section>

      {/* Scrolling marquee */}
      <div className="marquee-wrap overflow-hidden bg-[#2B211C] py-3.5" aria-hidden>
        <div className="animate-marquee flex w-max items-center gap-10 pr-10">
          {[...Array(2)].map((_, dup) => (
            <div key={dup} className="flex items-center gap-10">
              {(cats.length ? cats.map((c: any) => c.name) : ["Electronics", "Furniture", "Vehicles", "Books", "Fashion", "Home Appliances"]).concat(["Verified Sellers", "Secure Payments", "Community Reviews"]).map((item: string, i: number) => (
                <span key={i} className="flex items-center gap-10 whitespace-nowrap text-sm font-semibold uppercase tracking-widest text-[#F3ECE4]/85">{item}<span className="text-[#C0502A]">✦</span></span>
              ))}
            </div>
          ))}
        </div>
      </div>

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
