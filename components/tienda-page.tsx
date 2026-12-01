"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { LightboxGallery } from "@/components/lightbox-gallery";
import type { ContentDoc } from "@/lib/content";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/locale";
import { publicPath } from "@/lib/locale";

const FILTERS_ES = [
  "Todas",
  "Serie Prótesis",
  "Serie Trenes",
  "Obra gráfica",
  "Tienda física",
] as const;

const FILTERS_EN = [
  "All",
  "Prótesis series",
  "Trains series",
  "Graphic work",
  "Physical shop",
] as const;

const MERCH = [
  {
    nameEs: "Bolsas Tote",
    nameEn: "Tote bags",
    count: "6 diseños",
    items: [] as { t: string; src: string }[],
  },
  {
    nameEs: "Libretas",
    nameEn: "Notebooks",
    count: "10 diseños",
    items: [{ t: "Libreta", src: "/media/tienda_l1.jpg" }],
  },
  {
    nameEs: "Imanes",
    nameEn: "Magnets",
    count: "5 diseños",
    items: [] as { t: string; src: string }[],
  },
  {
    nameEs: "Postales",
    nameEn: "Postcards",
    count: "4 diseños",
    items: [] as { t: string; src: string }[],
  },
];

function serieOf(doc: ContentDoc): string {
  if (doc.frontmatter.serie) return doc.frontmatter.serie;
  const slug = doc.slug;
  if (slug.startsWith("protesis-")) return "Serie Prótesis";
  if (slug.startsWith("trenes-")) return "Serie Trenes";
  return "Obra gráfica";
}

export function TiendaPageClient({
  locale,
  products,
  t,
}: {
  locale: Locale;
  products: ContentDoc[];
  t: Dictionary;
}) {
  const filters = locale === "en" ? FILTERS_EN : FILTERS_ES;
  const [filter, setFilter] = useState<string>(filters[0]);

  const filtered = useMemo(() => {
    if (filter === filters[0]) return products;
    if (filter === filters[4]) return [];
    const map: Record<string, string> = {
      [filters[1]]: "Serie Prótesis",
      [filters[2]]: "Serie Trenes",
      [filters[3]]: "Obra gráfica",
    };
    const want = map[filter];
    return products.filter((p) => serieOf(p) === want);
  }, [filter, filters, products]);

  const showMerch = filter === filters[0] || filter === filters[4];

  return (
    <>
      <div className="sh-head">
        <p className="n">{t.tienda.title}</p>
        <h1>{t.tienda.title}</h1>
        <p className="sh-note" style={{ marginTop: 0 }}>
          {t.tienda.intro}
        </p>
      </div>

      <div className="sh-filter">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            className={`sh-chip${filter === f ? " on" : ""}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {filter !== filters[4] ? (
        <div
          className="sh-grid"
          style={{ gridTemplateColumns: "repeat(3,1fr)" }}
        >
          {filtered.map((product) => {
            const serie = serieOf(product);
            const mailto = `mailto:tienda@cauduro.com?subject=${encodeURIComponent(
              `Solicitar costo — ${product.frontmatter.title} (${serie})`,
            )}`;
            return (
              <article key={product.slug} className="sh-card">
                {product.frontmatter.imagen ? (
                  <div
                    className="phr img"
                    style={{
                      backgroundImage: `url(${product.frontmatter.imagen})`,
                      aspectRatio: "4/5",
                    }}
                    role="img"
                    aria-label={product.frontmatter.title}
                  />
                ) : (
                  <div className="phr" style={{ aspectRatio: "4/5" }} />
                )}
                <div className="sh-cbody">
                  <p className="ser">{serie}</p>
                  <b>{product.frontmatter.title}</b>
                  <a className="sh-ask" href={mailto}>
                    {t.tienda.inquire}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      ) : null}

      {showMerch ? (
        <div className="r-sec" style={{ paddingTop: filter === filters[4] ? 24 : 0 }}>
          <p
            style={{
              font: "500 13px/1 Jost,sans-serif",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "var(--brick)",
              margin: "0 0 14px",
            }}
          >
            {t.tienda.merchKicker}
          </p>
          <h3
            style={{
              font: "400 34px/1.15 Spectral,serif",
              margin: "0 0 18px",
              color: "#211d19",
            }}
          >
            {t.tienda.merchTitle}
          </h3>
          <p
            style={{
              font: "400 16px/1.7 Jost,sans-serif",
              color: "rgba(33,29,25,.74)",
              margin: "0 0 26px",
              maxWidth: 720,
            }}
          >
            {t.tienda.merchLead}
          </p>
          <Link
            href={publicPath(locale, "/casa")}
            style={{
              font: "500 13px/1 Jost,sans-serif",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "var(--brick)",
              textDecoration: "none",
            }}
          >
            {t.casa.cta} →
          </Link>

          <div style={{ display: "grid", gap: 48, marginTop: 40 }}>
            {MERCH.map((sec) => (
              <div key={sec.nameEs}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: 12,
                    marginBottom: 12,
                  }}
                >
                  <b
                    style={{
                      font: "400 22px/1.2 Spectral,serif",
                      color: "#211d19",
                    }}
                  >
                    {locale === "en" ? sec.nameEn : sec.nameEs}
                  </b>
                  <span
                    style={{
                      font: "500 12px/1 Jost,sans-serif",
                      letterSpacing: "0.13em",
                      color: "rgba(33,29,25,.62)",
                    }}
                  >
                    {sec.count}
                  </span>
                </div>
                {sec.items.length > 0 ? (
                  <LightboxGallery items={sec.items} columns={5} aspect="1/1" />
                ) : (
                  <p
                    style={{
                      font: "400 14px/1.6 Jost,sans-serif",
                      color: "rgba(33,29,25,.55)",
                      margin: 0,
                    }}
                  >
                    {locale === "en"
                      ? "Product photos coming soon — available during your guided visit."
                      : "Fotos de producto próximamente — disponibles durante tu visita guiada."}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </>
  );
}
