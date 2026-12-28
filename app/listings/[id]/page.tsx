"use client";
import { use, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { api, fmtPrice, CONDITION_LABEL, cartChanged } from "@/lib/api";
import { useMe, btn, btnGhost, inputCls, Empty } from "@/lib/useMe";
import { toast } from "@/components/Toast";

export default function ListingDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const sp = useSearchParams();
  const router = useRouter();
  const { me, signedIn, loading, reload } = useMe();
  const [data, setData] = useState<any>(null);
  const [err, setErr] = useState("");
  const [addr, setAddr] = useState("");
  const [buying, setBuying] = useState(false);
  const [wishOverride, setWishOverride] = useState<boolean | null>(null);
  const inWish = wishOverride ?? !!me?.wishlist?.includes(id);
  const setInWish = (v: boolean) => setWishOverride(v);
  void sp;

  // Details page is login-gated: guests are sent to login, then returned here.
  useEffect(() => {
    if (!loading && !signedIn) router.replace(`/login?next=${encodeURIComponent(`/listings/${id}`)}`);
  }, [loading, signedIn, id, router]);

  useEffect(() => {
    if (signedIn) api(`/api/listings/${id}`).then(setData).catch(e => setErr(e.message));
  }, [id, signedIn]); // eslint-disable-line

  const inCart = !!me?.cart?.includes(id);
  async function addToCart() {
    try {
      if (inCart) { router.push("/cart"); return; }
      await api(`/api/users/me/cart/${id}`, { method: "POST" });
      cartChanged(); reload();
      toast("Added to cart 🛒");
    } catch (e: any) { toast(e.message, false); }
  }

  async function buy() {
    if (!signedIn) { router.push(`/login?next=${encodeURIComponent(`/listings/${id}`)}`); return; }
    if (!addr.trim()) { toast("Please enter a shipping address", false); return; }
    setBuying(true);
    try {
      const r = await api("/api/payments/create-checkout", { method: "POST", body: JSON.stringify({ listingId: id, shippingAddress: addr }) });
      window.location.href = r.url; // Stripe-hosted checkout; session lives in cookie, untouched
    } catch (e: any) { toast(e.message, false); setBuying(false); }
  }
  async function wishlist() {
    if (!signedIn) { router.push(`/login?next=${encodeURIComponent(`/listings/${id}`)}`); return; }
    try {
      if (inWish) { await api(`/api/users/me/wishlist/${id}`, { method: "DELETE" }); setInWish(false); toast("Removed from wishlist"); }
      else { await api(`/api/users/me/wishlist/${id}`, { method: "POST" }); setInWish(true); toast("Added to wishlist ❤️"); }
    } catch (e: any) { toast(e.message, false); }
  }

  if (err) return <div className="mx-auto max-w-4xl px-4 py-12"><Empty title="Listing unavailable" hint={err} action={<Link href="/shop" className={btn}>Browse listings</Link>} /></div>;
  if (!data) return <div className="mx-auto max-w-6xl px-4 py-10"><div className="h-96 animate-pulse rounded-3xl bg-[#E9DFCE]" /></div>;
  const l = data.listing;
  const own = me && String(l.sellerId) === me._id;
  const available = ["approved", "active"].includes(l.status);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <Link href="/shop" className="text-sm text-[#2B211C]/60 hover:text-[#C0502A]">← Back to browse</Link>
      <div className="mt-4 grid gap-8 md:grid-cols-2">
        <div>
          <img src={l.images?.[0] || "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=60"} alt={l.title} className="aspect-[4/3] w-full rounded-3xl object-cover" />
          <div className="mt-3 flex gap-3">{(l.images || []).slice(1, 4).map((s: string, i: number) => <img key={i} src={s} alt="" className="h-20 w-28 rounded-xl object-cover" />)}</div>
        </div>
        <div>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="rounded-full bg-[#C0502A] px-2 py-1 font-semibold text-white">{CONDITION_LABEL[l.condition] || l.condition}</span>
            {l.category?.name && <span className="rounded-full bg-[#E9DFCE] px-2 py-1">{l.category.name}</span>}
            <span className="rounded-full bg-[#E9DFCE] px-2 py-1">Status: {l.status}</span>
          </div>
          <h1 className="mt-3 text-3xl font-bold">{l.title}</h1>
          <p className="mt-1 text-2xl font-extrabold text-[#2B211C]">{fmtPrice(l.price)}</p>
          <p className="mt-3 whitespace-pre-line text-[#2B211C]/75">{l.description}</p>
          <dl className="mt-5 space-y-2 text-sm">
            <div className="flex gap-2"><dt className="w-28 text-[#2B211C]/50">Location</dt><dd>{l.location || "Bangladesh"}</dd></div>
            <div className="flex gap-2"><dt className="w-28 text-[#2B211C]/50">Seller</dt><dd>{l.seller?.name || "Verified seller"}</dd></div>
            <div className="flex gap-2"><dt className="w-28 text-[#2B211C]/50">Views</dt><dd>{l.views || 0}</dd></div>
          </dl>

          {available && !own ? <div className="mt-6 rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] p-4">
            <label className="text-sm font-semibold">Shipping address</label>
            <textarea className={`${inputCls} mt-2`} rows={2} value={addr} onChange={e => setAddr(e.target.value)} placeholder="House, road, area, city — where should it be delivered?" />
            <div className="mt-3 flex flex-wrap gap-2">
              <button onClick={buy} disabled={buying} className={btn}>{buying ? "Opening Stripe…" : `Buy Now · ${fmtPrice(l.price)}`}</button>
              <button onClick={addToCart} className={btnGhost}>{inCart ? "🛒 In Cart — View" : "🛒 Add to Cart"}</button>
              <button onClick={wishlist} className={btnGhost}>{inWish ? "❤️ Wishlisted" : "♡ Wishlist"}</button>
            </div>
            <p className="mt-2 text-xs text-[#2B211C]/50">Price is taken from the listing on the server. You&apos;ll pay via Stripe Checkout; payment is verified by our backend when you return.</p>
          </div> : own ? <p className="mt-6 rounded-xl bg-[#E9DFCE] p-3 text-sm">This is your listing.</p> : <p className="mt-6 rounded-xl bg-amber-500/15 p-3 text-sm text-amber-800">This listing is no longer available for purchase.</p>}
        </div>
      </div>

      <section className="mt-10 max-w-3xl">
        <h2 className="text-xl font-bold">Reviews</h2>
        {data.reviews?.length === 0 ? <p className="mt-2 text-sm text-[#2B211C]/60">No reviews yet — reviews appear after delivered orders.</p> :
          data.reviews.map((rv: any) => <div key={rv._id} className="mt-3 rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] p-4">
            <span className="text-amber-300">{"★".repeat(rv.rating)}{"☆".repeat(5 - rv.rating)}</span>
            <p className="mt-1 text-sm text-[#2B211C]/75">{rv.comment}</p>
          </div>)}
      </section>
    </div>
  );
}
