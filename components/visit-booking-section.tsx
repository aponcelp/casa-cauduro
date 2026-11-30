import Link from "next/link";
import { CalEmbed } from "@/components/cal-embed";
import { VisitPayButton } from "@/components/visit-pay-button";
import { calEmbedIsPlaceholder, calEmbedUrl } from "@/lib/calcom";
import { readDoc } from "@/lib/content";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/locale";
import { publicPath } from "@/lib/locale";
import { stripeConfigured } from "@/lib/stripe";
import {
  VISIT_PRODUCT_SLUG,
  visitIsUnlocked,
} from "@/lib/visit-unlock";

export function VisitBookingFallback({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <div className="ce-book" id="book">
      <div className="ce-bhead">
        <p className="n">{t.visita.priceLabel}</p>
        <h2>{t.casa.cta}</h2>
        <p>{t.visita.payLocked}</p>
      </div>
    </div>
  );
}

export async function VisitBookingSection({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: Promise<{ checkout?: string; session_id?: string }>;
}) {
  const query = await searchParams;
  const t = getDictionary(locale);
  const product = readDoc("visita", VISIT_PRODUCT_SLUG, locale);
  const embed = calEmbedUrl();
  const placeholder = calEmbedIsPlaceholder();
  const unlocked = await visitIsUnlocked();
  const price = product?.frontmatter.precio_mxn;
  const checkout = query.checkout;

  return (
    <div className="ce-book" id="book" style={{ scrollMarginTop: 20 }}>
      <div className="ce-bhead">
        <p className="n">{t.visita.priceLabel}</p>
        <h2>{t.casa.cta}</h2>
        <p>
          {locale === "en"
            ? "Pay online first to unlock the calendar and choose your time."
            : "Paga en línea primero para desbloquear el calendario y elegir tu horario."}
        </p>
      </div>

      <div className="ce-grid" style={{ maxWidth: 720 }}>
        <div className="ce-col" style={{ gridColumn: "1 / -1" }}>
          {price ? (
            <div className="ce-line tot">
              <span>{product?.frontmatter.title ?? t.visita.book}</span>
              <b>MXN {price.toLocaleString(locale === "en" ? "en-US" : "es-MX")}</b>
            </div>
          ) : null}
          {product?.frontmatter.medium ? (
            <p style={{ marginTop: 8, color: "rgba(33,29,25,.74)", fontSize: 14 }}>
              {product.frontmatter.medium}
            </p>
          ) : null}

          {checkout === "cancel" ? (
            <p style={{ marginTop: 14, color: "rgba(33,29,25,.74)" }}>
              {t.visita.cancelled}
            </p>
          ) : null}
          {checkout === "unpaid" || checkout === "missing_session" ? (
            <p style={{ marginTop: 14, color: "var(--brick)" }}>{t.visita.unpaid}</p>
          ) : null}

          {unlocked ? (
            <p style={{ marginTop: 18, color: "#3d5a3d" }}>{t.visita.unlocked}</p>
          ) : (
            <>
              <p style={{ marginTop: 14, color: "rgba(33,29,25,.74)", lineHeight: 1.6 }}>
                {t.visita.payLocked}
              </p>
              <div className="ce-tc" style={{ marginTop: 16 }}>
                <p style={{ margin: 0, font: "400 13px/1.5 Jost,sans-serif", color: "rgba(33,29,25,.74)" }}>
                  {locale === "en" ? (
                    <>
                      By continuing you accept the{" "}
                      <Link href={publicPath(locale, "/terminos")}>
                        booking terms and conditions
                      </Link>
                      .
                    </>
                  ) : (
                    <>
                      Al continuar aceptas los{" "}
                      <Link href={publicPath(locale, "/terminos")}>
                        términos y condiciones de reservación
                      </Link>
                      .
                    </>
                  )}
                </p>
              </div>
              <VisitPayButton
                locale={locale}
                label={t.visita.payCta}
                disabledLabel={t.visita.stripeMissing}
                configured={stripeConfigured()}
              />
            </>
          )}
        </div>
      </div>

      {unlocked ? (
        placeholder ? (
          <p
            style={{
              maxWidth: 720,
              margin: "28px auto 0",
              textAlign: "center",
              color: "rgba(239,231,217,.85)",
            }}
          >
            {t.visita.embedMissing}
          </p>
        ) : (
          <div style={{ maxWidth: 900, margin: "32px auto 0" }}>
            <CalEmbed url={embed} />
          </div>
        )
      ) : (
        <div
          style={{
            maxWidth: 720,
            margin: "28px auto 0",
            border: "1px dashed rgba(233,199,160,.35)",
            padding: "40px 24px",
            textAlign: "center",
            color: "rgba(239,231,217,.74)",
          }}
        >
          <p style={{ margin: 0, letterSpacing: "0.14em", textTransform: "uppercase", fontSize: 13 }}>
            {t.visita.book}
          </p>
        </div>
      )}

      <div className="ce-help">
        <p>{locale === "en" ? "More questions?" : "Para más dudas"}</p>
        <a
          href="https://wa.me/527779866155?text=Hola,%20quiero%20informaci%C3%B3n%20sobre%20las%20visitas%20guiadas%20a%20la%20Casa%20Estudio"
          target="_blank"
          rel="noreferrer"
        >
          {t.visita.whatsapp}
        </a>
      </div>
    </div>
  );
}
