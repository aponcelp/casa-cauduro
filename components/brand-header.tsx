import Image from "next/image";
import Link from "next/link";
import { LanguageSwitcher } from "@/components/language-switcher";
import { OBRA_CATEGORIES, CATEGORY_META } from "@/lib/design/categories";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/locale";
import { publicPath } from "@/lib/locale";

export function BrandHeader({
  locale,
  path,
  active,
}: {
  locale: Locale;
  path: string;
  active?: "autor" | "obra" | "visita" | "tienda" | "contacto" | "cartelera";
}) {
  const t = getDictionary(locale);
  const autor = locale === "en" ? "Artist" : "Autor";
  const visita = locale === "en" ? "Visit" : "Visita";

  return (
    <>
      <div className="r-top">
        <span>cauduro.com</span>
        <div className="lang">
          <LanguageSwitcher locale={locale} path={path} brand />
        </div>
      </div>
      <div className="r-nav">
        <Link href={publicPath(locale, "/")} style={{ display: "block", flex: "none" }}>
          <Image
            className="r-logo"
            src="/media/logo_cauduro_t.png"
            alt={t.siteName}
            width={208}
            height={52}
            priority
            style={{ height: 52, width: "auto" }}
          />
        </Link>
        <div className="r-menu">
          <div className="r-mi">
            <Link
              href={publicPath(locale, "/autor")}
              className={active === "autor" ? "on" : undefined}
            >
              {autor}
            </Link>
            <div className="r-sub">
              <Link href={publicPath(locale, "/autor")}>Rafael Cauduro</Link>
            </div>
          </div>
          <div className="r-mi">
            <Link
              href={publicPath(locale, "/obra")}
              className={active === "obra" ? "on" : undefined}
            >
              {t.nav.obra}
            </Link>
            <div className="r-sub">
              {OBRA_CATEGORIES.map((cat) => (
                <Link key={cat} href={publicPath(locale, `/obra/${cat}`)}>
                  {locale === "en" ? CATEGORY_META[cat].en : CATEGORY_META[cat].es}
                </Link>
              ))}
            </div>
          </div>
          <div className="r-mi">
            <Link
              href={publicPath(locale, "/casa")}
              className={
                active === "visita" || active === "cartelera" ? "on" : undefined
              }
            >
              {visita}
            </Link>
            <div className="r-sub">
              <Link href={publicPath(locale, "/casa")}>Casa Cauduro</Link>
              <Link href={publicPath(locale, "/cartelera")}>
                {t.nav.cartelera}
              </Link>
            </div>
          </div>
          <div className="r-mi">
            <Link
              href={publicPath(locale, "/tienda")}
              className={active === "tienda" ? "on" : undefined}
            >
              {t.nav.tienda}
            </Link>
          </div>
          <div className="r-mi">
            <Link
              href={publicPath(locale, "/contacto")}
              className={active === "contacto" ? "on" : undefined}
            >
              {t.nav.contacto}
            </Link>
          </div>
        </div>
        <nav className="r-menu-mobile" aria-label="Mobile">
          <Link
            href={publicPath(locale, "/autor")}
            className={active === "autor" ? "on" : undefined}
          >
            {autor}
          </Link>
          <Link
            href={publicPath(locale, "/obra")}
            className={active === "obra" ? "on" : undefined}
          >
            {t.nav.obra}
          </Link>
          <Link
            href={publicPath(locale, "/casa")}
            className={active === "visita" ? "on" : undefined}
          >
            {visita}
          </Link>
          <Link href={publicPath(locale, "/cartelera")}>{t.nav.cartelera}</Link>
          <Link href={publicPath(locale, "/tienda")}>{t.nav.tienda}</Link>
          <Link href={publicPath(locale, "/contacto")}>{t.nav.contacto}</Link>
        </nav>
      </div>
    </>
  );
}
