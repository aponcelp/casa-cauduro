import Link from "next/link";
import { BrandShell } from "@/components/brand-shell";
import { listDocs } from "@/lib/content";
import { getDictionary } from "@/lib/i18n";
import { parseLocale, publicPath } from "@/lib/locale";

export default async function CarteleraPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = parseLocale((await params).locale);
  const t = getDictionary(locale);
  const shows = listDocs("cartelera", locale);

  return (
    <BrandShell locale={locale} path="/cartelera" active="cartelera">
      <div className="ce-crumb">
        <Link href={publicPath(locale, "/")}>
          {locale === "en" ? "Home" : "Inicio"}
        </Link>
        &nbsp;·&nbsp;
        <Link href={publicPath(locale, "/casa")}>
          {locale === "en" ? "Visit" : "Visita"}
        </Link>
        &nbsp;·&nbsp; <b>{t.cartelera.title}</b>
      </div>

      <div className="r-sec" style={{ paddingTop: 48, paddingBottom: 24 }}>
        <div className="r-sh" style={{ borderBottom: "none", marginBottom: 8 }}>
          <div>
            <h2 style={{ fontSize: 56 }}>{t.cartelera.title}</h2>
          </div>
        </div>
      </div>

      <div style={{ padding: "0 44px 88px", display: "grid", gap: 28 }}>
        {shows.map((show) => (
          <div className="au-now" key={show.slug}>
            <a
              href={show.frontmatter.imagen ?? "#"}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "block",
                background: "#2a2a2b",
                minHeight: 440,
              }}
            >
              {show.frontmatter.imagen ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={show.frontmatter.imagen}
                  alt={show.frontmatter.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                    display: "block",
                  }}
                />
              ) : null}
            </a>
            <div className="au-now-t">
              <p className="au-nowtag">
                <span className="dot" /> {t.cartelera.current}
              </p>
              <h3>{show.frontmatter.title}</h3>
              <p className="ven">{show.body}</p>
              <div className="au-nowmeta">
                <div>
                  <p className="k">{locale === "en" ? "Dates" : "Fechas"}</p>
                  <b>
                    {show.frontmatter.dates_label ??
                      [show.frontmatter.starts, show.frontmatter.ends]
                        .filter(Boolean)
                        .join(" – ")}
                  </b>
                </div>
                <div>
                  <p className="k">{locale === "en" ? "Hours" : "Horario"}</p>
                  <b>{show.frontmatter.hours ?? "—"}</b>
                </div>
                <div>
                  <p className="k">{locale === "en" ? "Venue" : "Sede"}</p>
                  <b>{show.frontmatter.venue ?? "—"}</b>
                </div>
              </div>
              <Link href={publicPath(locale, `/cartelera/${show.slug}`)}>
                {t.common.more}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </BrandShell>
  );
}
