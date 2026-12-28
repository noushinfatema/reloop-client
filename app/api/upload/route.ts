import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

// Server-side ImgBB upload. IMGBB_API_KEY is read ONLY here (no NEXT_PUBLIC_
// prefix), so the key never reaches the browser bundle.
export async function POST(req: Request) {
  // Auth is optional here: logged-in sellers upload listing photos, while
  // brand-new users upload a profile photo during registration (pre-login).
  // Type/size validation below still applies to every upload.
  await auth.api.getSession({ headers: await headers() }).catch(() => null);

  const key = process.env.IMGBB_API_KEY;
  if (!key) return NextResponse.json({ success: false, message: "Image upload is not configured (IMGBB_API_KEY missing on server)" }, { status: 503 });

  let file: File | null = null;
  try {
    const fd = await req.formData();
    file = fd.get("file") as File | null;
  } catch {
    return NextResponse.json({ success: false, message: "Expected multipart form data with a file" }, { status: 400 });
  }
  if (!file || file.size === 0) return NextResponse.json({ success: false, message: "No image file received" }, { status: 400 });
  if (!file.type.startsWith("image/")) return NextResponse.json({ success: false, message: "Only image files are allowed" }, { status: 400 });
  if (file.size > 32 * 1024 * 1024) return NextResponse.json({ success: false, message: "Image is too large (max 32MB)" }, { status: 400 });

  try {
    const buf = Buffer.from(await file.arrayBuffer());
    const body = new FormData();
    body.set("image", buf.toString("base64"));
    body.set("name", `reloop-${Date.now()}`);
    const res = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, { method: "POST", body });
    const j: any = await res.json().catch(() => ({}));
    const url = j?.data?.url;
    if (!res.ok || !url) return NextResponse.json({ success: false, message: j?.error?.message || "ImgBB upload failed" }, { status: 502 });
    return NextResponse.json({ success: true, url, displayUrl: j.data.display_url || url });
  } catch (e: any) {
    return NextResponse.json({ success: false, message: `Upload failed: ${e.message}` }, { status: 502 });
  }
}
