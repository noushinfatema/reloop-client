"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Logo from "./Logo";
import { useMe, btn } from "@/lib/useMe";
import { signOut } from "@/lib/auth-client";
import { clearJwtCache } from "@/lib/api";
import { toast } from "./Toast";

const NAV = [["Home", "/"], ["Browse Listings", "/shop"], ["Categories", "/categories"], ["About Us", "/about"], ["Contact", "/contact"]] as const;

export default function Navbar() {
  const { me, signedIn, loading } = useMe();
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);
  const [q, setQ] = useState("");
  const router = useRouter();
  const dash = me?.role === "admin" ? "/dashboard/admin" : me?.role === "seller" ? "/dashboard/seller" : "/dashboard/user";
  const logout = async () => { await signOut(); clearJwtCache(); setDrop(false); toast("Logged out"); router.push("/"); router.refresh(); };

  return (
    <header className="sticky top-0 z-50 border-b border-[#0c5546] bg-[#012A23]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        <Link href="/"><Logo /></Link>
        <form className="hidden flex-1 md:flex" onSubmit={e => { e.preventDefault(); router.push(`/shop?search=${encodeURIComponent(q)}`); }}>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search products, e.g. iPhone, desk, MacBook…" className="w-full rounded-l-lg border border-[#0c5546] bg-[#04382E] px-3 py-2 text-sm text-[#F9EFDB] outline-none placeholder:text-[#F9EFDB]/40 focus:border-[#C12589]" />
          <button className="rounded-r-lg bg-[#C12589] px-4 text-sm font-semibold text-white hover:bg-[#a61e72]">Search</button>
        </form>
        <nav className="ml-auto hidden items-center gap-1 lg:flex">
          {NAV.map(([label, href]) => <Link key={href} href={href} className="rounded-lg px-3 py-2 text-sm text-[#F9EFDB]/85 hover:bg-white/10 hover:text-white">{label}</Link>)}
          {!loading && !signedIn && <>
            <Link href="/login" className="px-3 py-2 text-sm font-semibold text-[#F9EFDB] hover:text-white">Login</Link>
            <Link href="/register" className={btn}>Register</Link>
          </>}
          {signedIn && me && (
            <div className="relative">
              <button onClick={() => setDrop(v => !v)} className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-white/10">
                {me.image || me.profileImage ? <img src={me.image || me.profileImage} alt="" className="h-8 w-8 rounded-full object-cover" /> : <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C12589] text-sm font-bold text-white">{me.name?.[0]?.toUpperCase()}</span>}
                <span className="hidden text-sm font-medium xl:block">{me.name}</span><span aria-hidden>▾</span>
              </button>
              {drop && <div className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-[#0c5546] bg-[#04382E] p-2 shadow-xl">
                <p className="px-3 py-1 text-xs uppercase tracking-wide text-[#F9EFDB]/50">{me.role}{me.role === "seller" ? ` · ${me.sellerStatus}` : ""}</p>
                <Link onClick={() => setDrop(false)} href={dash} className="block rounded-lg px-3 py-2 text-sm hover:bg-white/10">Dashboard</Link>
                {me.role === "seller" && <Link onClick={() => setDrop(false)} href="/dashboard/seller/listings" className="block rounded-lg px-3 py-2 text-sm hover:bg-white/10">My Listings</Link>}
                <Link onClick={() => setDrop(false)} href={me.role === "seller" ? "/dashboard/seller/purchases" : "/dashboard/user/orders"} className="block rounded-lg px-3 py-2 text-sm hover:bg-white/10">My Orders</Link>
                <Link onClick={() => setDrop(false)} href={`${dash}/profile`} className="block rounded-lg px-3 py-2 text-sm hover:bg-white/10">Profile Settings</Link>
                <button onClick={logout} className="block w-full rounded-lg px-3 py-2 text-left text-sm text-red-300 hover:bg-white/10">Logout</button>
              </div>}
            </div>
          )}
        </nav>
        <button className="ml-auto rounded-lg border border-[#F9EFDB]/30 px-3 py-2 lg:hidden" onClick={() => setOpen(v => !v)} aria-label="Menu">☰</button>
      </div>
      {open && <div className="border-t border-[#0c5546] px-4 py-3 lg:hidden">
        <form className="mb-3 flex md:hidden" onSubmit={e => { e.preventDefault(); setOpen(false); router.push(`/shop?search=${encodeURIComponent(q)}`); }}>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search…" className="w-full rounded-l-lg border border-[#0c5546] bg-[#04382E] px-3 py-2 text-sm" />
          <button className="rounded-r-lg bg-[#C12589] px-3 text-sm font-semibold text-white">Go</button>
        </form>
        {NAV.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 hover:bg-white/10">{label}</Link>)}
        {!signedIn && <div className="mt-2 flex gap-2"><Link href="/login" onClick={() => setOpen(false)} className={btn}>Login</Link><Link href="/register" onClick={() => setOpen(false)} className="rounded-lg border border-[#F9EFDB]/30 px-4 py-2.5 text-sm font-semibold">Register</Link></div>}
        {signedIn && me && <div className="mt-2">
          <Link href={dash} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 hover:bg-white/10">Dashboard ({me.role})</Link>
          <Link href="/dashboard/user/orders" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 hover:bg-white/10">My Orders</Link>
          <button onClick={logout} className="block w-full rounded-lg px-3 py-2 text-left text-red-300">Logout</button>
        </div>}
      </div>}
    </header>
  );
}
