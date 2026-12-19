import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_COOKIE_NAME, verifyAdminSessionToken } from "@/lib/adminSession";

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const session = await verifyAdminSessionToken(req.cookies.get(ADMIN_COOKIE_NAME)?.value);

  // Public auth endpoints
  if (pathname === "/api/admin/login" || pathname === "/api/admin/logout") {
    const res = NextResponse.next();
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
    return res;
  }

  // Login page: redirect already-signed-in users straight to /admin
  if (pathname === "/admin/login") {
    if (session) {
      return NextResponse.redirect(new URL("/admin", req.url));
    }
    const res = NextResponse.next();
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
    return res;
  }

  // Everything else under /admin and /api/admin requires a valid session
  if (!session) {
    if (pathname.startsWith("/api/admin")) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in to the clinic dashboard." },
        { status: 401, headers: { "X-Robots-Tag": "noindex, nofollow" } },
      );
    }
    const loginUrl = new URL("/admin/login", req.url);
    if (pathname !== "/admin") loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  const res = NextResponse.next();
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
