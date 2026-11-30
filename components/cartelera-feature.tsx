import Link from "next/link";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/locale";
import { publicPath } from "@/lib/locale";

export function CarteleraFeature({
  locale,
  title,
  venue,
  body,
  dates,
  hours,
  image,
  href,
}: {
  locale: Locale;
  title: string;
  venue: string;
  body: string;
  dates: string;
  hours: string;
  image: string;
  href?: string;
}) {
  const t = getDictionary(locale);
  const moreHref = href ?? publicPath(locale, "/cartelera");

  return (
    <div className="au-exp" style={{ background: "var(--paper-2)" }}>
      <div className="r-sh">
        <div>
          <h2>{t.home.sectionCartelera}</h2>
        </div>
        <Link href={publicPath(locale, "/cartelera")}>{t.home.seeAllShows}</Link>
      </div>
      <div className="au-now">
        <a
          href={image}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "block",
            background: "#2a2a2b",
            minHeight: 440,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt={title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              display: "block",
            }}
          />
        </a>
        <div className="au-now-t">
          <p className="au-nowtag">
            <span className="dot" /> {t.cartelera.current}
          </p>
          <h3>{title}</h3>
          <p className="ven">{body}</p>
          <div className="au-nowmeta">
            <div>
              <p className="k">{locale === "en" ? "Dates" : "Fechas"}</p>
              <b>{dates}</b>
            </div>
            <div>
              <p className="k">{locale === "en" ? "Hours" : "Horario"}</p>
              <b>{hours}</b>
            </div>
            <div>
              <p className="k">{locale === "en" ? "Venue" : "Sede"}</p>
              <b>{venue}</b>
            </div>
          </div>
          <Link href={moreHref}>{t.common.more}</Link>
        </div>
      </div>
    </div>
  );
}
