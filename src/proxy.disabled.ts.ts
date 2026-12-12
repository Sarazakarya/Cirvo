import { NextResponse, type NextRequest } from "next/server";
import { ENV } from "@/config/env";

const guestPages = [
  "/sign-in",
  "/sign-up",
  "/forgot-password",
  "/reset-password",
  "/verify-otp",
];

const publicPages = ["/"];

export function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname;

  const isDevelopment = process.env.NODE_ENV === "development";

  const hasToken =
    Boolean(req.cookies.get(ENV.ACCESS_TOKEN_KEY)?.value) || isDevelopment;

  const isGuestPage = guestPages.some(
    (page) => path === page || path.startsWith(`${page}/`),
  );

  const isPublicPage = publicPages.includes(path);

  // Authenticated users cannot access guest pages
  if (hasToken && isGuestPage) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  // Guests cannot access protected pages
  if (!hasToken && !isPublicPage && !isGuestPage) {
    return NextResponse.redirect(new URL("/sign-in", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
