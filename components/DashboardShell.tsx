"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useMe } from "@/lib/useMe";
import { toast } from "./Toast";

const LINKS: Record<string, [string, string][]> = {
  user: [["Overview", "/dashboard/user"], ["My Cart", "/cart"], ["My Orders", "/dashboard/user/orders"], ["Wishlist", "/dashboard/user/wishlist"], ["My Reviews", "/dashboard/user/reviews"], ["Become a Seller", "/dashboard/user/become-seller"], ["Notifications", "/dashboard/user/notifications"], ["Profile", "/dashboard/user/profile"]],
  seller: [["Overview", "/dashboard/seller"], ["My Listings", "/dashboard/seller/listings"], ["Create Listing", "/dashboard/seller/listings/create"], ["My Sales", "/dashboard/seller/sales"], ["My Purchases", "/dashboard/seller/purchases"], ["Notifications", "/dashboard/seller/notifications"], ["Profile", "/dashboard/seller/profile"]],
  admin: [["Overview", "/dashboard/admin"], ["Users", "/dashboard/admin/users"], ["Sellers & Applications", "/dashboard/admin/sellers"], ["Listings", "/dashboard/admin/listings"], ["Categories", "/dashboard/admin/categories"], ["Orders", "/dashboard/admin/orders"], ["Transactions", "/dashboard/admin/transactions"], ["Reviews", "/dashboard/admin/reviews"], ["Profile", "/dashboard/admin/profile"]],
};

export default function DashboardShell({ role, children, sellerGate = false }: { role: "user" | "seller" | "admin"; children: React.ReactNode; sellerGate?: boolean }) {
  const { me, loading, signedIn, error } = useMe();
  const router = useRouter();
  const path = usePathname();
  useEffect(() => { if (!loading && !signedIn) router.replace(`/login?next=${encodeURIComponent(path)}`); }, [loading, signedIn, path, router]);
  if (loading) return <div className="mx-auto max-w-7xl px-4 py-10"><div className="h-64 animate-pulse rounded-2xl bg-[#E9DFCE]" /></div>;
  if (!signedIn) return <div className="px-4 py-16 text-center text-[#2B211C]/70">Redirecting to login…</div>;
  if (error) return <div className="mx-auto max-w-3xl px-4 py-16 text-center"><p className="text-red-300">{error}</p><p className="mt-2 text-sm text-[#2B211C]/60">Your session is still saved — this is a network/server issue, not a logout.</p></div>;
  if (!me) return null;
  if (role === "admin" && me.role !== "admin") return <Unauthorized />;
  if (role === "user" && me.role === "admin") { /* admins may view, but keep shell */ }
  if (sellerGate && !(me.role === "seller" && me.sellerStatus === "approved")) {
    return <div className="mx-auto max-w-3xl px-4 py-16 text-center">
      <div className="rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] p-8">
        <h1 className="text-2xl font-bold">Seller access {me.sellerStatus === "pending" ? "is pending approval" : "requires approval"}</h1>
        <p className="mt-2 text-[#2B211C]/65">Status: <b>{me.sellerStatus || "none"}</b>. You can log in and shop as a buyer, but listing creation unlocks after an admin approves your application.</p>
        <Link href="/dashboard/user/become-seller" className="mt-5 inline-block rounded-lg bg-[#C0502A] px-5 py-2.5 font-semibold text-white hover:bg-[#9E3F1E]">Apply / Track Application</Link>
      </div>
    </div>;
  }
  const links = LINKS[role];
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 md:flex-row">
      <aside className="md:w-60 md:shrink-0">
        <div className="rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] p-3">
          <p className="px-2 pb-2 text-xs uppercase tracking-wide text-[#2B211C]/50">{role} dashboard</p>
          {links.map(([label, href]) => <Link key={href} href={href} className={`mb-1 block rounded-lg px-3 py-2 text-sm ${path === href ? "bg-[#C0502A] font-semibold text-white" : "hover:bg-[#EFE6DA] text-[#2B211C]/85"}`}>{label}</Link>)}
        </div>
      </aside>
      <main className="min-w-0 flex-1">{children}</main>
    </div>
  );
}
export function Unauthorized() {
  return <div className="mx-auto max-w-2xl px-4 py-20 text-center">
    <h1 className="text-3xl font-bold">403 — Unauthorized</h1>
    <p className="mt-2 text-[#2B211C]/65">You don&apos;t have access to this area. Permissions are enforced on the server too.</p>
    <Link href="/" className="mt-5 inline-block rounded-lg bg-[#C0502A] px-5 py-2.5 font-semibold text-white">Go Home</Link>
  </div>;
}
export function Stat({ label, value }: any) {
  return <div className="rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] p-4"><p className="text-xs uppercase tracking-wide text-[#2B211C]/50">{label}</p><p className="mt-1 text-2xl font-extrabold">{value ?? 0}</p></div>;
}
export function useToastErr() { return (e: any) => toast(e.message, false); }
