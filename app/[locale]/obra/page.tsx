import Link from "next/link";
import { BrandShell } from "@/components/brand-shell";
import { CarteleraFeature } from "@/components/cartelera-feature";
import { HeroCycle } from "@/components/hero-cycle";
import { MosaicTile } from "@/components/mosaic-tile";
import {
  CATEGORY_META,
  CATEGORY_MOSAIC,
  HOME_HERO_IMAGES,
  OBRA_CATEGORIES,
} from "@/lib/design/categories";
import { listDocs } from "@/lib/content";
import { getDictionary } from "@/lib/i18n";
import { parseLocale, publicPath } from "@/lib/locale";

/** 3a — Obra y técnica landing (was wrongly served at /). */
export default async function ObraIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = parseLocale(raw);
  const t = getDictionary(locale);
  const shows = listDocs("cartelera", locale);
  const maqro = shows.find((s) => s.slug.includes("maqro")) ?? shows[0];

  return (
    <BrandShell locale={locale} path="/obra" active="obra">
      <div className="r-hero">
        <HeroCycle images={HOME_HERO_IMAGES} className="cyc cyc8" />
        <span className="r-hk">{t.obra.kicker}</span>
        <div className="r-hcap">
          <h1>
            <em>{t.obra.title}</em>
          </h1>
          <p>{t.obra.hook}</p>
        </div>
      </div>

      <div className="r-sec" style={{ position: "relative" }}>
        <div className="r-sh">
          <div>
            <h2>{t.obra.sectionObra}</h2>
          </div>
        </div>
        <div className="r-grid" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
          {OBRA_CATEGORIES.map((cat) => {
            const meta = CATEGORY_META[cat];
            return (
              <MosaicTile
                key={cat}
                href={publicPath(locale, `/obra/${cat}`)}
                name={locale === "en" ? meta.en : meta.es}
                tag={locale === "en" ? meta.tagEn : meta.tagEs}
                images={CATEGORY_MOSAIC[cat]}
              />
            );
          })}
        </div>
      </div>

      <div className="r-sec">
        <div className="r-sh">
          <div>
            <h2>{t.obra.sectionVisitaObra}</h2>
          </div>
        </div>
        <div className="r-feat">
          <div
            className="phr img"
            style={{ backgroundImage: "url(/media/casa_img_entrada.jpg)" }}
          />
          <div className="r-feat-t">
            <h3>{t.home.sectionCasa}</h3>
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
        <p
          className="sh-note"
          style={{ margin: "56px 0 28px", maxWidth: 640, textAlign: "left" }}
        >
          {t.home.muralesNote}
        </p>
        <div className="r-grid" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
          <MosaicTile
            href={publicPath(locale, "/obra/murales#m-condominio")}
            name="Edificio Cauduro"
            tag="EL CONDOMINIO"
            images={CATEGORY_MOSAIC.murales.slice(0, 4)}
          />
          <MosaicTile
            href={publicPath(locale, "/obra/murales#m-scjn")}
            name={
              locale === "en"
                ? "Supreme Court of Justice"
                : "Suprema Corte de Justicia"
            }
            tag="Siete Crímenes Mayores"
            images={[
              "/media/scjn_tortura_t.webp",
              "/media/scjn_introito_t.webp",
              "/media/scjn_tzompantli_t.webp",
            ]}
          />
          <MosaicTile
            href={publicPath(locale, "/obra/murales#m-metro")}
            name="Metro Insurgentes"
            tag="Escenarios Subterráneos"
            images={[
              "/media/metro_paris.jpg",
              "/media/metro_londres.jpg",
              "/media/metro_paris_detalle.jpg",
            ]}
          />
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
