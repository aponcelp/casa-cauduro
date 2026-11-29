import { BrandFooter } from "@/components/brand-footer";
import { BrandHeader } from "@/components/brand-header";
import type { Locale } from "@/lib/locale";

export function BrandShell({
  locale,
  path,
  active,
  children,
}: {
  locale: Locale;
  path: string;
  active?: "autor" | "obra" | "visita" | "tienda" | "contacto" | "cartelera";
  children: React.ReactNode;
}) {
  return (
    <div className="r flex-1">
      <BrandHeader locale={locale} path={path} active={active} />
      <main>{children}</main>
      <BrandFooter locale={locale} />
    </div>
  );
}
