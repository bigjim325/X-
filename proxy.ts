import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { isLocale } from "@/lib/i18n/routing";

export function proxy(request: NextRequest) {
  const headers = new Headers(request.headers);
  const [, maybeLocale] = request.nextUrl.pathname.split("/");

  if (isLocale(maybeLocale)) {
    headers.set("x-path-locale", maybeLocale);
  }

  return NextResponse.next({
    request: {
      headers
    }
  });
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)"]
};
