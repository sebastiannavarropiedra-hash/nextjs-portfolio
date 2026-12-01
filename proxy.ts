import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL =
  process.env.BACKEND_URL || "https://backendportfolio-8r5l.onrender.com";

export async function proxy(request: NextRequest) {
  const cookie = request.headers.get("cookie");

  const response = await fetch(`${BACKEND_URL}/api/auth/session`, {
    method: "GET",
    headers: cookie ? { cookie } : {},
    cache: "no-store",
  });

  const isAuthenticated = response.ok;
  const isLoginPage = request.nextUrl.pathname === "/login";

  if (isLoginPage && isAuthenticated) {
    return NextResponse.redirect(new URL("/Projects", request.url));
  }

  if (!isLoginPage && !isAuthenticated) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/login", "/Projects/:path*"],
};
