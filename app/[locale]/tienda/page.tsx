import { PageShell } from "@/components/page-shell";
import { TiendaPageClient } from "@/components/tienda-page";
import { listDocs } from "@/lib/content";
import { getDictionary } from "@/lib/i18n";
import { parseLocale } from "@/lib/locale";

export default async function TiendaPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = parseLocale((await params).locale);
  const t = getDictionary(locale);
  const products = listDocs("tienda", locale);

  return (
    <PageShell locale={locale} path="/tienda" active="tienda" padded={false}>
      <TiendaPageClient locale={locale} products={products} t={t} />
    </PageShell>
  );
}
