import { NextResponse, type NextRequest } from "next/server";
import { profileCookie } from "@/lib/profile";

/** A first-time student goes through onboarding before the dashboard. This is not a login. */
export function proxy(request: NextRequest) {
  const [, lang, section] = request.nextUrl.pathname.split("/");
  if (section === "welcome" || request.cookies.has(profileCookie)) return;
  return NextResponse.redirect(new URL(`/${lang}/welcome`, request.url));
}

export const config = { matcher: ["/ar/:path*", "/en/:path*"] };
