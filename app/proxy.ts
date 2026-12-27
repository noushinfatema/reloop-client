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
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Allow authenticated users to continue
  return NextResponse.next();
}

export const config = {
  matcher: ["/protected", "/protected/:path*"], //here will be the name of the route you want to protect
};
