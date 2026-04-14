import { getMessages } from "@/lib/i18n/messages";
import type { Locale } from "@/lib/i18n/shared";

export type AppErrorCode =
  | "invalid_url"
  | "unsupported_domain"
  | "invalid_post_url"
  | "parse_failed"
  | "no_video"
  | "protected_or_unavailable"
  | "upstream_timeout";

const STATUS_BY_CODE: Record<AppErrorCode, number> = {
  invalid_url: 400,
  unsupported_domain: 400,
  invalid_post_url: 400,
  parse_failed: 502,
  no_video: 404,
  protected_or_unavailable: 404,
  upstream_timeout: 504
};

export class AppError extends Error {
  code: AppErrorCode;

  constructor(code: AppErrorCode, message: string, options?: ErrorOptions) {
    super(message, options);
    this.code = code;
    this.name = "AppError";
  }
}

export function getErrorMessage(error: unknown): string {
  if (error instanceof AppError) {
    return error.message;
  }

  return "An unexpected parsing error occurred.";
}

export function getLocalizedErrorMessage(error: unknown, locale: Locale): string {
  const localizedMessages = getMessages(locale).errors;

  if (error instanceof AppError) {
    return localizedMessages[error.code];
  }

  return localizedMessages.unknown;
}

export function getErrorCode(error: unknown): AppErrorCode {
  if (error instanceof AppError) {
    return error.code;
  }

  return "parse_failed";
}

export function getErrorStatus(error: unknown): number {
  return STATUS_BY_CODE[getErrorCode(error)];
}

export function toUpstreamError(error: unknown, fallbackMessage: string): AppError {
  if (error instanceof AppError) {
    return error;
  }

  if (error instanceof Error && error.name === "TimeoutError") {
    return new AppError("upstream_timeout", "The upstream request timed out.", { cause: error });
  }

  return new AppError("parse_failed", fallbackMessage, { cause: error as Error | undefined });
}
