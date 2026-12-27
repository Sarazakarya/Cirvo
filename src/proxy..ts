import { NextResponse, type NextRequest } from "next/server";

const guestPages = [
  "/sign-in",
  "/sign-up",
  "/forgot-password",
  "/reset-password",
  "/verify-code",
  "/verify-otp",
  "/links",
];

const publicPages = [
  "/",
  "/pricing",
  "/contact",
  "/features",
  "/about",
  "/security",
  "/help",
];

export function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const hasCookie = req.cookies.has("XSRF-TOKEN");

  const isGuestPage = guestPages.some(
    (page) => path === page || path.startsWith(`${page}/`),
  );

  const isPublicPage = publicPages.includes(path);

  if (hasCookie && isGuestPage && path !== "/links") {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  if (!hasCookie && !isPublicPage && !isGuestPage) {
    return NextResponse.redirect(new URL("/sign-in", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|sanctum|_next/static|_next/image|favicon.ico|.*\\..*).*)",
  ],
};
