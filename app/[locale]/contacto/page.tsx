import { BrandShell } from "@/components/brand-shell";
import { ContactForm } from "@/components/contact-form";
import { HeroCycle } from "@/components/hero-cycle";
import { CONTACT_HERO_IMAGES } from "@/lib/design/categories";
import { getDictionary } from "@/lib/i18n";
import { parseLocale } from "@/lib/locale";

const PHONE_DISPLAY = "+52 777 986 6155";
const PHONE_TEL = "+527779866155";
const WA =
  "https://wa.me/527779866155?text=Hola,%20quiero%20informaci%C3%B3n%20sobre%20Casa%20Cauduro";

export default async function ContactoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = parseLocale((await params).locale);
  const t = getDictionary(locale);

  return (
    <BrandShell locale={locale} path="/contacto" active="contacto">
      <div className="ct-hero">
        <HeroCycle images={CONTACT_HERO_IMAGES} />
        <div className="ct-hcap">
          <p className="n">{t.contacto.title}</p>
          <h1>
            <em>{t.contacto.title}</em>
          </h1>
          <p>{t.contacto.heroLead}</p>
        </div>
      </div>

      <div className="ce-crumb">
        {locale === "en" ? "Home" : "Inicio"} &nbsp;·&nbsp;{" "}
        <b>{locale === "en" ? "CONTACT" : "CONTACTO"}</b>
      </div>

      <div className="ct-body">
        <div className="ct-form-wrap">
          <p className="n">{t.contacto.formTitle}</p>
          <h2>{t.contacto.formTitle}</h2>
          <p className="lead">{t.contacto.intro}</p>
          <ContactForm copy={t.contacto} locale={locale} />
        </div>

        <div className="ct-info">
          <p
            style={{
              font: "500 13px/1 Jost,sans-serif",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "#e9c7a0",
              margin: "0 0 22px",
            }}
          >
            {t.contacto.sideTitle}
          </p>

          <div className="ct-item feat">
            <div className="ct-ico" aria-hidden>
              ☎
            </div>
            <div className="ct-it-t">
              <span>{t.contacto.phoneLabel}</span>
              <div className="num">{PHONE_DISPLAY}</div>
              <div className="ct-actions">
                <a className="call" href={`tel:${PHONE_TEL}`}>
                  {t.contacto.call}
                </a>
                <a className="wa" href={WA} target="_blank" rel="noreferrer">
                  {t.contacto.whatsapp}
                </a>
              </div>
            </div>
          </div>

          <div className="ct-item">
            <div className="ct-ico" aria-hidden>
              ✉
            </div>
            <div className="ct-it-t">
              <span>{t.contacto.emailLabel}</span>
              <b>
                <a href="mailto:estudio@cauduro.com">estudio@cauduro.com</a>
              </b>
            </div>
          </div>

          <div className="ct-item">
            <div className="ct-ico" aria-hidden>
              IG
            </div>
            <div className="ct-it-t">
              <span>Instagram</span>
              <b>
                <a
                  href="https://www.instagram.com/estudiocauduro"
                  target="_blank"
                  rel="noreferrer"
                >
                  @estudiocauduro
                </a>
              </b>
            </div>
          </div>

          <div className="ct-item">
            <div className="ct-ico" aria-hidden>
              f
            </div>
            <div className="ct-it-t">
              <span>Facebook</span>
              <b>
                <a
                  href="https://www.facebook.com/casaestudiorafaelcauduro"
                  target="_blank"
                  rel="noreferrer"
                >
                  Casa Estudio Rafael Cauduro
                </a>
              </b>
            </div>
          </div>

          <div className="ct-item">
            <div className="ct-ico" aria-hidden>
              ⌖
            </div>
            <div className="ct-it-t">
              <span>{t.contacto.addressLabel}</span>
              <b>{t.contacto.address}</b>
            </div>
          </div>

          <div className="ct-map" style={{ marginTop: 28 }}>
            <iframe
              title="Casa Cauduro · Cuernavaca"
              src="https://maps.google.com/maps?q=Cuernavaca%20Morelos&z=12&output=embed"
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                border: 0,
              }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </BrandShell>
  );
}
