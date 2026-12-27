"use client";
import Link from "next/link";
import { useState } from "react";
import Logo from "./Logo";
import { toast } from "./Toast";
export default function Footer() {
  const [email, setEmail] = useState("");
  return (
    <footer className="mt-16 border-t border-[#0c5546] bg-[#011f1a] text-[#F9EFDB]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-4">
        <div><Logo /><p className="mt-3 max-w-xs text-sm text-[#F9EFDB]/65">Reuse. Resell. Repeat. ReLoop is the community marketplace for pre-loved goods — verified sellers, moderated listings and secure Stripe payments.</p>
          <div className="mt-4 flex gap-2">
            {[["Facebook", "f"], ["Instagram", "◎"], ["YouTube", "▶"], ["LinkedIn", "in"]].map(([n, s]) => <a key={n} href="#" aria-label={n} className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F9EFDB]/25 text-sm hover:bg-[#C12589]">{s}</a>)}
            <a href="#" aria-label="X" className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F9EFDB]/25 font-bold hover:bg-[#C12589]">𝕏</a>
          </div></div>
        <div><h4 className="font-semibold">Quick Links</h4><ul className="mt-3 space-y-2 text-sm text-[#F9EFDB]/70">
          <li><Link href="/shop" className="hover:text-white">Browse Listings</Link></li>
          <li><Link href="/categories" className="hover:text-white">Categories</Link></li>
          <li><Link href="/become-seller" className="hover:text-white">Become a Seller</Link></li>
          <li><Link href="/register" className="hover:text-white">Create Account</Link></li></ul></div>
        <div><h4 className="font-semibold">Company</h4><ul className="mt-3 space-y-2 text-sm text-[#F9EFDB]/70">
          <li><Link href="/about" className="hover:text-white">About Us</Link></li>
          <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          <li><Link href="/about" className="hover:text-white">Terms &amp; Privacy</Link></li>
          <li>support@reloop.example · Dhaka, Bangladesh</li></ul></div>
        <div><h4 className="font-semibold">Newsletter</h4><p className="mt-3 text-sm text-[#F9EFDB]/65">Fresh drops and price falls, weekly.</p>
          <form className="mt-3 flex" onSubmit={e => { e.preventDefault(); if (email.includes("@")) { toast("Subscribed — welcome to the loop!"); setEmail(""); } else toast("Enter a valid email", false); }}>
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com" className="w-full rounded-l-lg border border-[#0c5546] bg-[#04382E] px-3 py-2 text-sm outline-none" />
            <button className="rounded-r-lg bg-[#C12589] px-4 text-sm font-semibold text-white hover:bg-[#a61e72]">Join</button>
          </form></div>
      </div>
      <div className="border-t border-[#0c5546] py-4 text-center text-xs text-[#F9EFDB]/50">© {new Date().getFullYear()} ReLoop — Reuse. Resell. Repeat. All rights reserved.</div>
    </footer>
  );
}
