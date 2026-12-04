import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname !== "/hi" && !pathname.startsWith("/hi/")) {
    return NextResponse.next();
  }

  const rewrittenUrl = request.nextUrl.clone();
  const originalPath = pathname.replace(/^\/hi(?=\/|$)/, "");
  rewrittenUrl.pathname = originalPath || "/";

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-site-locale", "hi");

  return NextResponse.rewrite(rewrittenUrl, {
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: ["/hi", "/hi/:path*"],
};
