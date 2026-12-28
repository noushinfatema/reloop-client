import { toNextJsHandler } from "better-auth/next-js";
import { createAuth } from "@/lib/auth";

// Fresh Mongo connection per request (serverless-safe — see lib/auth.ts).
export async function GET(req: Request) {
  const { auth, close } = await createAuth();
  try { return await toNextJsHandler(auth).GET(req); } finally { await close(); }
}
export async function POST(req: Request) {
  const { auth, close } = await createAuth();
  try { return await toNextJsHandler(auth).POST(req); } finally { await close(); }
}
