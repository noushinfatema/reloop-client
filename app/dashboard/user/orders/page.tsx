"use client";
import {OrdersTable,PageTitle} from "@/components/dash";
export default function P(){return <><PageTitle title="My Orders" sub="Track, retry payment, confirm delivery and review."/><OrdersTable as="buyer" base="/dashboard/user/orders"/></>}
