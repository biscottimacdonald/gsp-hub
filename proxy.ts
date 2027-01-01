import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { MERCH_ENABLED } from "@/lib/merch";

export function proxy(request: NextRequest) {
  if (MERCH_ENABLED) {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;
  if (pathname === "/merch" || pathname.startsWith("/merch/")) {
    return NextResponse.redirect(new URL("/", request.url), 307);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/merch", "/merch/:path*"],
};
