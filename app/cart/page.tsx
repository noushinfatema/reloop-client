"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api, fmtPrice, cartChanged } from "@/lib/api";
import { useMe, btn, btnGhost, inputCls, Skeleton, Empty } from "@/lib/useMe";
import { toast } from "@/components/Toast";

export default function CartPage() {
  const { signedIn, loading, reload } = useMe();
  const router = useRouter();
  const [cart, setCart] = useState<any>(null);
  const [err, setErr] = useState("");
  const [addr, setAddr] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!loading && !signedIn) router.replace(`/login?next=${encodeURIComponent("/cart")}`);
  }, [loading, signedIn, router]);

  const load = () => api("/api/users/me/cart").then(setCart).catch(e => setErr(e.message));
  useEffect(() => { if (signedIn) load(); }, [signedIn]); // eslint-disable-line

  async function remove(id: string) {
    try { await api(`/api/users/me/cart/${id}`, { method: "DELETE" }); cartChanged(); reload(); load(); toast("Removed from cart"); }
    catch (e: any) { toast(e.message, false); }
  }
  async function checkout() {
    if (!cart?.items?.length) return toast("Your cart is empty", false);
    if (!addr.trim()) return toast("Please enter a shipping address", false);
    setBusy(true);
    try {
      const r = await api("/api/payments/create-cart-checkout", { method: "POST", body: JSON.stringify({ listingIds: cart.items.map((i: any) => i._id), shippingAddress: addr }) });
      window.location.href = r.url; // Stripe-hosted checkout (BDT, DB-priced total)
    } catch (e: any) { toast(e.message, false); setBusy(false); }
  }

  if (loading || !signedIn) return <div className="mx-auto max-w-4xl px-4 py-10"><Skeleton className="h-64" /></div>;
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold">My Cart 🛒</h1>
      <p className="text-sm text-[#2B211C]/60">Items are saved on your account. Checkout creates one secure Stripe payment for the total (each seller receives their own order).</p>
      {err && <div className="mt-6"><Empty title="Couldn't load cart" hint={err} /></div>}
      {!cart && !err && <div className="mt-6"><Skeleton className="h-64" /></div>}
      {cart?.items?.length === 0 && <div className="mt-6"><Empty title="Your cart is empty" hint="Add products from Browse Listings or a listing page." action={<Link href="/shop" className={btn}>Browse Listings</Link>} /></div>}
      {cart?.items?.length > 0 && (
        <div className="mt-6 grid gap-6 md:grid-cols-[1fr_340px]">
          <div className="space-y-3">
            {cart.items.map((i: any) => (
              <div key={i._id} className="flex flex-wrap items-center gap-3 rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] p-3">
                <img src={i.images?.[0] || ""} alt="" className="h-16 w-20 rounded-xl border border-[#DECBB4] object-cover" />
                <div className="min-w-0 flex-1">
                  <Link href={`/listings/${i._id}`} className="font-semibold hover:text-[#C0502A]">{i.title}</Link>
                  <p className="text-xs text-[#2B211C]/55">{i.category?.name} · {i.condition} · {i.location} · {i.status}</p>
                </div>
                <b>{fmtPrice(i.price)}</b>
                <button onClick={() => remove(i._id)} className="rounded-lg border border-[#DECBB4] px-3 py-2 text-sm font-semibold text-[#C0502A] hover:bg-[#EFE6DA]">Remove</button>
              </div>
            ))}
          </div>
          <div className="h-fit rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] p-5">
            <h2 className="font-display text-lg font-bold">Order Summary</h2>
            <div className="mt-3 space-y-1.5 text-sm">
              <p className="flex justify-between"><span>Items</span><span>{cart.count}</span></p>
              <p className="flex justify-between text-base font-bold"><span>Total (BDT)</span><span>{fmtPrice(cart.total)}</span></p>
            </div>
            <label className="mt-4 block text-sm font-semibold">Shipping address</label>
            <textarea className={`${inputCls} mt-1.5`} rows={3} value={addr} onChange={e => setAddr(e.target.value)} placeholder="House, road, area, city" />
            <button onClick={checkout} disabled={busy} className={`${btn} mt-4 w-full`}>{busy ? "Opening Stripe…" : `Checkout · ${fmtPrice(cart.total)}`}</button>
            <Link href="/shop" className={`${btnGhost} mt-2 w-full`}>Continue Shopping</Link>
            <p className="mt-3 text-xs text-[#2B211C]/50">Prices come from the listings on the server. Pay via Stripe Checkout (BDT); payment is verified by our backend when you return — your login stays untouched if you cancel.</p>
          </div>
        </div>
      )}
    </div>
  );
}
