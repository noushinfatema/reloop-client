import Link from "next/link";
export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <p className="text-6xl font-extrabold text-[#C0502A]">404</p>
      <h1 className="mt-3 text-2xl font-bold">This page took a different loop</h1>
      <p className="mt-2 text-[#2B211C]/65">The page you&apos;re looking for doesn&apos;t exist or was moved.</p>
      <div className="mt-6 flex justify-center gap-2">
        <Link href="/" className="rounded-lg bg-[#C0502A] px-5 py-2.5 font-semibold text-white hover:bg-[#9E3F1E]">Go Home</Link>
        <Link href="/shop" className="rounded-lg border border-[#2B211C]/30 px-5 py-2.5 font-semibold hover:bg-[#EFE6DA]">Browse Listings</Link>
      </div>
    </div>
  );
}
