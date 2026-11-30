import { NextRequest, NextResponse } from "next/server";

/**
 * Resolve /hi/<existing-route> through the existing English route tree.
 * The browser URL stays localized; server components remain shared.
 * /hi itself has a dedicated translated homepage.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/hi" || pathname === "/hi/") {
    return NextResponse.next();
  }

  if (!pathname.startsWith("/hi/")) {
    return NextResponse.next();
  }

  const internalPath = pathname.replace(/^\/hi(?=\/)/, "") || "/";
  const url = request.nextUrl.clone();
  url.pathname = internalPath;

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-bv-locale", "hi");

  return NextResponse.rewrite(url, {
    request: { headers: requestHeaders },
  });
}

export const config = {
  matcher: ["/hi/:path*"],
};
