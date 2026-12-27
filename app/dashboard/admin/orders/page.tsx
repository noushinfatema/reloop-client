"use client";
import {OrdersTable,PageTitle} from "@/components/dash";
export default function P(){return <><PageTitle title="Manage Orders" sub="All platform orders. Open an order to refund/cancel where eligible."/><OrdersTable as="admin" base="/dashboard/admin/orders"/></>}
