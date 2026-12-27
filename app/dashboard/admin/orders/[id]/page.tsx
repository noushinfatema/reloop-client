"use client";
import { use, useState } from "react";
import { useRouter } from "next/navigation";
import OrderDetail from "@/components/OrderDetail";
import { api } from "@/lib/api";
import { btnGhost } from "@/lib/useMe";
import { toast } from "@/components/Toast";
export default function P({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  async function refund() {
    if (!window.confirm("Mark this order refunded? This updates payment + order status (note: Stripe refund itself is done in the Stripe dashboard).")) return;
    setBusy(true);
    try { await api(`/api/orders/${id}/status`, { method: "PATCH", body: JSON.stringify({ status: "refunded" }) }); toast("Order marked refunded"); router.refresh(); }
    catch (e: any) { toast(e.message, false); } finally { setBusy(false); }
  }
  return <div>
    <div className="mb-4"><button disabled={busy} onClick={refund} className={btnGhost}>Handle Refund (mark refunded)</button></div>
    <OrderDetail id={id} />
  </div>;
}
