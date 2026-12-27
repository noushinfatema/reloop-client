"use client";
import Link from "next/link";
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p className="mt-2 text-[#F9EFDB]/65">An unexpected error occurred. Your session is unaffected — try again, or head home.</p>
      <div className="mt-6 flex justify-center gap-2">
        <button onClick={reset} className="rounded-lg bg-[#C12589] px-5 py-2.5 font-semibold text-white hover:bg-[#a61e72]">Try Again</button>
        <Link href="/" className="rounded-lg border border-[#F9EFDB]/30 px-5 py-2.5 font-semibold hover:bg-white/10">Home</Link>
      </div>
    </div>
  );
}
