import Link from "next/link";
import { BrandShell } from "@/components/brand-shell";
import { HeroCycle } from "@/components/hero-cycle";
import { VisitBookingSection } from "@/components/visit-booking-server";
import { VISIT_HERO_IMAGES } from "@/lib/design/categories";
import { listDocs } from "@/lib/content";
import { getDictionary } from "@/lib/i18n";
import { parseLocale, publicPath } from "@/lib/locale";

export default async function CasaVisitPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ checkout?: string; session_id?: string }>;
}) {
  const locale = parseLocale((await params).locale);
  const t = getDictionary(locale);
  const rooms = listDocs("casa", locale).slice(0, 8);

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
          <h2>{t.casa.introTitle}</h2>
          <p>
            {locale === "en" ? (
              <>
                Casa Cauduro in Cuernavaca, Morelos, is the home where Rafael
                Cauduro spent his last years and, at the same time, the workshop
                where he worked on pieces such as the panels of the mural{" "}
                <i>Condominio</i>.
              </>
            ) : (
              <>
                La Casa Cauduro, en Cuernavaca, Morelos, es el hogar donde Rafael
                Cauduro vivió sus últimos años y, a la vez, el taller donde
                trabajó obras como los paneles del mural <i>Condominio</i>.
              </>
            )}
          </p>
          <p>
            {locale === "en"
              ? "During your visit you’ll walk through the rooms and gardens of the house and the corners of the studio where his creations were born: you’ll learn about his artistic process and discover details of his legacy, from original sketches to the techniques that defined his career."
              : "Durante tu visita recorrerás las habitaciones y los jardines de la casa, además de los rincones del estudio donde nacieron sus creaciones: conocerás su proceso artístico y descubrirás detalles de su legado, desde los bocetos originales hasta las técnicas que marcaron su trayectoria."}
          </p>
          <p>
            {locale === "en" ? (
              <>
                «Entering Rafael Cauduro’s house is (…) more than accessing his
                work and being absorbed by it: it is <i>being</i> part of it.» —
                Gerardo Kleinburg, <i>Aquí estubo Cauduro</i>.
              </>
            ) : (
              <>
                «Entrar a la casa de Rafael Cauduro es (…) más que acceder a su
                obra y verse absorbido por ella: es <i>ser</i> parte de ella.» —
                Gerardo Kleinburg, <i>Aquí estubo Cauduro</i>.
              </>
            )}
          </p>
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
        <div className="ce-gg">
          {rooms.map((room, i) =>
            room.frontmatter.imagen ? (
              <div
                key={room.slug}
                className={`phr img ${i === 0 ? "a" : i === 1 ? "b" : ""}`}
                style={{ backgroundImage: `url(${room.frontmatter.imagen})` }}
                data-l={room.frontmatter.title}
                role="img"
                aria-label={room.frontmatter.title}
              />
            ) : null,
          )}
        </div>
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
