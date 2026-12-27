"use client";
import {OrdersTable,PageTitle} from "@/components/dash";
export default function P(){return <><PageTitle title="My Sales" sub="Paid orders you need to ship."/><OrdersTable as="seller" base="/dashboard/seller/sales"/></>}
