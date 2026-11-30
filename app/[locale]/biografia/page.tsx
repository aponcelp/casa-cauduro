import { redirect } from "next/navigation";
import { parseLocale, publicPath } from "@/lib/locale";

export default async function BiografiaRedirect({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = parseLocale((await params).locale);
  redirect(publicPath(locale, "/autor"));
}
