import { redirect } from "next/navigation";
import { parseLocale, publicPath } from "@/lib/locale";

/** Obra index lives on home (3a). Keep /obra as a clean entry. */
export default async function ObraIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = parseLocale((await params).locale);
  redirect(publicPath(locale, "/"));
}
