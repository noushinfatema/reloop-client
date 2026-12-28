"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { useMe, btn } from "@/lib/useMe";
import { signOut } from "@/lib/auth-client";
import { clearJwtCache, api } from "@/lib/api";
import { toast } from "./Toast";

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
      <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
    </svg>
  );
}

export default function Navbar() {
  const { me, signedIn, loading, reload } = useMe();
  const cartCount = me?.cart?.length || 0;
  useEffect(() => {
    const h = () => reload();
    window.addEventListener("cart-changed", h);
    return () => window.removeEventListener("cart-changed", h);
  }, [reload]); // eslint-disable-line
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");
  const [cats, setCats] = useState<any[]>([]);
  const router = useRouter();
  useEffect(() => { api("/api/categories").then(setCats).catch(() => {}); }, []);
  const dash = me?.role === "admin" ? "/dashboard/admin" : me?.role === "seller" ? "/dashboard/seller" : "/dashboard/user";
  const logout = async () => { await signOut(); clearJwtCache(); setDrop(false); toast("Logged out"); router.push("/"); router.refresh(); };
  const submitSearch = (e: any) => { e.preventDefault(); setSearchOpen(false); setOpen(false); router.push(`/shop?search=${encodeURIComponent(q)}`); };
  const linkCls = "whitespace-nowrap rounded-lg px-3 py-2 text-[15px] font-medium text-[#2B211C]/80 transition hover:bg-[#EFE6DA] hover:text-[#2B211C]";

  return (
    <header className="sticky top-0 z-50 border-b border-[#DECBB4] bg-[#F3ECE4]/95 backdrop-blur">
      <div className="relative mx-auto flex max-w-7xl items-center gap-3 px-4 py-3">
        <Link href="/" aria-label="ReLoop home" className="relative z-10 shrink-0"><Logo /></Link>

        {/* Center navigation */}
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 lg:flex" aria-label="Main">
          <Link href="/" className={linkCls}>Home</Link>
          <Link href="/shop" className={linkCls}>Browse Listings</Link>
          <div className="relative">
            <button onClick={() => setCatOpen(v => !v)} className={`${linkCls} flex items-center gap-1`} aria-expanded={catOpen}>
              Categories <span className={`text-[10px] text-[#A47864] transition-transform ${catOpen ? "rotate-180" : ""}`}>▾</span>
            </button>
            {catOpen && <>
              <div className="fixed inset-0 z-10" onClick={() => setCatOpen(false)} />
              <div className="absolute left-1/2 top-full z-20 mt-2 w-64 -translate-x-1/2 rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] p-2 shadow-xl">
                <p className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wide text-[#A47864]">Shop by category</p>
                {cats.length === 0 && <p className="px-3 py-2 text-sm text-[#2B211C]/60">Loading categories…</p>}
                {cats.map((c: any) => (
                  <Link key={c._id} href={`/shop?category=${c._id}`} onClick={() => setCatOpen(false)} className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-[#2B211C] transition hover:bg-[#EFE6DA]">
                    <span>{c.name}</span><span className="text-xs text-[#A47864]">{c.listingCount || 0} items</span>
                  </Link>
                ))}
                <Link href="/categories" onClick={() => setCatOpen(false)} className="mt-1 block rounded-lg bg-[#EFE6DA] px-3 py-2 text-center text-sm font-semibold text-[#C0502A] hover:bg-[#DECBB4]">View all categories →</Link>
              </div>
            </>}
          </div>
          <Link href="/about" className={linkCls}>About Us</Link>
          <Link href="/contact" className={linkCls}>Contact</Link>
        </nav>

        {/* Right actions */}
        <div className="relative z-10 ml-auto flex items-center gap-2">
          <Link href="/cart" aria-label={`Cart, ${cartCount} items`} title="My Cart" className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#DECBB4] bg-[#FFFBF4] text-lg text-[#2B211C] transition hover:border-[#C0502A] hover:text-[#C0502A]">
            🛒
            {cartCount > 0 && <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C0502A] px-1 text-[11px] font-bold text-white shadow">{cartCount}</span>}
          </Link>
          <button
            onClick={() => setSearchOpen(v => !v)}
            aria-label="Search listings"
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition ${searchOpen ? "border-[#C0502A] bg-[#C0502A] text-white" : "border-[#DECBB4] bg-[#FFFBF4] text-[#2B211C] hover:border-[#C0502A] hover:text-[#C0502A]"}`}
          >
            <SearchIcon />
          </button>
          {!loading && !signedIn && <>
            <Link href="/login" className="rounded-lg px-3 py-2 text-[15px] font-semibold text-[#2B211C] hover:text-[#C0502A]">Login</Link>
            <Link href="/register" className={`${btn} shadow-sm`}>Register</Link>
          </>}
          {signedIn && me && (
            <div className="relative">
              <button onClick={() => setDrop(v => !v)} className="flex items-center gap-2 rounded-full border border-[#DECBB4] bg-[#FFFBF4] py-1 pl-1 pr-2.5 transition hover:border-[#C0502A]">
                {me.image || me.profileImage ? <img src={me.image || me.profileImage} alt="" className="h-8 w-8 rounded-full object-cover" /> : <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C0502A] text-sm font-bold text-white">{me.name?.[0]?.toUpperCase()}</span>}
                <span className="hidden max-w-[110px] truncate text-sm font-semibold text-[#2B211C] xl:block">{me.name}</span><span aria-hidden className="text-xs text-[#A47864]">▾</span>
              </button>
              {drop && <div className="absolute right-0 top-full mt-2 w-56 rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] p-2 shadow-xl">
                <p className="px-3 py-1 text-[11px] uppercase tracking-wide text-[#A47864]">{me.role}{me.role === "seller" ? ` · ${me.sellerStatus}` : ""}</p>
                <Link onClick={() => setDrop(false)} href={dash} className="block rounded-lg px-3 py-2 text-sm font-medium text-[#2B211C] hover:bg-[#EFE6DA]">Dashboard</Link>
                {me.role === "seller" && <Link onClick={() => setDrop(false)} href="/dashboard/seller/listings" className="block rounded-lg px-3 py-2 text-sm font-medium text-[#2B211C] hover:bg-[#EFE6DA]">My Listings</Link>}
                <Link onClick={() => setDrop(false)} href={me.role === "seller" ? "/dashboard/seller/purchases" : "/dashboard/user/orders"} className="block rounded-lg px-3 py-2 text-sm font-medium text-[#2B211C] hover:bg-[#EFE6DA]">My Orders</Link>
                <Link onClick={() => setDrop(false)} href={`${dash}/profile`} className="block rounded-lg px-3 py-2 text-sm font-medium text-[#2B211C] hover:bg-[#EFE6DA]">Profile Settings</Link>
                <button onClick={logout} className="block w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-[#C0502A] hover:bg-[#EFE6DA]">Logout</button>
              </div>}
            </div>
          )}
          <button className="rounded-lg border border-[#DECBB4] bg-[#FFFBF4] px-3 py-2 text-[#2B211C] lg:hidden" onClick={() => setOpen(v => !v)} aria-label="Menu">☰</button>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-[#DECBB4] bg-[#FFFBF4]">
          <form onSubmit={submitSearch} className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3">
            <span className="text-[#A47864]"><SearchIcon /></span>
            <input autoFocus value={q} onChange={e => setQ(e.target.value)} placeholder="Search products — try “iPhone”, “desk”, “MacBook”…" className="w-full bg-transparent text-[15px] text-[#2B211C] outline-none placeholder:text-[#A47864]" />
            <button className={`${btn} shrink-0`}>Search</button>
            <button type="button" onClick={() => setSearchOpen(false)} className="shrink-0 rounded-lg px-2 py-2 text-sm font-medium text-[#A47864] hover:text-[#2B211C]" aria-label="Close search">✕</button>
          </form>
        </div>
      )}

      {open && <div className="border-t border-[#DECBB4] bg-[#FFFBF4] px-4 py-3 lg:hidden">
        <Link href="/" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 font-medium text-[#2B211C] hover:bg-[#EFE6DA]">Home</Link>
        <Link href="/shop" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 font-medium text-[#2B211C] hover:bg-[#EFE6DA]">Browse Listings</Link>
        <p className="px-3 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-wide text-[#A47864]">Categories</p>
        <Link href="/categories" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 font-medium text-[#C0502A] hover:bg-[#EFE6DA]">All Categories</Link>
        {cats.map((c: any) => <Link key={c._id} href={`/shop?category=${c._id}`} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-[#2B211C] hover:bg-[#EFE6DA]">{c.name} <span className="text-xs text-[#A47864]">({c.listingCount || 0})</span></Link>)}
        <Link href="/about" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 font-medium text-[#2B211C] hover:bg-[#EFE6DA]">About Us</Link>
        <Link href="/contact" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 font-medium text-[#2B211C] hover:bg-[#EFE6DA]">Contact</Link>
        {!signedIn && <div className="mt-2 flex gap-2"><Link href="/login" onClick={() => setOpen(false)} className="rounded-lg border border-[#DECBB4] px-4 py-2.5 text-sm font-semibold text-[#2B211C]">Login</Link><Link href="/register" onClick={() => setOpen(false)} className={btn}>Register</Link></div>}
        {signedIn && me && <div className="mt-2">
          <Link href={dash} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 font-medium text-[#2B211C] hover:bg-[#EFE6DA]">Dashboard ({me.role})</Link>
          <Link href="/dashboard/user/orders" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 font-medium text-[#2B211C] hover:bg-[#EFE6DA]">My Orders</Link>
          <button onClick={logout} className="block w-full rounded-lg px-3 py-2 text-left font-medium text-[#C0502A]">Logout</button>
        </div>}
      </div>}
    </header>
  );
}
