import { NextResponse, type NextRequest } from "next/server";
import { GUEST_PAGES, PUBLIC_PAGES, SESSION_COOKIE } from "@/config/routes";
import { fetchUser, parseUser, USER_COOKIE } from "@/services/me";

const SECTIONS = ["admin", "mentor", "student", "platform"];

const matches = (path: string, page: string) =>
  path === page || path.startsWith(`${page}/`);

export async function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const go = (to: string) => NextResponse.redirect(new URL(to, req.url));

  if (PUBLIC_PAGES.includes(path) || matches(path, "/links")) {
    return NextResponse.next();
  }

  const isGuestPage = GUEST_PAGES.some((page) => matches(path, page));

  if (!req.cookies.has(SESSION_COOKIE)) {
    const res = isGuestPage ? NextResponse.next() : go("/sign-in");
    res.cookies.delete(USER_COOKIE);
    return res;
  }

  // صفحات الدخول بس هي اللي بتتأكد من الباك كل مرة
  let user = isGuestPage
    ? undefined
    : parseUser(req.cookies.get(USER_COOKIE)?.value);
  const isFresh = !user;

  if (!user) {
    try {
      const result = await fetchUser(
        req.headers.get("cookie") ?? "",
        req.cookies.get("orgId")?.value,
      );

      if (!result) {
        const res = isGuestPage ? NextResponse.next() : go("/sign-in");
        res.cookies.delete(USER_COOKIE);
        return res;
      }
      user = result;
    } catch (error) {
      console.warn("[proxy] /me failed:", String(error));
      return NextResponse.next();
    }
  }

  const home = user.role ?? (user.isPlatformAdmin ? "platform" : undefined);
  const section = path.split("/")[1];
  const allowed =
    section === user.role || (section === "platform" && user.isPlatformAdmin);

  if (home && (isGuestPage || (SECTIONS.includes(section) && !allowed))) {
    return go(`/${home}`);
  }

  if (!isFresh) return NextResponse.next();

  const value = JSON.stringify(user);
  req.cookies.set(USER_COOKIE, value);
  const res = NextResponse.next({ request: { headers: req.headers } });
  res.cookies.set(USER_COOKIE, value, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60,
  });
  return res;
}

export const config = {
  matcher: [
    "/((?!api|sanctum|broadcasting|_next/static|_next/image|favicon.ico|.*\\..*).*)",
  ],
};
