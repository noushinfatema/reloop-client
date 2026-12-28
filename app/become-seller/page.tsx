"use client";
import { useMe } from "@/lib/useMe";
import SellerApplicationForm from "@/components/SellerApplicationForm";
export default function BecomeSellerPage() {
  const { signedIn, loading } = useMe();
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-3xl font-bold">Become a Seller</h1>
      <p className="mt-2 text-[#2B211C]/65">Sell your pre-loved items on ReLoop. Submit your business details — an admin approval unlocks your seller dashboard.</p>
      <div className="mt-6">{loading ? <div className="h-40 animate-pulse rounded-2xl bg-[#E9DFCE]" /> : <SellerApplicationForm signedIn={signedIn} />}</div>
    </div>
  );
}
