import { NextRequest, NextResponse } from "next/server";

import { getErrorCode, getErrorStatus, getLocalizedErrorMessage } from "@/lib/errors";
import { detectLocale } from "@/lib/i18n/shared";
import { parsePostMedia } from "@/lib/services/parse-service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const url = request.nextUrl.searchParams.get("url")?.trim() ?? "";
  const locale = detectLocale(
    request.cookies.get("preferred_locale")?.value,
    request.headers.get("accept-language")
  );

  try {
    const result = await parsePostMedia(url);
    return NextResponse.json(result, {
      headers: {
        "X-Robots-Tag": "noindex, nofollow"
      }
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: {
          code: getErrorCode(error),
          message: getLocalizedErrorMessage(error, locale)
        }
      },
      {
        status: getErrorStatus(error),
        headers: {
          "X-Robots-Tag": "noindex, nofollow"
        }
      }
    );
  }
}
