import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function GET() {
  const content = process.env.ADS_TXT_CONTENT?.trim();

  if (!content) {
    return new NextResponse("Not configured", {
      status: 404,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store"
      }
    });
  }

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600"
    }
  });
}
