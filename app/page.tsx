import { redirect } from "next/navigation";

import { getLocalePath } from "@/lib/i18n/routing";
import { defaultLocale } from "@/lib/i18n/shared";
import { getRequestLocaleState } from "@/lib/i18n/locale";

export default async function HomePage() {
  const { locale, mode } = await getRequestLocaleState();
  redirect(getLocalePath(mode === "manual" ? locale : defaultLocale, "/"));
}
