import { NextResponse } from "next/server";
import { COOKIE, token } from "@/lib/auth";

// Locks the pages AND the photo, video and music files.
export async function proxy(request) {
  if (request.cookies.get(COOKIE)?.value === (await token())) return NextResponse.next();
  const { pathname } = request.nextUrl;
  if (pathname === "/") return NextResponse.redirect(new URL("/unlock", request.url));
  return new NextResponse("Locked", { status: 401 });
}

export const config = {
  matcher: ["/", "/photos/:path*", "/video/:path*", "/music/:path*"],
};
