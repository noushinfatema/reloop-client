"use client";
import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";
import { btn, btnGhost } from "@/lib/useMe";
import { toast } from "@/components/Toast";

function Inner() {
  const sp = useSearchParams();
  const sessionId = sp.get("session_id");
  const orderId = sp.get("orderId");
  const [state, setState] = useState<"verifying" | "paid" | "unpaid" | "error">("verifying");
  const [msg, setMsg] = useState("Verifying your payment with Stripe on the server…");
  const tries = useRef(0);

  // Server-side verification only — landing here never marks an order paid by itself.
  // Retries are safe (idempotent) and never clear the session.
  useEffect(() => {
    let alive = true;
    async function verify() {
      if (!sessionId) { setState("error"); setMsg("Missing Stripe session id in the return URL."); return; }
      try {
        const r = await api("/api/payments/verify", { method: "POST", body: JSON.stringify({ sessionId }) });
        if (!alive) return;
        if (r.paid) { setState("paid"); setMsg("Payment verified ✓ Your order is confirmed and visible to the seller."); toast("Payment successful"); }
        else if (tries.current < 3) { tries.current++; setMsg("Stripe hasn't confirmed yet — checking again…"); setTimeout(verify, 3000); }
        else { setState("unpaid"); setMsg("Payment is not completed in Stripe yet. You can check again from your orders."); }
      } catch (e: any) {
        if (!alive) return;
        if (tries.current < 2) { tries.current++; setMsg(`Verification hit a problem (${e.message}) — retrying safely…`); setTimeout(verify, 3000); }
        else { setState("error"); setMsg(`${e.message} — don't worry, your login is untouched. Retry below.`); }
      }
    }
    verify();
    return () => { alive = false; };
  }, [sessionId]);

  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center">
      <div className="rounded-3xl border border-[#DECBB4] bg-[#FFFBF4] p-8">
        {state === "verifying" && <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#2B211C]/20 border-t-[#C0502A]" />}
        <h1 className="mt-4 text-2xl font-bold">{state === "paid" ? "🎉 Payment Successful" : state === "verifying" ? "Verifying…" : "Payment Not Confirmed"}</h1>
        <p className="mt-2 text-sm text-[#2B211C]/70">{msg}</p>
        {orderId && <p className="mt-3 text-xs text-[#2B211C]/50">Order: {orderId}</p>}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link href="/dashboard/user/orders" className={btn}>My Orders</Link>
          <Link href="/shop" className={btnGhost}>Continue Shopping</Link>
          {state !== "paid" && sessionId && <button className={btnGhost} onClick={() => window.location.reload()}>Retry Verification</button>}
        </div>
      </div>
    </div>
  );
}
export default function PaymentSuccessPage() { return <Suspense><Inner /></Suspense>; }
