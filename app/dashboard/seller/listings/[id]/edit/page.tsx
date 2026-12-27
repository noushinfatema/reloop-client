"use client";
import { use, useEffect, useState } from "react";
import ListingForm from "@/components/ListingForm";
import { api } from "@/lib/api";
import { PageTitle } from "@/components/dash";
import { Skeleton, Empty } from "@/lib/useMe";
export default function P({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [l, setL] = useState<any>(null);
  const [err, setErr] = useState("");
  useEffect(() => { api(`/api/listings/${id}`).then(d => setL(d.listing)).catch(e => setErr(e.message)); }, [id]);
  if (err) return <Empty title="Couldn't load listing" hint={err} />;
  if (!l) return <Skeleton className="h-80" />;
  return <><PageTitle title="Edit Listing" sub="Only your own listings can be edited." /><ListingForm id={id} initial={l} /></>;
}
