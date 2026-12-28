"use client";
import { useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";
import { api } from "@/lib/api";

export type Me = {
  _id: string; name: string; email: string; image?: string; profileImage?: string;
  role: "user" | "seller" | "admin"; sellerStatus?: string; phone?: string; address?: string;
  businessName?: string; businessDescription?: string; nidOrDocument?: string; isBanned?: boolean; wishlist?: string[]; cart?: string[];
};

export function useMe() {
  const { data: session, isPending } = useSession();
  const [me, setMe] = useState<Me | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const reload = () => {
    if (isPending) return;
    if (!session?.user) { setMe(null); setLoading(false); return; }
    api<Me>("/api/users/me")
      .then(u => { setMe(u); setError(""); })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  };
  useEffect(reload, [!!session?.user, isPending]); // eslint-disable-line
  return { me, sessionUser: session?.user || null, loading: isPending || loading, error, reload, signedIn: !!session?.user };
}
export const btn = "inline-flex items-center justify-center gap-2 rounded-lg bg-[#C0502A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#9E3F1E] disabled:opacity-50 disabled:cursor-not-allowed";
export const btnGhost = "inline-flex items-center justify-center gap-2 rounded-lg border border-[#2B211C]/30 px-4 py-2.5 text-sm font-semibold text-[#2B211C] transition hover:bg-[#EFE6DA] disabled:opacity-50";
export const inputCls = "w-full rounded-lg border border-[#DECBB4] bg-[#FFFBF4] px-3 py-2.5 text-sm text-[#2B211C] placeholder:text-[#2B211C]/40 outline-none focus:border-[#C0502A]";
export const cardCls = "rounded-2xl border border-[#DECBB4] bg-[#FFFBF4] p-5 shadow-sm";
export const Skeleton = ({ className = "h-40" }: { className?: string }) => <div className={`animate-pulse rounded-2xl bg-[#E9DFCE] ${className}`} />;
export function Empty({ title, hint, action }: any) {
  return <div className="rounded-2xl border border-dashed border-[#2B211C]/25 p-10 text-center">
    <p className="text-lg font-semibold text-[#2B211C]">{title}</p>
    {hint && <p className="mt-1 text-sm text-[#2B211C]/60">{hint}</p>}
    {action && <div className="mt-4">{action}</div>}
  </div>;
}
