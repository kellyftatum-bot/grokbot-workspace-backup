import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { canonicalRedirect } from "./lib/canonical";

export function middleware(request: NextRequest) {
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host") || "";
  const proto = request.headers.get("x-forwarded-proto") || request.nextUrl.protocol;
  const destination = canonicalRedirect({
    host,
    proto,
    pathname: request.nextUrl.pathname,
    search: request.nextUrl.search,
  });
  if (!destination) return NextResponse.next();
  return NextResponse.redirect(destination, 301);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};
