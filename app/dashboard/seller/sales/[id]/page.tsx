"use client";
import { use } from "react";
import OrderDetail from "@/components/OrderDetail";
export default function P({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return <OrderDetail id={id} sellerView />;
}
