import { BrandShell } from "@/components/brand-shell";
import type { Locale } from "@/lib/locale";

export function PageShell({
  locale,
  path,
  children,
  active,
  padded = true,
}: {
  locale: Locale;
  path: string;
  children: React.ReactNode;
  bleed?: boolean;
  padded?: boolean;
  active?: "autor" | "obra" | "visita" | "tienda" | "contacto" | "cartelera";
}) {
  return (
    <BrandShell locale={locale} path={path} active={active}>
      {padded ? (
        <div className="r-sec" style={{ paddingTop: 48, paddingBottom: 72 }}>
          {children}
        </div>
      ) : (
        children
      )}
    </BrandShell>
  );
}
