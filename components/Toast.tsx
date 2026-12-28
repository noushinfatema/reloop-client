"use client";
import { useEffect, useState } from "react";
export function toast(message: string, ok = true) {
  window.dispatchEvent(new CustomEvent("reloop-toast", { detail: { message, ok, id: Date.now() + Math.random() } }));
}
export default function Toaster() {
  const [items, setItems] = useState<any[]>([]);
  useEffect(() => {
    const h = (e: any) => {
      const t = e.detail;
      setItems(p => [...p.slice(-3), t]);
      setTimeout(() => setItems(p => p.filter(x => x.id !== t.id)), 4000);
    };
    window.addEventListener("reloop-toast", h);
    return () => window.removeEventListener("reloop-toast", h);
  }, []);
  return (
    <div className="fixed right-4 top-20 z-[100] flex flex-col gap-2">
      {items.map(t => (
        <div key={t.id} className={`rounded-xl px-4 py-3 text-sm shadow-lg ${t.ok ? "bg-[#C0502A] text-white" : "bg-red-600 text-white"}`}>{t.message}</div>
      ))}
    </div>
  );
}
