import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { createAuth } from "@/lib/auth";

export async function proxy(request: NextRequest) {
  const { auth, close } = await createAuth();
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user) {
      const url = new URL("/login", request.url);
      url.searchParams.set("next", request.nextUrl.pathname + request.nextUrl.search);
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  } finally {
    await close();
  }
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
