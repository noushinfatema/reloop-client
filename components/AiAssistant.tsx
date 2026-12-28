"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { api, fmtPrice } from "@/lib/api";
export default function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<{ role: string; text: string; listings?: any[] }[]>([{ role: "bot", text: "Hi! I'm the ReLoop Assistant. Tell me what you need — e.g. “used iPhone under 30000 in Dhaka”." }]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, open]);
  async function send(e: any) {
    e.preventDefault();
    const m = input.trim(); if (!m || busy) return;
    setInput(""); setMsgs(p => [...p, { role: "user", text: m }]); setBusy(true);
    try {
      const r = await api("/api/ai/chat", { method: "POST", body: JSON.stringify({ message: m }) });
      setMsgs(p => [...p, { role: "bot", text: r.reply, listings: r.listings }]);
    } catch (err: any) { setMsgs(p => [...p, { role: "bot", text: `Sorry — ${err.message}. You can also browse the shop and filter by price/category.` }]); }
    finally { setBusy(false); }
  }
  return (
    <div className="fixed bottom-5 right-5 z-[90]">
      {open && <div className="mb-3 flex h-[480px] w-[min(360px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] shadow-2xl">
        <div className="flex items-center justify-between bg-[#C0502A] px-4 py-3 text-white"><b>ReLoop Assistant</b><button onClick={() => setOpen(false)} aria-label="Close">✕</button></div>
        <div className="flex-1 space-y-3 overflow-y-auto p-3">
          {msgs.map((m, i) => <div key={i} className={m.role === "user" ? "ml-auto max-w-[85%] rounded-2xl bg-[#C0502A] px-3 py-2 text-sm text-white" : "mr-auto max-w-[90%] rounded-2xl bg-[#E9DFCE] px-3 py-2 text-sm text-[#2B211C]"}>
            <span className="whitespace-pre-line">{m.text}</span>
            {m.listings?.map((l: any) => <Link key={l._id} href={`/listings/${l._id}`} className="mt-2 flex items-center gap-2 rounded-xl bg-black/25 p-2 hover:bg-black/40">
              <img src={l.images?.[0] || ""} alt="" className="h-10 w-12 rounded object-cover" />
              <span className="min-w-0"><span className="block truncate text-xs font-semibold">{l.title}</span><span className="text-xs text-[#2B211C]/70">{fmtPrice(l.price)} · {l.condition} · {l.location}</span></span>
            </Link>)}
          </div>)}
          {busy && <div className="mr-auto rounded-2xl bg-[#E9DFCE] px-3 py-2 text-sm">Assistant is searching real listings… ⏳</div>}
          <div ref={endRef} />
        </div>
        <form onSubmit={send} className="flex gap-2 border-t border-[#DECBB4] p-3">
          <input value={input} onChange={e => setInput(e.target.value)} placeholder="I need a laptop under 50000…" className="w-full rounded-lg border border-[#DECBB4] bg-[#F3ECE4] px-3 py-2 text-sm outline-none" />
          <button disabled={busy} className="rounded-lg bg-[#C0502A] px-4 text-sm font-semibold text-white disabled:opacity-50">Send</button>
        </form>
      </div>}
      <button onClick={() => setOpen(v => !v)} className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#C0502A] text-2xl text-white shadow-xl hover:bg-[#9E3F1E]" aria-label="Open ReLoop Assistant">💬</button>
    </div>
  );
}
