import { NextRequest, NextResponse } from "next/server";

import { getAbsoluteUrl, siteConfig } from "@/lib/config/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type IndexNowRequestBody = {
  url?: string;
  urls?: string[];
};

function normalizeUrls(input: string[]): string[] {
  const seen = new Set<string>();
  const normalized: string[] = [];
  const siteUrl = new URL(siteConfig.siteUrl);

  for (const raw of input) {
    const value = raw.trim();

    if (!value) {
      continue;
    }

    let resolved: URL;

    try {
      resolved = value.startsWith("http://") || value.startsWith("https://") ? new URL(value) : new URL(value, siteConfig.siteUrl);
    } catch {
      continue;
    }

    if (resolved.host !== siteUrl.host) {
      continue;
    }

    const href = resolved.toString();

    if (seen.has(href)) {
      continue;
    }

    seen.add(href);
    normalized.push(href);
  }

  return normalized;
}

function isAuthorized(request: NextRequest): boolean {
  const adminToken = process.env.INDEXNOW_ADMIN_TOKEN?.trim();

  if (!adminToken) {
    return true;
  }

  const authorization = request.headers.get("authorization");
  return authorization === `Bearer ${adminToken}`;
}

export async function POST(request: NextRequest) {
  const key = process.env.INDEXNOW_KEY?.trim();

  if (!key) {
    return NextResponse.json({ error: "INDEXNOW_KEY is not configured." }, { status: 503 });
  }

  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const body = (await request.json().catch(() => ({}))) as IndexNowRequestBody;
  const urls = normalizeUrls([body.url ?? "", ...(body.urls ?? [])]);

  if (urls.length === 0) {
    return NextResponse.json({ error: "Provide at least one same-host URL or path." }, { status: 400 });
  }

  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: {
      "Content-Type": "application/json; charset=utf-8"
    },
    body: JSON.stringify({
      host: new URL(siteConfig.siteUrl).host,
      key,
      keyLocation: getAbsoluteUrl("/indexnow-key.txt"),
      urlList: urls
    }),
    cache: "no-store"
  });

  return NextResponse.json(
    {
      ok: response.ok,
      submitted: urls.length,
      status: response.status
    },
    {
      status: response.ok ? 200 : 502
    }
  );
}
