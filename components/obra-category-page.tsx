import Link from "next/link";
import { BrandShell } from "@/components/brand-shell";
import { CarteleraFeature } from "@/components/cartelera-feature";
import { ExpandableCopy } from "@/components/expandable-copy";
import { HeroCycle } from "@/components/hero-cycle";
import { LightboxGallery } from "@/components/lightbox-gallery";
import {
  CATEGORY_META,
  CATEGORY_MOSAIC,
  CONDO_GALLERY,
  DIBUJO_SETS,
  ESCULTURA_SETS,
  GICLEE_SETS,
  METRO_LONDRES,
  METRO_PARIS,
  OLEO_SERIES,
  type ObraCategory,
  PENITENTES,
  SCJN_GALLERY,
  VIDRIO_GALLERY,
} from "@/lib/design/categories";
import { listDocs } from "@/lib/content";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/locale";
import { publicPath } from "@/lib/locale";

function Crumb({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  return (
    <div className="ce-crumb">
      {locale === "en" ? "Home" : "Inicio"} &nbsp;·&nbsp;{" "}
      <Link href={publicPath(locale, "/obra")}>
        {locale === "en" ? "Work" : "Obra"}
      </Link>{" "}
      &nbsp;·&nbsp; <b>{label}</b>
    </div>
  );
}

function CarteleraBlock({ locale }: { locale: Locale }) {
  const shows = listDocs("cartelera", locale);
  const maqro = shows.find((s) => s.slug.includes("maqro")) ?? shows[0];
  if (!maqro) return null;
  return (
    <CarteleraFeature
      locale={locale}
      title={maqro.frontmatter.title}
      venue={maqro.frontmatter.venue ?? ""}
      body={
        locale === "en"
          ? "The Museo de Arte de Querétaro, the Friends of the Museo de Arte de Querétaro and MARS present Rafael Cauduro’s exhibition for MAQRO’s 38th anniversary. Opening: 18 September 2026, 19:30. Free entry."
          : "El Museo de Arte de Querétaro, los Amigos del Museo de Arte de Querétaro y MARS presentan la exposición de Rafael Cauduro con motivo del 38.º aniversario del MAQRO. Inauguración: 18 de septiembre de 2026, 19:30 h. Entrada libre."
      }
      dates={
        locale === "en"
          ? "18 Sep 2026 – 17 Jan 2027"
          : "18 sep 2026 – 17 ene 2027"
      }
      hours="10 – 18 h"
      image={
        maqro.frontmatter.imagen ?? "/media/expo_desafiando_la_realidad.jpg"
      }
      href={publicPath(locale, `/cartelera/${maqro.slug}`)}
    />
  );
}

export function ObraCategoryPage({
  locale,
  category,
}: {
  locale: Locale;
  category: ObraCategory;
}) {
  const t = getDictionary(locale);
  const meta = CATEGORY_META[category];
  const name = locale === "en" ? meta.en : meta.es;
  const more = locale === "en" ? "Read more" : "Leer más";
  const less = locale === "en" ? "Read less" : "Leer menos";

  if (category === "murales") {
    return (
      <BrandShell locale={locale} path={`/obra/${category}`} active="obra">
        <div className="au-hero" style={{ height: 420 }}>
          <HeroCycle
            images={[
              { src: "/media/condominio_fachada1.jpg", alt: "Edificio Cauduro" },
              { src: "/media/scjn_tortura.jpg", alt: "SCJN" },
              { src: "/media/condominio_escalera.jpg", alt: "Escalera" },
            ]}
          />
          <div className="au-hcap">
            <h1>
              <em>{name}</em>
            </h1>
            <p>
              {locale === "en"
                ? "Cauduro’s public murals: from Metro Insurgentes (1990) to the Supreme Court (2009) and Edificio Cauduro (2014)."
                : "Murales públicos de Cauduro: del Metro Insurgentes (1990) a la Suprema Corte de Justicia (2009) y el Edificio Cauduro (2014)."}
            </p>
          </div>
        </div>
        <Crumb locale={locale} label={name.toUpperCase()} />
        <div className="au-tec" style={{ paddingTop: 56 }}>
          <div className="au-tblock" id="m-condominio" style={{ scrollMarginTop: 20 }}>
            <ExpandableCopy
              moreLabel={more}
              lessLabel={less}
              summary={
                <>
                  <p className="n">
                    {locale === "en"
                      ? "Mexico City · 2011 – 2014 · Condominio"
                      : "Ciudad de México · 2011 – 2014 · Condominio"}
                  </p>
                  <h3>Edificio Cauduro</h3>
                  <p>
                    {locale === "en"
                      ? "The mural that inhabits his own building at Av. Veracruz 62, Roma Norte, Mexico City."
                      : "El mural que habita su propio edificio en Av. Veracruz 62, colonia Roma Norte, Ciudad de México."}
                  </p>
                </>
              }
              more={
                <div>
                  <p style={{ marginTop: 14 }}>
                    {locale === "en"
                      ? "Promoted by Antonio Cordero and built with architect Antonio Farré, Condominio occupies a façade of about 8 × 15 meters. Oils and acrylics adhere to canvas and stretchers to build, at monumental scale, scenes of everyday life in an apartment building."
                      : "Promovido por Antonio Cordero y levantado con el arquitecto Antonio Farré, Condominio ocupa una fachada de aproximadamente 8 × 15 metros. Óleos y acrílicos se adhieren a la tela y a los bastidores para construir, a escala monumental, escenas de la vida cotidiana de un edificio de departamentos."}
                  </p>
                  <p style={{ marginTop: 14 }}>
                    {locale === "en"
                      ? "Because La Tallera in Cuernavaca was no longer available, Cauduro adapted the garage of his house — today’s Casa Cauduro — as a workshop for the panels, later moved to Mexico City."
                      : "Como la Tallera de Cuernavaca ya no estaba disponible, Cauduro adaptó el garaje de su casa, hoy Casa Cauduro, como taller para trabajar los paneles, que después se trasladaron a la Ciudad de México."}
                  </p>
                </div>
              }
            />
            <LightboxGallery items={CONDO_GALLERY} />
          </div>

          <div className="au-tblock" id="m-scjn" style={{ scrollMarginTop: 20 }}>
            <ExpandableCopy
              moreLabel={more}
              lessLabel={less}
              summary={
                <>
                  <p className="n">
                    {locale === "en"
                      ? "Mexico City · 2006 – 2009"
                      : "Ciudad de México · 2006 – 2009"}
                  </p>
                  <h3>
                    {locale === "en"
                      ? "Supreme Court of Justice — A cry for justice. The seven major crimes"
                      : "Suprema Corte de Justicia — Un clamor por la justicia. Los siete crímenes mayores"}
                  </h3>
                  <p>
                    {locale === "en"
                      ? "Mural cycle in the southwest stairwell — the justices’ stair — of Mexico’s Supreme Court."
                      : "Ciclo mural en el cubo de escaleras suroeste —la escalera de los ministros— de la Suprema Corte de Justicia de la Nación."}
                  </p>
                </>
              }
              more={
                <div>
                  <p style={{ marginTop: 14 }}>
                    {locale === "en"
                      ? "Seven scenes address seven crimes, preceded by an Introito and a Tzompantli of 238 skulls. With forced perspectives, the walls seem to crack and bear down on the viewer."
                      : "Siete escenas abordan siete delitos, precedidos por un Introito y un Tzompantli de 238 cráneos. Con perspectivas forzadas, los muros parecen agrietarse y venirse encima del espectador."}
                  </p>
                </div>
              }
            />
            <LightboxGallery items={SCJN_GALLERY} columns={5} />
          </div>

          <div className="au-tblock" id="m-metro" style={{ scrollMarginTop: 20 }}>
            <ExpandableCopy
              moreLabel={more}
              lessLabel={less}
              summary={
                <>
                  <p className="n">
                    {locale === "en"
                      ? "Mexico City · 1990"
                      : "Ciudad de México · 1990"}
                  </p>
                  <h3>
                    {locale === "en"
                      ? "Metro Insurgentes — Underground scenarios"
                      : "Metro Insurgentes — Escenarios subterráneos"}
                  </h3>
                  <p>
                    {locale === "en"
                      ? "Murals for Insurgentes station of the Mexico City Metro, made with Carla Hernández."
                      : "Murales para la estación Insurgentes del Metro de la Ciudad de México, realizados con Carla Hernández."}
                  </p>
                </>
              }
              more={
                <div>
                  <p style={{ marginTop: 14 }}>
                    {locale === "en"
                      ? "A public gallery beneath the city, where the capital’s platform converses with those of Paris and London. With hyperrealist techniques, the walls imitate damp, wear and the passage of time."
                      : "Una galería pública bajo la ciudad, donde el andén capitalino dialoga con los de París y Londres. Con técnicas de hiperrealismo, los muros simulan humedad, desgaste y el paso del tiempo."}
                  </p>
                </div>
              }
            />
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2,minmax(0,1fr))",
                gap: 28,
              }}
            >
              <div>
                <p
                  style={{
                    margin: "0 0 14px",
                    font: "500 13px/1 Jost,sans-serif",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "var(--brick)",
                  }}
                >
                  Panel · Metro de París
                </p>
                <LightboxGallery items={METRO_PARIS} columns={2} aspect="4/3" />
              </div>
              <div>
                <p
                  style={{
                    margin: "0 0 14px",
                    font: "500 13px/1 Jost,sans-serif",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "var(--brick)",
                  }}
                >
                  Panel · Metro de Londres
                </p>
                <LightboxGallery
                  items={METRO_LONDRES}
                  columns={2}
                  aspect="4/3"
                />
              </div>
            </div>
          </div>
        </div>
        <CarteleraBlock locale={locale} />
      </BrandShell>
    );
  }

  if (category === "gran-formato") {
    return (
      <BrandShell locale={locale} path={`/obra/${category}`} active="obra">
        <div className="au-hero" style={{ height: 420 }}>
          <HeroCycle images={CATEGORY_MOSAIC["gran-formato"].map((src) => ({ src }))} />
          <div className="au-hcap">
            <h1>
              <em>{name}</em>
            </h1>
            <p>
              {locale === "en"
                ? "Large-format work in mixed techniques on canvas. “I paint lies.”"
                : "Obra de gran formato en técnicas mixtas sobre tela. «Yo pinto mentiras.»"}
            </p>
          </div>
        </div>
        <Crumb locale={locale} label={name.toUpperCase()} />
        <div className="au-tec" style={{ paddingTop: 56 }}>
          <div className="au-tblock">
            <div className="au-thead">
              <h3>
                {locale === "en"
                  ? "Reality, intensified"
                  : "La realidad, intensificada"}
              </h3>
              <p>
                {locale === "en"
                  ? "Mixed techniques on canvas, many developed by Cauduro himself, taken to the extreme of detail. In series such as Ángeles, Sodoma y Gomorra and Trenes, the everyday is transfigured into a reality more intense than the real."
                  : "Técnicas mixtas sobre tela, muchas de ellas desarrolladas por el propio Cauduro, llevadas al extremo del detalle. En series como Ángeles, Sodoma y Gomorra y Trenes, lo cotidiano se transfigura en una realidad más intensa que la real."}
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 64 }}>
              {OLEO_SERIES.map((series) => (
                <div key={series.name}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      gap: 18,
                      borderBottom: "1px solid var(--line)",
                      paddingBottom: 12,
                      marginBottom: 22,
                    }}
                  >
                    <h4
                      style={{
                        margin: 0,
                        font: "400 30px/1.1 Spectral,serif",
                        color: "#211d19",
                      }}
                    >
                      {series.name}
                    </h4>
                    <span
                      style={{
                        font: "500 13px/1 Jost,sans-serif",
                        letterSpacing: "0.13em",
                        color: "rgba(33,29,25,.62)",
                      }}
                    >
                      {series.yrs}
                    </span>
                  </div>
                  <LightboxGallery
                    items={series.items.map((it) => ({
                      t: `${it.t} · ${it.yr}`,
                      src: it.src,
                    }))}
                    columns={series.items.length > 3 ? 4 : series.items.length}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        <CarteleraBlock locale={locale} />
      </BrandShell>
    );
  }

  if (category === "vidrio") {
    return (
      <BrandShell locale={locale} path={`/obra/${category}`} active="obra">
        <div className="au-hero" style={{ height: 420 }}>
          <HeroCycle
            images={CATEGORY_MOSAIC.vidrio.map((src) => ({ src }))}
            className="cyc cyc2"
          />
          <div className="au-hcap">
            <h1>
              <em>{name}</em>
            </h1>
            <p>
              {locale === "en"
                ? "Glass in Cauduro’s work, from 2000."
                : "El vidrio en la obra de Cauduro, desde 2000."}
            </p>
          </div>
        </div>
        <Crumb locale={locale} label={name.toUpperCase()} />
        <div className="au-tec" style={{ paddingTop: 56 }}>
          <div className="au-tblock">
            <div className="au-thead">
              <h3>
                {locale === "en"
                  ? "Light, transparency and glass powder"
                  : "Luz, transparencia y polvo de vidrio"}
              </h3>
              <p>
                {locale === "en"
                  ? "Between 2000 and 2002 Cauduro began working in glass with Narcissus Quagliata at Bullseye Glass in Portland, Oregon, where he was artist in residence in March 2002."
                  : "Entre 2000 y 2002 Cauduro se inició en el vidrio de la mano de Narcissus Quagliata, en la fábrica Bullseye Glass de Portland, Oregon, donde fue artista residente en marzo de 2002."}
              </p>
            </div>
            <LightboxGallery items={VIDRIO_GALLERY} columns={3} />
          </div>
        </div>
        <CarteleraBlock locale={locale} />
      </BrandShell>
    );
  }

  if (category === "dibujo") {
    return (
      <BrandShell locale={locale} path={`/obra/${category}`} active="obra">
        <div className="au-hero" style={{ height: 420 }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "var(--paper-2) url(/media/dibujo_acapulco_palmera.jpg) center 30%/cover no-repeat",
            }}
          />
          <div className="au-hcap">
            <h1>
              <em>{name}</em>
            </h1>
            <p>
              {locale === "en"
                ? "Drawings, sketches and caricatures: the line where everything begins."
                : "Dibujos, bocetos y caricaturas: el trazo donde todo comienza."}
            </p>
          </div>
        </div>
        <Crumb locale={locale} label={name.toUpperCase()} />
        <div className="au-tec" style={{ paddingTop: 56 }}>
          <div className="au-tblock">
            <div className="au-thead">
              <h3>
                {locale === "en"
                  ? "Where the work begins"
                  : "Donde comienza la obra"}
              </h3>
              <p style={{ textAlign: "justify" }}>
                {locale === "en"
                  ? "Every work begins in drawing. Cauduro’s sketching shows exceptional command of line from the first construction of the image."
                  : "Cada obra empieza en el dibujo. El bocetaje de Rafael Cauduro revela un dominio excepcional del dibujo desde la construcción inicial de la imagen."}
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 56 }}>
              {DIBUJO_SETS.map((set) => (
                <div key={set.name}>
                  <h4
                    style={{
                      margin: "0 0 18px",
                      font: "400 28px/1.1 Spectral,serif",
                    }}
                  >
                    {set.name}
                  </h4>
                  <LightboxGallery
                    items={set.items.map((it) => ({
                      t: it.yr ? `${it.t} · ${it.yr}` : it.t,
                      src: it.src,
                    }))}
                    columns={4}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        <CarteleraBlock locale={locale} />
      </BrandShell>
    );
  }

  if (category === "giclees") {
    return (
      <BrandShell locale={locale} path={`/obra/${category}`} active="obra">
        <div className="au-hero" style={{ height: 420 }}>
          <HeroCycle images={CATEGORY_MOSAIC.giclees.map((src) => ({ src }))} />
          <div className="au-hcap">
            <h1>
              <em>{name}</em>
            </h1>
            <p>
              {locale === "en"
                ? "Take home a Cauduro piece, in a limited signed edition."
                : "Lleva a casa una pieza de Cauduro, en edición limitada y firmada."}
            </p>
          </div>
        </div>
        <Crumb locale={locale} label={name.toUpperCase()} />
        <div className="au-tec" style={{ paddingTop: 56 }}>
          <div className="au-tblock">
            <div className="au-thead">
              <h3>
                {locale === "en"
                  ? "Limited-edition reproductions"
                  : "Reproducciones en edición limitada"}
              </h3>
              <p>
                {locale === "en"
                  ? "High-quality reproductions of Cauduro’s works, limited and signed, printed to museum conservation standards. Request availability and price in the Shop."
                  : "Reproducciones de alta calidad de obras de Cauduro, en edición limitada y firmadas, impresas con estándares de conservación museográfica. Solicita disponibilidad y costo en la Tienda."}
              </p>
              <Link
                className="r-btn"
                href={publicPath(locale, "/tienda")}
                style={{ marginTop: 26 }}
              >
                {locale === "en" ? "Quote in the Shop →" : "Cotizar en la Tienda →"}
              </Link>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 64, marginTop: 56 }}>
              {GICLEE_SETS.map((set) => (
                <div key={set.name}>
                  <h4
                    style={{
                      margin: "0 0 18px",
                      font: "400 28px/1.1 Spectral,serif",
                    }}
                  >
                    {set.name}
                  </h4>
                  <LightboxGallery
                    items={set.items.map((it) => ({ t: it.t, src: it.src }))}
                    columns={set.items.length >= 5 ? 5 : 4}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        <CarteleraBlock locale={locale} />
      </BrandShell>
    );
  }

  // escultorico
  return (
    <BrandShell locale={locale} path={`/obra/${category}`} active="obra">
      <div className="au-hero" style={{ height: 420 }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "url(/media/escultura_tzompantli_detalle_1.jpg) center 40%/cover no-repeat",
          }}
        />
        <div className="au-hcap">
          <h1>
            <em>{name}</em>
          </h1>
          <p>
            {locale === "en"
              ? "The figure and its paradoxes leave the plane to occupy space."
              : "La figura y sus paradojas abandonan el plano para ocupar el espacio."}
          </p>
        </div>
      </div>
      <Crumb locale={locale} label={name.toUpperCase()} />
      <div className="au-tec" style={{ paddingTop: 56 }}>
        <div className="au-tblock">
          <div className="au-thead">
            <h3>
              {locale === "en"
                ? "Volume in Cauduro’s work"
                : "El volumen en la obra de Cauduro"}
            </h3>
            <p>
              {locale === "en"
                ? "Pieces where the human figure and its paradoxes leave the plane to occupy space, with the same illusionism as his painting. Casa Cauduro holds Tzompantli (1996, bronze) and El Mártir (2004), as well as El retablo de los éxtasis (1994)."
                : "Piezas donde la figura humana y sus paradojas abandonan el plano para ocupar el espacio, con el mismo ilusionismo de su pintura. En la Casa Cauduro se conservan Tzompantli (1996, bronce) y El Mártir (2004), además de El retablo de los éxtasis (1994)."}
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 64 }}>
            {ESCULTURA_SETS.map((es) => (
              <div key={es.t}>
                <h4
                  style={{
                    margin: "0 0 18px",
                    font: "400 30px/1.1 Spectral,serif",
                  }}
                >
                  {es.t}
                </h4>
                <LightboxGallery
                  items={[
                    { t: es.t, src: es.main },
                    ...es.det.map((src, i) => ({
                      t: `${locale === "en" ? "Detail" : "Detalle"} ${i + 1}`,
                      src,
                    })),
                  ]}
                  columns={3}
                />
              </div>
            ))}
            <div>
              <h4
                style={{
                  margin: "0 0 18px",
                  font: "400 30px/1.1 Spectral,serif",
                }}
              >
                Retablo de los éxtasis
              </h4>
              <LightboxGallery
                items={[
                  {
                    t: "Retablo de los éxtasis",
                    src: "/media/escultura_retablo.jpg",
                  },
                  {
                    t: "Retablo · 1994",
                    src: "/media/escultura_1994.jpg",
                  },
                ]}
                columns={2}
              />
            </div>
            <div>
              <h4
                style={{
                  margin: "0 0 18px",
                  font: "400 30px/1.1 Spectral,serif",
                }}
              >
                Penitentes
              </h4>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4,minmax(0,1fr))",
                  gap: 16,
                }}
              >
                {PENITENTES.map((p) => (
                  <div key={p.t}>
                    <LightboxGallery
                      items={[
                        { t: `${p.t} · Anverso`, src: p.anverso },
                        { t: `${p.t} · Reverso`, src: p.reverso },
                      ]}
                      columns={2}
                    />
                    <p
                      style={{
                        marginTop: 10,
                        font: "500 13px/1 Jost,sans-serif",
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                      }}
                    >
                      {p.t}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <CarteleraBlock locale={locale} />
    </BrandShell>
  );
}
