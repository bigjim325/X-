import { AppError } from "@/lib/errors";

const DEFAULT_HEADERS = {
  "accept-language": "en-US,en;q=0.9",
  "user-agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome Safari"
};

export async function fetchWithTimeout(
  input: string | URL,
  init: RequestInit = {},
  timeoutMs = 8_000
): Promise<Response> {
  const timeoutSignal = AbortSignal.timeout(timeoutMs);
  const signal = init.signal ? AbortSignal.any([init.signal, timeoutSignal]) : timeoutSignal;

  try {
    return await fetch(input, {
      ...init,
      cache: "no-store",
      redirect: "follow",
      signal,
      headers: {
        ...DEFAULT_HEADERS,
        ...(init.headers ?? {})
      }
    });
  } catch (error) {
    if (error instanceof Error && error.name === "TimeoutError") {
      throw new AppError("upstream_timeout", "The upstream request timed out.", { cause: error });
    }

    throw error;
  }
}

export async function fetchJson<T>(
  input: string | URL,
  init: RequestInit = {},
  timeoutMs?: number
): Promise<T> {
  const response = await fetchWithTimeout(input, init, timeoutMs);

  if (!response.ok) {
    throw new AppError(
      response.status === 404 ? "protected_or_unavailable" : "parse_failed",
      `Upstream request failed with status ${response.status}.`
    );
  }

  return (await response.json()) as T;
}
