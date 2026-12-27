"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { inputCls, btn, btnGhost } from "@/lib/useMe";
import { toast } from "@/components/Toast";

export default function ListingForm({ initial, id }: { initial?: any; id?: string }) {
  const router = useRouter();
  const [cats, setCats] = useState<any[]>([]);
  const [f, setF] = useState({ title: "", description: "", categoryId: "", condition: "used", price: "", location: "", images: "" });
  const [busy, setBusy] = useState(false);
  useEffect(() => { api("/api/categories").then(setCats).catch(() => {}); }, []);
  const [seededFor, setSeededFor] = useState<string | null>(null);
  if (initial && seededFor !== String(initial._id)) {
    setSeededFor(String(initial._id));
    setF({ title: initial.title, description: initial.description, categoryId: String(initial.categoryId), condition: initial.condition, price: String(initial.price), location: initial.location || "", images: (initial.images || []).join("\n") });
  }
  async function submit(e: any) {
    e.preventDefault();
    const errs: string[] = [];
    if (!f.title.trim()) errs.push("Title required");
    if (!(Number(f.price) > 0)) errs.push("Valid price required");
    if (!f.categoryId) errs.push("Category required");
    if (errs.length) return toast(errs.join(", "), false);
    setBusy(true);
    const body = { title: f.title, description: f.description, categoryId: f.categoryId, condition: f.condition, price: Number(f.price), location: f.location, images: f.images.split("\n").map((s: string) => s.trim()).filter(Boolean) };
    try {
      if (id) { await api(`/api/listings/${id}`, { method: "PATCH", body: JSON.stringify(body) }); toast("Listing updated"); router.push("/dashboard/seller/listings"); }
      else { await api("/api/listings", { method: "POST", body: JSON.stringify(body) }); toast("Listing submitted — pending admin approval"); router.push("/dashboard/seller/listings"); }
    } catch (err: any) { toast(err.message, false); } finally { setBusy(false); }
  }
  return (
    <form onSubmit={submit} className="max-w-2xl space-y-3 rounded-2xl border border-[#0c5546] bg-[#04382E] p-5">
      <input className={inputCls} placeholder="Title *" value={f.title} onChange={e => setF({ ...f, title: e.target.value })} required />
      <textarea className={inputCls} rows={4} placeholder="Description *" value={f.description} onChange={e => setF({ ...f, description: e.target.value })} required />
      <div className="grid gap-3 sm:grid-cols-2">
        <select className={inputCls} value={f.categoryId} onChange={e => setF({ ...f, categoryId: e.target.value })} required>
          <option value="">Category *</option>{cats.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
        <select className={inputCls} value={f.condition} onChange={e => setF({ ...f, condition: e.target.value })}>
          {["new", "like-new", "used", "refurbished"].map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <input className={inputCls} type="number" min="1" step="any" placeholder="Price (৳) *" value={f.price} onChange={e => setF({ ...f, price: e.target.value })} required />
        <input className={inputCls} placeholder="Location (e.g. Dhaka)" value={f.location} onChange={e => setF({ ...f, location: e.target.value })} />
      </div>
      <textarea className={inputCls} rows={3} placeholder={"Image URLs — one per line"} value={f.images} onChange={e => setF({ ...f, images: e.target.value })} />
      <p className="text-xs text-[#F9EFDB]/55">{id ? "Editing an approved listing sends it back to pending for review." : "New listings start as pending and go public only after admin approval."}</p>
      <div className="flex gap-2"><button disabled={busy} className={btn}>{busy ? "Saving…" : id ? "Save Changes" : "Submit for Approval"}</button>
        <button type="button" className={btnGhost} onClick={() => router.push("/dashboard/seller/listings")}>Cancel</button></div>
    </form>
  );
}
