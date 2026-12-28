"use client";
import { useRef, useState } from "react";
import { toast } from "./Toast";

/**
 * Single-image ImgBB upload box (used for profile photos and category images).
 * Uploads go through the server route /api/upload so IMGBB_API_KEY stays
 * server-side only. Calls onChange(hostedUrl) on success.
 */
export default function ImageUpload({ value, onChange, label = "Upload image" }: { value: string; onChange: (url: string) => void; label?: string }) {
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function onFile(e: any) {
    const file: File | undefined = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy(true);
    try {
      const fd = new FormData();
      fd.set("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd, credentials: "include" });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.message || "Upload failed");
      onChange(j.url);
      toast("Image uploaded ✓");
    } catch (err: any) {
      toast(err.message, false);
    } finally {
      setBusy(false);
    }
  }

  if (value) {
    return (
      <div className="flex items-center gap-3 rounded-xl border border-[#DECBB4] bg-[#F3ECE4] p-2.5">
        <img src={value} alt="Uploaded" className="h-14 w-16 rounded-lg border border-[#DECBB4] object-cover" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-medium text-[#2B211C]/70">{value}</p>
          <div className="mt-1 flex gap-2">
            <button type="button" onClick={() => inputRef.current?.click()} className="rounded-lg border border-[#DECBB4] bg-[#FFFBF4] px-3 py-1.5 text-xs font-semibold text-[#2B211C] hover:border-[#C0502A] hover:text-[#C0502A]">Change</button>
            <button type="button" onClick={() => onChange("")} className="rounded-lg px-3 py-1.5 text-xs font-semibold text-[#C0502A] hover:bg-[#EFE6DA]">Remove</button>
          </div>
        </div>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={onFile} />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => inputRef.current?.click()}
      disabled={busy}
      className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#DECBB4] bg-[#F3ECE4] px-4 py-5 text-center transition hover:border-[#C0502A] hover:bg-[#EFE6DA] disabled:opacity-60"
    >
      <span className="text-2xl">{busy ? "⏳" : "📸"}</span>
      <span className="mt-1 text-sm font-semibold text-[#C0502A]">{busy ? "Uploading to ImgBB…" : label}</span>
      <span className="text-xs text-[#2B211C]/55">PNG/JPG up to 32MB</span>
      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={onFile} />
    </button>
  );
}
