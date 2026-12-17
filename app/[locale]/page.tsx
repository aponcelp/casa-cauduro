import Link from "next/link";
import { BrandShell } from "@/components/brand-shell";
import { CarteleraFeature } from "@/components/cartelera-feature";
import { HeroCycle } from "@/components/hero-cycle";
import { HOME_PAGE_HERO_IMAGES } from "@/lib/design/categories";
import { listDocs } from "@/lib/content";
import { getDictionary } from "@/lib/i18n";
import { parseLocale, publicPath } from "@/lib/locale";

/** 1a — Home (artist hook). Must live at /. */
export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = parseLocale(raw);
  const t = getDictionary(locale);
  const shows = listDocs("cartelera", locale);
  const maqro = shows.find((s) => s.slug.includes("maqro")) ?? shows[0];

  const obraTiles = [
    {
      href: "/obra/gran-formato",
      tag: locale === "en" ? "Large format" : "Gran formato",
      name: locale === "en" ? "Red Wagon" : "Vagón Rojo",
      src: "/media/oleo_04.webp",
      pos: "center 34%",
      fit: "contain" as const,
    },
    {
      href: "/obra/murales",
      tag: locale === "en" ? "Mural" : "Mural",
      name: locale === "en" ? "Seven Major Crimes" : "Siete Crímenes Mayores",
      src: "/media/scjn_introito.jpg",
      pos: "center",
      fit: "cover" as const,
    },
    {
      href: "/obra/vidrio",
      tag: locale === "en" ? "Glass" : "Vidrio",
      name: locale === "en" ? "Broken old man" : "Viejito roto",
      src: "/media/vidrio_viejito.webp",
      pos: "center",
      fit: "cover" as const,
    },
    {
      href: "/obra/escultorico",
      tag: locale === "en" ? "Sculpture" : "Escultórico",
      name: locale === "en" ? "The Martyr" : "El Mártir",
      src: "/media/escultura_martir.jpg",
      pos: "center 30%",
      fit: "cover" as const,
    },
  ];

  return (
    <BrandShell locale={locale} path="/">
      <div className="r-hero" style={{ height: 640 }}>
        <HeroCycle images={HOME_PAGE_HERO_IMAGES} className="cyc cyc6" />
        <span className="r-hk">{t.home.kicker}</span>
        <div className="r-hcap">
          <h1>{t.home.title}</h1>
          <p>
            {t.home.hook}
            <br />
            <span style={{ letterSpacing: "0.34px" }}>{t.home.hookLine2}</span>
          </p>
          <div className="r-hbtns">
            <Link className="r-hb1" href={publicPath(locale, "/casa#book")}>
              {t.home.ctaCasa}
            </Link>
            <Link className="r-hb2" href={publicPath(locale, "/obra")}>
              {t.home.ctaObra}
            </Link>
          </div>
        </div>
      </div>

      <div className="au-bio" style={{ paddingTop: 76 }}>
        <div className="au-portrait">
          <div
            className="phr img"
            style={{
              backgroundImage: "url(/media/casa_img_rafael_retrato.jpg)",
              backgroundPosition: "70% center",
            }}
            role="img"
            aria-label="Rafael Cauduro"
          />
        </div>
        <div className="au-bio-t">
          <p>{t.home.lead}</p>
          <p>{t.home.lead2}</p>
          <p>{t.home.lead3}</p>
          <Link
            className="r-btn"
            href={publicPath(locale, "/autor")}
            style={{ marginTop: 32 }}
          >
            {t.home.ctaAutor}
          </Link>
        </div>
      </div>

      <div className="r-sec">
        <div className="r-sh">
          <div>
            <h2>{t.home.sectionDeSuObra}</h2>
          </div>
          <Link href={publicPath(locale, "/obra")}>{t.home.seeAllObra}</Link>
        </div>
        <div
          className="r-grid"
          style={{ gridTemplateColumns: "repeat(4,1fr)", gap: 6 }}
        >
          {obraTiles.map((tile) => (
            <Link
              key={tile.href}
              className="r-cat"
              href={publicPath(locale, tile.href)}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundImage: `url('${tile.src}')`,
                  backgroundPosition: tile.pos,
                  backgroundSize: tile.fit,
                  backgroundRepeat: "no-repeat",
                  backgroundColor: "#ddd7cc",
                }}
              />
              <div className="r-cl">
                <span>{tile.tag}</span>
                <b>{tile.name}</b>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="r-feat">
        <div
          className="phr img"
          style={{ backgroundImage: "url(/media/casa_img_entrada.jpg)" }}
        />
        <div className="r-feat-t">
          <h3>{t.home.sectionCasa}</h3>
          <p>{t.home.casaLead}</p>
          <Link
            className="r-btn"
            href={publicPath(locale, "/casa#book")}
            style={{ color: "#141110", background: "#e9c7a0" }}
          >
            {t.home.ctaCasaFull}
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
