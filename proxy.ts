import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// The old site used capitalised URLs (/About, /Plans). Redirect rules in
// next.config match case-insensitively, which would loop on /about, so
// handle these with an exact, case-sensitive check here.
const legacy: Record<string, string> = {
  "/About": "/about",
  "/Plans": "/plans",
};

export function proxy(request: NextRequest) {
  const to = legacy[request.nextUrl.pathname];
  if (to) return NextResponse.redirect(new URL(to, request.url), 308);
  return NextResponse.next();
}

export const config = {
  matcher: ["/About", "/Plans"],
};
