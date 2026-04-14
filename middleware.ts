// Middleware configuration for authentication
import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "./src/lib/auth";

export function middleware(request: NextRequest) {
  // Check if the route requires authentication
  if (request.nextUrl.pathname.startsWith("/admin")) {
    const token = request.headers.get("authorization")?.replace("Bearer ", "");

    if (!token) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
