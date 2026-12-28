"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { PageTitle } from "@/components/dash";
import { Skeleton, Empty, inputCls, btn, btnGhost } from "@/lib/useMe";
import { toast } from "@/components/Toast";
import ImageUpload from "@/components/ImageUpload";

export default function AdminCategories() {
  const [rows, setRows] = useState<any[] | null>(null);
  const [err, setErr] = useState("");
  const [f, setF] = useState({ name: "", description: "", image: "" });
  const [editId, setEditId] = useState<string | null>(null);
  const load = () => api("/api/categories?admin=1").then(setRows).catch(e => setErr(e.message));
  useEffect(() => { load(); }, []);
  async function save(e: any) {
    e.preventDefault();
    try {
      if (editId) await api(`/api/categories/${editId}`, { method: "PATCH", body: JSON.stringify(f) });
      else await api("/api/categories", { method: "POST", body: JSON.stringify(f) });
      toast("Category saved"); setF({ name: "", description: "", image: "" }); setEditId(null); load();
    } catch (err: any) { toast(err.message, false); }
  }
  async function del(id: string) {
    if (!window.confirm("Delete this category? Categories in use by listings cannot be deleted.")) return;
    try { await api(`/api/categories/${id}`, { method: "DELETE" }); toast("Deleted"); load(); } catch (e: any) { toast(e.message, false); }
  }
  async function toggle(c: any) {
    try { await api(`/api/categories/${c._id}`, { method: "PATCH", body: JSON.stringify({ isActive: !c.isActive }) }); load(); } catch (e: any) { toast(e.message, false); }
  }
  return <div>
    <PageTitle title="Manage Categories" sub="Full CRUD. Categories with listings are protected from deletion." />
    {err && <Empty title="Couldn't load categories" hint={err} />}
    <form onSubmit={save} className="mb-5 grid gap-2 rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] p-4 sm:grid-cols-3">
      <input className={inputCls} placeholder="Name *" required value={f.name} onChange={e => setF({ ...f, name: e.target.value })} />
      <input className={inputCls} placeholder="Description" value={f.description} onChange={e => setF({ ...f, description: e.target.value })} />
      <ImageUpload value={f.image} onChange={url => setF(prev => ({ ...prev, image: url }))} label="Upload category image" />
      <div className="flex gap-2"><button className={btn}>{editId ? "Save" : "Add Category"}</button>{editId && <button type="button" className={btnGhost} onClick={() => { setEditId(null); setF({ name: "", description: "", image: "" }); }}>Cancel</button>}</div>
    </form>
    {!rows && !err && <Skeleton className="h-40" />}
    <div className="space-y-2">{rows?.map(c => (
      <div key={c._id} className="flex flex-wrap items-center gap-3 rounded-xl border border-[#DECBB4] bg-[#FFFBF4] p-3 text-sm">
        <b>{c.name}</b><span className="text-[#2B211C]/60">{c.description}</span><span className="text-xs">{c.listingCount || 0} listings · {c.isActive === false ? "inactive" : "active"}</span>
        <span className="ml-auto flex gap-2">
          <button className={btnGhost} onClick={() => { setEditId(c._id); setF({ name: c.name, description: c.description || "", image: c.image || "" }); }}>Edit</button>
          <button className={btnGhost} onClick={() => toggle(c)}>{c.isActive === false ? "Activate" : "Deactivate"}</button>
          <button className="rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white" onClick={() => del(c._id)}>Delete</button>
        </span>
      </div>))}
      {rows?.length === 0 && <Empty title="No categories" hint="Add your first category above." />}</div>
  </div>;
}
