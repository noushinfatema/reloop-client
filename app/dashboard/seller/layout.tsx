"use client";
import DashboardShell from "@/components/DashboardShell";
export default function L({children}:{children:React.ReactNode}){return <DashboardShell role="seller" sellerGate>{children}</DashboardShell>}
