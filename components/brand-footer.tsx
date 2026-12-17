import Image from "next/image";
import Link from "next/link";
import { OBRA_CATEGORIES, CATEGORY_META } from "@/lib/design/categories";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/locale";
import { publicPath } from "@/lib/locale";

const INSTAGRAM = "https://www.instagram.com/estudiocauduro";
const FACEBOOK = "https://www.facebook.com/casaestudiorafaelcauduro";

export function BrandFooter({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const footBlurb =
    locale === "en"
      ? "Casa Cauduro: the space where the artist lived and worked, open to the public with guided visits."
      : "Casa Cauduro: el espacio donde el artista vivió y trabajó, abierto al público con visitas guiadas.";

  return (
    <div className="r-foot">
      <div className="r-foot-top">
        <div className="r-foot-brand">
          <span className="r-foot-logo">
            <Image
              src="/media/logo_cauduro_foot.png"
              alt="Rafael Cauduro"
              width={160}
              height={64}
            />
          </span>
          <p>{footBlurb}</p>
        </div>
        <div className="r-fcol">
          <h5>{t.nav.obra}</h5>
          {OBRA_CATEGORIES.map((cat) => (
            <Link key={cat} href={publicPath(locale, `/obra/${cat}`)}>
              {locale === "en" ? CATEGORY_META[cat].en : CATEGORY_META[cat].es}
            </Link>
          ))}
        </div>
        <div className="r-fcol">
          <h5>{locale === "en" ? "Artist" : "Autor"}</h5>
          <Link href={publicPath(locale, "/autor")}>Rafael Cauduro</Link>
        </div>
        <div className="r-fcol">
          <h5>{locale === "en" ? "Visit" : "Visita"}</h5>
          <Link href={publicPath(locale, "/casa")}>Casa Cauduro</Link>
          <Link href={publicPath(locale, "/tienda")}>{t.nav.tienda}</Link>
          <Link href={publicPath(locale, "/contacto")}>{t.nav.contacto}</Link>
          <Link href={publicPath(locale, "/casa#book")}>{t.casa.cta}</Link>
        </div>
      </div>
      <div className="r-foot-b">
        <span>
          {t.footer.rights}
          {" · "}
          <Link href={publicPath(locale, "/terminos")}>{t.legal.terms}</Link>
          {" · "}
          <Link href={publicPath(locale, "/privacidad")}>{t.legal.privacy}</Link>
        </span>
        <div className="soc">
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href={FACEBOOK} target="_blank" rel="noopener noreferrer">
            Facebook
          </a>
          <a href="mailto:estudio@cauduro.com">
            {locale === "en" ? "Email" : "Correo"}
          </a>
        </div>
      </div>
    </div>
  );
}
