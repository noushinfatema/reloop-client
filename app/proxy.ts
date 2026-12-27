import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export async function proxy(request : NextRequest) { // tells typescript that request object has the type of nextrequest
  // Get the current user session
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  // Check if the user is authenticated
  if (!session?.user) {
    const url = new URL("/login", request.url);
    url.searchParams.set("next", request.nextUrl.pathname + request.nextUrl.search);
    return NextResponse.redirect(url);
  }

  // Allow authenticated users to continue
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
