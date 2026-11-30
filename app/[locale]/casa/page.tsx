import { Suspense } from "react";
import Link from "next/link";
import { BrandShell } from "@/components/brand-shell";
import { HeroCycle } from "@/components/hero-cycle";
import {
  VisitBookingFallback,
  VisitBookingSection,
} from "@/components/visit-booking-section";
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
          <h2>{t.home.sectionCasa}</h2>
          <p>{t.casa.intro}</p>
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
              <Link
                key={room.slug}
                href={publicPath(locale, `/casa/${room.slug}`)}
                className={`phr img ${i === 0 ? "a" : i === 1 ? "b" : ""}`}
                style={{ backgroundImage: `url(${room.frontmatter.imagen})` }}
                data-l={room.frontmatter.title}
              />
            ) : null,
          )}
        </div>
      </div>

      <div className="ce-info">
        {(
          locale === "en"
            ? [
                ["By reservation only", "Times subject to availability.", "Monday to Sunday 10:00 – 16:00"],
                ["Location", "Cuernavaca, Morelos", "Exact address sent once your booking is confirmed."],
                ["Duration", "~120 minutes", "Guided tour of the artist’s studio, gardens and house."],
                ["Groups", "Up to 10 people", "For larger groups, contact us"],
              ]
            : [
                ["Únicamente con reservación", "Horarios sujetos a disponibilidad.", "Lunes a Domingo 10:00 - 16:00"],
                ["Ubicación", "Cuernavaca, Morelos", "Dirección exacta enviada al confirmar tu reservación."],
                ["Duración", "~120 minutos", "Recorrido guiado por el estudio, jardines y casa del artista."],
                ["Grupos", "Hasta 10 personas", "Para grupos mayores, contáctanos"],
              ]
        ).map(([k, b, p]) => (
          <div className="ce-ic" key={k}>
            <p className="k">{k}</p>
            <b>{b}</b>
            <p>{p}</p>
          </div>
        ))}
      </div>

      <Suspense fallback={<VisitBookingFallback locale={locale} />}>
        <VisitBookingSection locale={locale} searchParams={searchParams} />
      </Suspense>
    </BrandShell>
  );
}
