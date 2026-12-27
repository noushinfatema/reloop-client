"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useMe, btn, btnGhost } from "@/lib/useMe";
import { toast } from "@/components/Toast";
function Inner() {
  const sp = useSearchParams();
  const orderId = sp.get("orderId");
  const { signedIn } = useMe();
  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center">
      <div className="rounded-3xl border border-[#0c5546] bg-[#04382E] p-8">
        <div className="text-5xl">↩️</div>
        <h1 className="mt-3 text-2xl font-bold">Checkout Cancelled</h1>
        <p className="mt-2 text-sm text-[#F9EFDB]/70">No payment was taken. You&apos;re still logged in{signedIn ? "" : ""} — your order stays as unpaid and you can retry payment anytime from My Orders (no duplicate order is created).</p>
        {orderId && <p className="mt-3 text-xs text-[#F9EFDB]/50">Order: {orderId}</p>}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link href="/dashboard/user/orders" className={btn}>Retry from My Orders</Link>
          <Link href="/shop" className={btnGhost} onClick={() => toast("Welcome back!")}>Back to Shop</Link>
        </div>
      </div>
    </div>
  );
}
export default function PaymentCancelPage() { return <Suspense><Inner /></Suspense>; }
