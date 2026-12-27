"use client";
import { useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";
import { api } from "@/lib/api";

export type Me = {
  _id: string; name: string; email: string; image?: string; profileImage?: string;
  role: "user" | "seller" | "admin"; sellerStatus?: string; phone?: string; address?: string;
  businessName?: string; businessDescription?: string; nidOrDocument?: string; isBanned?: boolean; wishlist?: string[];
};

export function useMe() {
  const { data: session, isPending } = useSession();
  const [me, setMe] = useState<Me | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const reload = () => {
    if (isPending) return;
    if (!session?.user) { setMe(null); setLoading(false); return; }
    setLoading(true);
    api<Me>("/api/users/me")
      .then(u => { setMe(u); setError(""); })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  };
  useEffect(reload, [!!session?.user, isPending]); // eslint-disable-line
  return { me, sessionUser: session?.user || null, loading: isPending || loading, error, reload, signedIn: !!session?.user };
}
export const btn = "inline-flex items-center justify-center gap-2 rounded-lg bg-[#C12589] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#a61e72] disabled:opacity-50 disabled:cursor-not-allowed";
export const btnGhost = "inline-flex items-center justify-center gap-2 rounded-lg border border-[#F9EFDB]/30 px-4 py-2.5 text-sm font-semibold text-[#F9EFDB] transition hover:bg-white/10 disabled:opacity-50";
export const inputCls = "w-full rounded-lg border border-[#0c5546] bg-[#04382E] px-3 py-2.5 text-sm text-[#F9EFDB] placeholder:text-[#F9EFDB]/40 outline-none focus:border-[#C12589]";
export const cardCls = "rounded-2xl border border-[#0c5546] bg-[#04382E] p-5 shadow-sm";
export const Skeleton = ({ className = "h-40" }: { className?: string }) => <div className={`animate-pulse rounded-2xl bg-white/10 ${className}`} />;
export function Empty({ title, hint, action }: any) {
  return <div className="rounded-2xl border border-dashed border-[#F9EFDB]/25 p-10 text-center">
    <p className="text-lg font-semibold text-[#F9EFDB]">{title}</p>
    {hint && <p className="mt-1 text-sm text-[#F9EFDB]/60">{hint}</p>}
    {action && <div className="mt-4">{action}</div>}
  </div>;
}
