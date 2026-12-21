import Link from "next/link";
import { BrandShell } from "@/components/brand-shell";
import { HeroCycle } from "@/components/hero-cycle";
import { LightboxGallery } from "@/components/lightbox-gallery";
import { VisitBookingSection } from "@/components/visit-booking-server";
import { VISIT_HERO_IMAGES } from "@/lib/design/categories";
import { CASA_INTRO } from "@/lib/design/category-copy";
import { CASA_GALLERY } from "@/lib/design/mural-copy";
import type { LocaleCopy } from "@/lib/design/mural-copy";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/locale";
import { parseLocale, publicPath } from "@/lib/locale";

function loc(copy: LocaleCopy, locale: Locale) {
  return locale === "en" ? copy.en : copy.es;
}

function withEmphasis(text: string) {
  const parts = text.split(/(\*[^*]+\*)/g);
  return parts.map((part, i) =>
    part.startsWith("*") && part.endsWith("*") ? (
      <i key={i}>{part.slice(1, -1)}</i>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

export default async function CasaVisitPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ checkout?: string; session_id?: string }>;
}) {
  const locale = parseLocale((await params).locale);
  const t = getDictionary(locale);

  return (
    <BrandShell locale={locale} path="/casa" active="visita">
      <div className="ce-hero">
        <HeroCycle images={VISIT_HERO_IMAGES} />
        <div className="ce-hcap">
          <p className="n">{locale === "en" ? "GUIDED TOURS" : "VISITAS GUIADAS"}</p>
          <h1>{t.visita.title}</h1>
          <a className="r-btn" href="#book" style={{ marginTop: 22 }}>
            {t.casa.cta} →
          </a>
        </div>
      </div>

      <div className="ce-crumb">
        {locale === "en" ? "Home" : "Inicio"} &nbsp;·&nbsp;{" "}
        <b>CASA CAUDURO</b>
      </div>

      <div className="ce-intro">
        <div>
          <h2>{loc(CASA_INTRO.title, locale)}</h2>
          {CASA_INTRO.paragraphs.map((p) => (
            <p key={p.es.slice(0, 48)}>{withEmphasis(loc(p, locale))}</p>
          ))}
        </div>
        <div
          className="phr img"
          style={{ backgroundImage: "url(/media/casa_img_retablo.jpg)" }}
        />
      </div>

      <div className="ce-gal">
        <div className="r-sh">
          <div>
            <h2>{locale === "en" ? "The space" : "El espacio"}</h2>
          </div>
        </div>
        <LightboxGallery
          items={CASA_GALLERY.map((g) => ({
            t: locale === "en" ? g.tEn : g.t,
            src: g.src,
          }))}
          columns={4}
          aspect="4/3"
        />
      </div>

      <div className="ce-info">
        {(
          locale === "en"
            ? [
                [
                  "By reservation only",
                  "Times subject to availability.",
                  "Monday to Sunday 10:00 – 16:00",
                ],
                [
                  "Location",
                  "Cuernavaca, Morelos",
                  "Exact address sent once your booking is confirmed.",
                ],
                [
                  "Duration",
                  "~120 minutes",
                  "Guided tour of the artist’s studio, gardens and house.",
                ],
                ["Groups", "Up to 20 people", "For larger groups, contact us"],
              ]
            : [
                [
                  "Únicamente con reservación",
                  "Horarios sujetos a disponibilidad.",
                  "Lunes a Domingo 10:00 - 16:00",
                ],
                [
                  "Ubicación",
                  "Cuernavaca, Morelos",
                  "Dirección exacta enviada al confirmar tu reservación.",
                ],
                [
                  "Duración",
                  "~120 minutos",
                  "Recorrido guiado por el estudio, jardines y casa del artista.",
                ],
                ["Grupos", "Hasta 20 personas", "Para grupos mayores, contáctanos"],
              ]
        ).map(([k, b, p]) => (
          <div className="ce-ic" key={k}>
            <p className="k">{k}</p>
            <b>{b}</b>
            <p>{p}</p>
          </div>
        ))}
      </div>

      <VisitBookingSection locale={locale} searchParams={searchParams} />

      <div className="r-sec" style={{ paddingTop: 24 }}>
        <Link
          href={publicPath(locale, "/tienda")}
          className="ce-shop"
          style={{ maxWidth: 640, margin: "0 auto", color: "inherit" }}
        >
          <p className="lead">
            <b>
              {locale === "en"
                ? "Complement your visit"
                : "Complementa tu visita"}
            </b>
            {locale === "en"
              ? " with a Casa Cauduro accessory."
              : " con un accesorio de Casa Cauduro."}
          </p>
          <span style={{ color: "#e9c7a0", letterSpacing: "0.14em", textTransform: "uppercase", fontSize: 13 }}>
            {locale === "en" ? "See the shop →" : "Ver toda la tienda →"}
          </span>
        </Link>
      </div>
    </BrandShell>
  );
}
