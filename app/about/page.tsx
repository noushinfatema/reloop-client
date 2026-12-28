import Link from "next/link";
export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-4xl font-bold">About ReLoop</h1>
      <p className="mt-4 text-lg text-[#2B211C]/75">Reuse. Resell. Repeat. ReLoop is a community buy &amp; sell marketplace for pre-loved goods in Bangladesh.</p>
      <div className="mt-8 space-y-5 text-[#2B211C]/75">
        <p>Every year, perfectly good phones, furniture, books and appliances sit unused in homes while someone a few streets away is looking for exactly that item. ReLoop closes that loop: verified sellers list items, admins moderate every listing, and buyers pay securely through Stripe with server-verified payments.</p>
        <p><b className="text-[#2B211C]">Trust first.</b> Sellers apply with business details and an NID/document and are approved by an admin before they can list. Reviews are only allowed after a delivered, paid order — so the feedback you read is real.</p>
        <p><b className="text-[#2B211C]">Built for the community.</b> Students save on textbooks, families find affordable furniture, and sellers earn from items they no longer use. Fewer goods in landfills, more value in people&apos;s pockets.</p>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[["Verified Sellers", "NID-checked & admin approved"], ["Moderated Listings", "Reviewed before going live"], ["Secure Payments", "Stripe-verified checkout"]].map(([t, d]) => <div key={t} className="rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] p-5"><h3 className="font-semibold">{t}</h3><p className="mt-1 text-sm text-[#2B211C]/60">{d}</p></div>)}
      </div>
      <h2 className="mt-10 text-2xl font-bold">Terms (summary)</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[#2B211C]/70">
        <li>Sellers must list only items they own and describe condition honestly.</li>
        <li>Payments are processed by Stripe; orders are confirmed only after backend verification.</li>
        <li>Buyers confirm delivery in their dashboard; reviews require a delivered order.</li>
        <li>ReLoop may remove listings or suspend accounts that violate marketplace rules.</li>
      </ul>
      <Link href="/shop" className="mt-8 inline-block rounded-lg bg-[#C0502A] px-6 py-3 font-semibold text-white hover:bg-[#9E3F1E]">Browse the marketplace →</Link>
    </div>
  );
}
