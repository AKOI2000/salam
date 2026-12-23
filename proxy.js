import { NextResponse } from "next/server";
import { verifySessionToken } from "@/lib/session";

export async function proxy(request) {
  const token = request.cookies.get("admin_session")?.value;
  const session = token ? await verifySessionToken(token) : null;

  if (!session) {
    if (request.nextUrl.pathname.startsWith("/api/")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/api/analytics",
    "/api/cloudinary-signature",
    "/api/dashboardChart",
  ],
};
