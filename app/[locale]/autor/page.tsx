import Link from "next/link";
import { BrandShell } from "@/components/brand-shell";
import { CarteleraFeature } from "@/components/cartelera-feature";
import { HeroCycle } from "@/components/hero-cycle";
import {
  AUTOR_HERO_IMAGES,
  BIO_TIMELINE,
} from "@/lib/design/categories";
import { listDocs } from "@/lib/content";
import { getDictionary } from "@/lib/i18n";
import { parseLocale, publicPath } from "@/lib/locale";

export default async function AutorPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = parseLocale((await params).locale);
  const t = getDictionary(locale);
  const shows = listDocs("cartelera", locale);
  const maqro = shows.find((s) => s.slug.includes("maqro")) ?? shows[0];

  return (
    <BrandShell locale={locale} path="/autor" active="autor">
      <div className="au-hero">
        <HeroCycle images={AUTOR_HERO_IMAGES} />
        <div className="au-hcap">
          <h1>
            Rafael <em>Cauduro</em>
          </h1>
          <p>{t.autor.hero}</p>
        </div>
      </div>

      <div className="ce-crumb">
        {locale === "en" ? "Home" : "Inicio"} &nbsp;·&nbsp;{" "}
        <b>{t.autor.crumb}</b>
      </div>

      <div className="au-bio">
        <div
          className="au-portrait"
          style={{ minHeight: 0, aspectRatio: "1100/1314" }}
        >
          <div
            className="phr img"
            style={{
              backgroundImage: "url(/media/casa_img_rafael_calaveras.jpg)",
              backgroundSize: "100% 100%",
            }}
            role="img"
            aria-label="Rafael Cauduro"
          />
        </div>
        <div className="au-bio-t">
          <p style={{ textAlign: "justify" }}>{t.autor.bioLead}</p>
          <p style={{ textAlign: "justify", marginTop: 18 }}>{t.autor.bioClose}</p>
        </div>
      </div>

      <div className="au-tec" style={{ paddingTop: 24, paddingBottom: 24 }}>
        <div className="au-tblock">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2,minmax(0,1fr))",
              gap: 56,
              marginBottom: 36,
            }}
          >
            <div className="au-thead" style={{ maxWidth: "none", margin: 0 }}>
              <h3>{t.autor.hiperTitle}</h3>
              <p style={{ textAlign: "justify" }}>{t.autor.hiperBody}</p>
            </div>
            <div className="au-thead" style={{ maxWidth: "none", margin: 0 }}>
              <h3>{t.autor.tiempoTitle}</h3>
              <p style={{ textAlign: "justify" }}>{t.autor.tiempoBody}</p>
            </div>
          </div>
          <div className="au-trow">
            {[
              ["/media/oleo_05.webp", "Ángeles de la conciencia"],
              ["/media/oleo_11.webp", "Sodoma y Gomorra"],
              ["/media/oleo_12.webp", "Pablo con trascabo"],
              ["/media/oleo_01.webp", "Historia en el cabús"],
              ["/media/oleo_04.webp", "Vagón rojo"],
            ].map(([src, alt]) => (
              <a
                key={src}
                href={src}
                target="_blank"
                rel="noopener noreferrer"
                title={alt}
                style={{ display: "block", overflow: "hidden" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={alt}
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="au-time">
        <div className="r-sh">
          <div>
            <h2>{t.autor.bioTitle}</h2>
          </div>
        </div>
        <p
          style={{
            font: "400 15px/1.6 Jost,sans-serif",
            color: "rgba(33,29,25,.74)",
            margin: "-8px 0 28px",
          }}
        >
          {t.autor.bioNote}
        </p>
        <div className="au-tl">
          {BIO_TIMELINE.map((b) => (
            <div className="au-ti" key={b.yr}>
              <span className="yr">{b.yr}</span>
              <p>{locale === "en" ? b.en : b.es}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="r-feat">
        <div
          className="phr img"
          style={{ backgroundImage: "url(/media/casa_img_entrada.jpg)" }}
        />
        <div className="r-feat-t">
          <h3>Casa Cauduro</h3>
          <p>{t.home.visitaObraLead}</p>
          <Link
            className="r-btn"
            href={publicPath(locale, "/casa#book")}
            style={{ color: "#141110", background: "#e9c7a0" }}
          >
            {t.home.ctaVisita}
          </Link>
        </div>
      </div>

      {maqro ? (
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
      ) : null}
    </BrandShell>
  );
}
