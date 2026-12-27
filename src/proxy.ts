import { NextResponse, type NextRequest } from "next/server";
import { GUEST_PAGES, PUBLIC_PAGES, SESSION_COOKIE } from "@/config/routes";

const ROLES = ["admin", "mentor", "student"];

const matches = (path: string, page: string) =>
  path === page || path.startsWith(`${page}/`);

async function getRole(req: NextRequest) {
  const backend = process.env.BACKEND_URL?.trim().replace(/\/$/, "");
  const appUrl = process.env.APP_URL?.trim() || req.nextUrl.origin;

  try {
    const res = await fetch(`${backend}/api/v1/me`, {
      headers: {
        Accept: "application/json",
        Cookie: req.headers.get("cookie") ?? "",
        Origin: appUrl,
        Referer: `${appUrl}/`,
      },
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });

    if (res.status === 401) return null;
    if (!res.ok) return undefined;

    const { data } = await res.json();
    const active = (data.memberships ?? []).filter(
      (m: { status: string }) => m.status === "active",
    );
    const orgId = req.cookies.get("orgId")?.value;
    const membership =
      active.find(
        (m: { organization: { id: string } }) => m.organization.id === orgId,
      ) ?? active[0];

    // أدمن المنصة ملوش شركة
    if (membership) return membership.role as string;
    return data.is_platform_admin ? "platform" : undefined;
  } catch {
    return undefined;
  }
}

export async function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const go = (to: string) => NextResponse.redirect(new URL(to, req.url));

  if (PUBLIC_PAGES.includes(path) || matches(path, "/links")) {
    return NextResponse.next();
  }

  const isGuestPage = GUEST_PAGES.some((page) => matches(path, page));

  if (!req.cookies.has(SESSION_COOKIE)) {
    return isGuestPage ? NextResponse.next() : go("/sign-in");
  }

  const role = await getRole(req);

  if (isGuestPage) {
    return role ? go(`/${role}`) : NextResponse.next();
  }

  if (role === null) return go("/sign-in");

  const section = path.split("/")[1];
  if (role && ROLES.includes(section) && section !== role) {
    return go(`/${role}`);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|sanctum|broadcasting|_next/static|_next/image|favicon.ico|.*\\..*).*)",
  ],
};
