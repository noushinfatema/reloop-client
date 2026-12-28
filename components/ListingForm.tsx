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
  const [uploading, setUploading] = useState(false);
  const imageUrls = f.images.split("\n").map((s: string) => s.trim()).filter(Boolean);
  async function onFiles(e: any) {
    const files: FileList | null = e.target.files;
    if (!files?.length) return;
    setUploading(true);
    const uploaded: string[] = [];
    for (const file of Array.from(files)) {
      try {
        const fd = new FormData();
        fd.set("file", file);
        const res = await fetch("/api/upload", { method: "POST", body: fd, credentials: "include" });
        const j = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(j.message || "Upload failed");
        uploaded.push(j.url);
      } catch (err: any) { toast(err.message, false); }
    }
    if (uploaded.length) {
      setF(prev => ({ ...prev, images: [...prev.images.split("\n").map(s => s.trim()).filter(Boolean), ...uploaded].join("\n") }));
      toast(`Uploaded ${uploaded.length} image(s) via ImgBB`);
    }
    e.target.value = "";
    setUploading(false);
  }
  function removeImage(url: string) {
    setF(prev => ({ ...prev, images: prev.images.split("\n").map(s => s.trim()).filter(s => s && s !== url).join("\n") }));
  }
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
    <form onSubmit={submit} className="max-w-2xl space-y-3 rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] p-5">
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
      <div>
        <label className="text-sm font-semibold">Product Images</label>
        <label className="mt-2 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#DECBB4] bg-[#F3ECE4] px-4 py-6 text-center transition hover:border-[#C0502A] hover:bg-[#EFE6DA]">
          <span className="text-2xl">📸</span>
          <span className="mt-1 text-sm font-semibold text-[#C0502A]">{uploading ? "Uploading to ImgBB…" : "Click to upload images"}</span>
          <span className="text-xs text-[#2B211C]/55">PNG/JPG up to 32MB — hosted via ImgBB, or paste URLs below</span>
          <input type="file" accept="image/*" multiple className="hidden" onChange={onFiles} disabled={uploading} />
        </label>
        {imageUrls.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {imageUrls.map((u, i) => (
              <span key={i} className="group relative">
                <img src={u} alt="" className="h-20 w-24 rounded-lg border border-[#DECBB4] object-cover" />
                <button type="button" onClick={() => removeImage(u)} aria-label="Remove image" className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#C0502A] text-[11px] font-bold text-white shadow">✕</button>
              </span>
            ))}
          </div>
        )}
        <textarea className={`${inputCls} mt-3`} rows={2} placeholder={"Image URLs — one per line (uploads above fill this automatically)"} value={f.images} onChange={e => setF({ ...f, images: e.target.value })} />
      </div>
      <p className="text-xs text-[#2B211C]/55">{id ? "Editing an approved listing sends it back to pending for review." : "New listings start as pending and go public only after admin approval."}</p>
      <div className="flex gap-2"><button disabled={busy} className={btn}>{busy ? "Saving…" : id ? "Save Changes" : "Submit for Approval"}</button>
        <button type="button" className={btnGhost} onClick={() => router.push("/dashboard/seller/listings")}>Cancel</button></div>
    </form>
  );
}
