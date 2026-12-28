"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api, fmtPrice } from "@/lib/api";
import { Badge, PageTitle } from "@/components/dash";
import { btn, btnGhost, inputCls, Skeleton, Empty } from "@/lib/useMe";
import { toast } from "@/components/Toast";

const STEPS = ["pending", "confirmed", "shipped", "delivered"];

export default function OrderDetail({ id, sellerView = false }: { id: string; sellerView?: boolean }) {
  const [data, setData] = useState<any>(null);
  const [err, setErr] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const load = () => api(`/api/orders/${id}`).then(setData).catch(e => setErr(e.message));
  useEffect(() => { load(); }, [id]); // eslint-disable-line
  if (err) return <Empty title="Couldn't load order" hint={err} />;
  if (!data) return <Skeleton className="h-80" />;
  const o = data.order;
  const stepIdx = Math.max(0, STEPS.indexOf(o.status));
  async function patchStatus(status: string) {
    try { await api(`/api/orders/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) }); toast(`Order ${status}`); load(); }
    catch (e: any) { toast(e.message, false); }
  }
  async function retryPay() {
    try { const r = await api(`/api/payments/retry/${id}`, { method: "POST" }); window.location.href = r.url; }
    catch (e: any) { toast(e.message, false); }
  }
  async function syncStatus() {
    try { await api(`/api/payments/status/${id}`); toast("Status synced with Stripe"); load(); }
    catch (e: any) { toast(e.message, false); }
  }
  async function review(e: any) {
    e.preventDefault();
    try { await api("/api/reviews", { method: "POST", body: JSON.stringify({ orderId: id, rating, comment }) }); toast("Review submitted ⭐"); load(); }
    catch (err: any) { toast(err.message, false); }
  }
  return (
    <div>
      <PageTitle title={`Order #${String(o._id).slice(-8)}`} sub={new Date(o.createdAt).toLocaleString()} />
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] p-5">
            <h3 className="font-bold">Timeline</h3>
            <div className="mt-4 flex items-center gap-1">{STEPS.map((s, i) => (
              <div key={s} className="flex items-center gap-1 last:flex-1">
                <span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${i <= stepIdx && o.status !== "cancelled" ? "bg-[#C0502A] text-white" : "bg-[#E9DFCE]"}`}>{i + 1}</span>
                <span className="text-xs capitalize">{s}</span>{i < STEPS.length - 1 && <span className="h-px flex-1 bg-white/20" />}
              </div>))}</div>
            <div className="mt-4 flex flex-wrap gap-2 text-sm">
              <span>Amount <b>{fmtPrice(o.amount)}</b></span><Badge v={o.paymentStatus} /><Badge v={o.status} />
            </div>
            <p className="mt-2 text-sm text-[#2B211C]/65">Ship to: {o.shippingAddress}</p>
            {data.payment && <p className="mt-1 text-xs text-[#2B211C]/50">Transaction: {data.payment.transactionId || data.payment.stripeSessionId || "—"} · {data.payment.method}</p>}
          </div>
          <div className="rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] p-5">
            <h3 className="font-bold">Listing &amp; Seller</h3>
            {o.listing && <Link href={`/listings/${o.listing._id}`} className="mt-2 flex items-center gap-3 hover:opacity-80">
              <img src={o.listing.images?.[0] || ""} alt="" className="h-16 w-20 rounded-xl object-cover" />
              <span><span className="block font-semibold">{o.listing.title}</span><span className="text-sm text-[#2B211C]/60">{o.seller?.name} · {o.listing.location}</span></span></Link>}
          </div>
          <div className="flex flex-wrap gap-2">
            {!sellerView && o.status === "shipped" && <button onClick={() => patchStatus("delivered")} className={btn}>Mark as Delivered</button>}
            {sellerView && o.status === "confirmed" && o.paymentStatus === "paid" && <button onClick={() => patchStatus("shipped")} className={btn}>Mark as Shipped</button>}
            {sellerView && o.status === "shipped" && <button onClick={() => patchStatus("delivered")} className={btn}>Mark as Delivered</button>}
            {!sellerView && o.paymentStatus === "unpaid" && o.status === "pending" && <>
              <button onClick={retryPay} className={btn}>Retry Payment</button>
              <button onClick={syncStatus} className={btnGhost}>Check Payment Status</button>
            </>}
            {o.paymentStatus === "paid" && <button onClick={() => window.print()} className={btnGhost}>Download Receipt</button>}
            {!sellerView && o.status === "pending" && <button onClick={() => patchStatus("cancelled")} className={btnGhost}>Cancel Order</button>}
          </div>
        </div>
        <div>
          {!sellerView && o.status === "delivered" && !data.review && (
            <form onSubmit={review} className="rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] p-5">
              <h3 className="font-bold">Leave a Review</h3>
              <div className="mt-3 flex gap-1">{[1, 2, 3, 4, 5].map(n => <button type="button" key={n} onClick={() => setRating(n)} className={`text-2xl ${n <= rating ? "text-amber-300" : "text-[#2B211C]/30"}`}>★</button>)}</div>
              <textarea className={`${inputCls} mt-3`} rows={3} placeholder="How was the item and seller?" value={comment} onChange={e => setComment(e.target.value)} />
              <button className={`${btn} mt-3`}>Submit Review</button>
            </form>
          )}
          {data.review && <div className="rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] p-5"><h3 className="font-bold">Your Review</h3><p className="mt-1 text-amber-300">{"★".repeat(data.review.rating)}</p><p className="text-sm text-[#2B211C]/70">{data.review.comment}</p></div>}
          {sellerView && o.buyer && <div className="rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] p-5"><h3 className="font-bold">Buyer</h3><p className="text-sm">{o.buyer.name} · {o.buyer.email}</p></div>}
        </div>
      </div>
    </div>
  );
}
