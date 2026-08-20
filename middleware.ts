import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;

  // Protect admin UI and API routes
  if (pathname.startsWith("/admin") || pathname.startsWith("/api/admin")) {
    const isAdmin = req.cookies.get("is_admin")?.value === "1";
    if (isAdmin) return NextResponse.next();

    // For API requests, return 401 JSON
    if (pathname.startsWith("/api/admin")) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    // Redirect UI requests to /admin login with next param
    const url = req.nextUrl.clone();
    url.pathname = "/admin";
    url.search = `next=${encodeURIComponent(pathname + search)}`;
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
