import Link from "next/link";
export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <p className="text-6xl font-extrabold text-[#C12589]">404</p>
      <h1 className="mt-3 text-2xl font-bold">This page took a different loop</h1>
      <p className="mt-2 text-[#F9EFDB]/65">The page you&apos;re looking for doesn&apos;t exist or was moved.</p>
      <div className="mt-6 flex justify-center gap-2">
        <Link href="/" className="rounded-lg bg-[#C12589] px-5 py-2.5 font-semibold text-white hover:bg-[#a61e72]">Go Home</Link>
        <Link href="/shop" className="rounded-lg border border-[#F9EFDB]/30 px-5 py-2.5 font-semibold hover:bg-white/10">Browse Listings</Link>
      </div>
    </div>
  );
}
