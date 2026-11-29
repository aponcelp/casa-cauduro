import { redirect } from "next/navigation";
import { parseLocale, publicPath } from "@/lib/locale";

/** Fallback if rewrite reaches here; primary redirect is in next.config.ts. */
export default async function VisitaRedirect({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = parseLocale((await params).locale);
  redirect(publicPath(locale, "/casa"));
}
