"use client";
import { useState } from "react";
import { inputCls, btn } from "@/lib/useMe";
import { toast } from "@/components/Toast";
export default function ContactPage() {
  const [f, setF] = useState({ name: "", email: "", message: "" });
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="text-4xl font-bold">Contact Us</h1>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div className="space-y-4 text-[#F9EFDB]/80">
          <p>Questions about an order, a listing, or becoming a seller? Reach us:</p>
          <p>📧 support@reloop.example</p><p>📞 +880 1XXX-XXXXXX (Sat–Thu, 9am–6pm)</p><p>📍 Dhaka, Bangladesh</p>
          <div className="rounded-2xl border border-[#0c5546] bg-[#04382E] p-5"><h3 className="font-semibold">Quick answers</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm"><li>Payments are verified automatically after Stripe checkout — check My Orders.</li><li>Sellers need admin approval before listing.</li><li>Use the ReLoop Assistant (bottom-right) for shopping help.</li></ul></div>
        </div>
        <form className="space-y-3 rounded-2xl border border-[#0c5546] bg-[#04382E] p-5" onSubmit={e => { e.preventDefault(); if (!f.name || !f.email.includes("@") || f.message.length < 5) return toast("Please complete the form correctly", false); toast("Message sent — we'll reply soon!"); setF({ name: "", email: "", message: "" }); }}>
          <input className={inputCls} placeholder="Your name" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} required />
          <input className={inputCls} placeholder="Email" type="email" value={f.email} onChange={e => setF({ ...f, email: e.target.value })} required />
          <textarea className={inputCls} rows={5} placeholder="How can we help?" value={f.message} onChange={e => setF({ ...f, message: e.target.value })} required />
          <button className={btn}>Send Message</button>
        </form>
      </div>
    </div>
  );
}
