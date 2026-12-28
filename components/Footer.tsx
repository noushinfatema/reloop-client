"use client";
import Link from "next/link";
import { useState } from "react";
import Logo from "./Logo";
import { toast } from "./Toast";
export default function Footer() {
  const [email, setEmail] = useState("");
  return (
    <footer className="mt-16 bg-[#2B211C] text-[#F3ECE4]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-4">
        <div><Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#F3ECE4]/65">Reuse. Resell. Repeat. ReLoop is the community marketplace for pre-loved goods — verified sellers, moderated listings and secure Stripe payments.</p>
          <div className="mt-5 flex gap-2">
            {[["Facebook", "f"], ["Instagram", "◎"], ["YouTube", "▶"], ["LinkedIn", "in"]].map(([n, s]) => <a key={n} href="#" aria-label={n} className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F3ECE4]/25 text-sm transition hover:border-[#C0502A] hover:bg-[#C0502A]">{s}</a>)}
            <a href="#" aria-label="X" className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F3ECE4]/25 font-bold transition hover:border-[#C0502A] hover:bg-[#C0502A]">𝕏</a>
          </div></div>
        <div><h4 className="font-display text-lg font-semibold">Quick Links</h4><ul className="mt-3 space-y-2 text-sm text-[#F3ECE4]/70">
          <li><Link href="/shop" className="hover:text-white">Browse Listings</Link></li>
          <li><Link href="/categories" className="hover:text-white">Categories</Link></li>
          <li><Link href="/become-seller" className="hover:text-white">Become a Seller</Link></li>
          <li><Link href="/register" className="hover:text-white">Create Account</Link></li></ul></div>
        <div><h4 className="font-display text-lg font-semibold">Company</h4><ul className="mt-3 space-y-2 text-sm text-[#F3ECE4]/70">
          <li><Link href="/about" className="hover:text-white">About Us</Link></li>
          <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          <li><Link href="/about" className="hover:text-white">Terms &amp; Privacy</Link></li>
          <li>support@reloop.example · Dhaka, Bangladesh</li></ul></div>
        <div><h4 className="font-display text-lg font-semibold">Newsletter</h4><p className="mt-3 text-sm text-[#F3ECE4]/65">Fresh drops and price falls, weekly.</p>
          <form className="mt-3 flex overflow-hidden rounded-xl border border-[#F3ECE4]/20 bg-white/5 focus-within:border-[#C0502A]" onSubmit={e => { e.preventDefault(); if (email.includes("@")) { toast("Subscribed — welcome to the loop!"); setEmail(""); } else toast("Enter a valid email", false); }}>
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com" className="w-full bg-transparent px-3 py-2.5 text-sm text-[#F3ECE4] outline-none placeholder:text-[#F3ECE4]/40" />
            <button className="shrink-0 bg-[#C0502A] px-4 text-sm font-semibold text-white transition hover:bg-[#9E3F1E]">Join</button>
          </form></div>
      </div>
      <div className="border-t border-[#F3ECE4]/10 py-4 text-center text-xs text-[#F3ECE4]/45">© {new Date().getFullYear()} ReLoop — Reuse. Resell. Repeat. All rights reserved.</div>
    </footer>
  );
}
