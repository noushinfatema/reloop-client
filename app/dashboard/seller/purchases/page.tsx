"use client";
import {OrdersTable,PageTitle} from "@/components/dash";
export default function P(){return <><PageTitle title="My Purchases" sub="Items you bought as a seller-buyer."/><OrdersTable as="buyer" base="/dashboard/user/orders"/></>}
