"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CalEmbed } from "@/components/cal-embed";
import { VisitPayButton } from "@/components/visit-pay-button";
import type { Locale } from "@/lib/locale";
import { publicPath } from "@/lib/locale";

export function VisitBookingFallback({
  locale,
  copy,
}: {
  locale: Locale;
  copy: {
    priceLabel: string;
    cta: string;
    payLocked: string;
  };
}) {
  return (
    <div className="ce-book" id="book">
      <div className="ce-bhead">
        <p className="n">{copy.priceLabel}</p>
        <h2>{copy.cta}</h2>
        <p>{copy.payLocked}</p>
      </div>
    </div>
  );
}

type VisitCopy = {
  priceLabel: string;
  peopleLabel: string;
  totalLabel: string;
  stepPeople: string;
  stepSchedule: string;
  book: string;
  bookLead: string;
  cta: string;
  payCta: string;
  payLocked: string;
  unlocked: string;
  cancelled: string;
  unpaid: string;
  stripeMissing: string;
  embedMissing: string;
  whatsapp: string;
  tcLabel: string;
  tcWarn: string;
};

export function VisitBookingClient({
  locale,
  price,
  productTitle,
  productMedium,
  unlocked,
  checkout,
  embed,
  placeholder,
  stripeOk,
  copy,
}: {
  locale: Locale;
  price: number | undefined;
  productTitle: string;
  productMedium?: string;
  unlocked: boolean;
  checkout?: string;
  embed: string;
  placeholder: boolean;
  stripeOk: boolean;
  copy: VisitCopy;
}) {
  const [people, setPeople] = useState(2);
  const [tcOk, setTcOk] = useState(false);
  const [tcWarn, setTcWarn] = useState(false);
  const unit = price ?? 500;
  const total = useMemo(() => unit * people, [unit, people]);

  return (
    <div className="ce-book" id="book" style={{ scrollMarginTop: 20 }}>
      <div className="ce-bhead">
        <p className="n">{copy.book}</p>
        <h2>{copy.cta}</h2>
        <p>{copy.bookLead}</p>
      </div>

      <div className="ce-grid">
        <div className="ce-col">
          <h4>{copy.stepPeople}</h4>
          <div className="ce-ppl">
            <div className="lbl">
              <b>{copy.peopleLabel}</b>
              <span>
                MXN {unit.toLocaleString(locale === "en" ? "en-US" : "es-MX")}{" "}
                {locale === "en" ? "per person" : "por persona"}
              </span>
            </div>
            <div className="ce-step">
              <button
                type="button"
                aria-label="-"
                onClick={() => setPeople((p) => Math.max(1, p - 1))}
              >
                –
              </button>
              <span className="num">{people}</span>
              <button
                type="button"
                aria-label="+"
                onClick={() => setPeople((p) => Math.min(20, p + 1))}
              >
                +
              </button>
            </div>
          </div>

          <div className="ce-line">
            <span>
              {people} × MXN{" "}
              {unit.toLocaleString(locale === "en" ? "en-US" : "es-MX")}
            </span>
            <span>
              MXN{" "}
              {(unit * people).toLocaleString(
                locale === "en" ? "en-US" : "es-MX",
              )}
            </span>
          </div>
          <div className="ce-line tot">
            <span>{copy.totalLabel}</span>
            <b>
              MXN {total.toLocaleString(locale === "en" ? "en-US" : "es-MX")}
            </b>
          </div>

          {productMedium ? (
            <p style={{ marginTop: 8, color: "rgba(33,29,25,.74)", fontSize: 14 }}>
              {productMedium}
            </p>
          ) : null}

          {checkout === "cancel" ? (
            <p style={{ marginTop: 14, color: "rgba(33,29,25,.74)" }}>
              {copy.cancelled}
            </p>
          ) : null}
          {checkout === "unpaid" || checkout === "missing_session" ? (
            <p style={{ marginTop: 14, color: "var(--brick)" }}>{copy.unpaid}</p>
          ) : null}

          {!unlocked ? (
            <>
              <label
                className="ce-tc"
                style={{
                  display: "flex",
                  gap: 12,
                  alignItems: "flex-start",
                  marginTop: 18,
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  checked={tcOk}
                  onChange={(e) => {
                    setTcOk(e.target.checked);
                    if (e.target.checked) setTcWarn(false);
                  }}
                  style={{ marginTop: 4 }}
                />
                <span
                  style={{
                    font: "400 13px/1.5 Jost,sans-serif",
                    color: "rgba(33,29,25,.74)",
                  }}
                >
                  {copy.tcLabel.split("Términos").length > 1 ||
                  copy.tcLabel.includes("Terms") ? (
                    <>
                      {locale === "en" ? (
                        <>
                          I have read and accept the{" "}
                          <Link href={publicPath(locale, "/terminos")}>
                            Visit Terms and Conditions
                          </Link>{" "}
                          and the{" "}
                          <Link href={publicPath(locale, "/privacidad")}>
                            Privacy Notice
                          </Link>{" "}
                          of Casa Cauduro.
                        </>
                      ) : (
                        <>
                          He leído y acepto los{" "}
                          <Link href={publicPath(locale, "/terminos")}>
                            Términos y Condiciones de Visita
                          </Link>{" "}
                          y el{" "}
                          <Link href={publicPath(locale, "/privacidad")}>
                            Aviso de Privacidad
                          </Link>{" "}
                          de Casa Cauduro.
                        </>
                      )}
                    </>
                  ) : (
                    copy.tcLabel
                  )}
                </span>
              </label>
              {tcWarn ? (
                <p style={{ marginTop: 10, color: "var(--brick)", fontSize: 13 }}>
                  {copy.tcWarn}
                </p>
              ) : null}
              <div
                onClickCapture={(e) => {
                  if (!tcOk) {
                    e.preventDefault();
                    e.stopPropagation();
                    setTcWarn(true);
                  }
                }}
              >
                <VisitPayButton
                  locale={locale}
                  label={copy.payCta}
                  disabledLabel={copy.stripeMissing}
                  configured={stripeOk}
                  quantity={people}
                />
              </div>
              <p
                style={{
                  marginTop: 14,
                  fontSize: 13,
                  color: "rgba(33,29,25,.62)",
                  lineHeight: 1.5,
                }}
              >
                {copy.payLocked}
              </p>
            </>
          ) : (
            <p style={{ marginTop: 18, color: "#3d5a3d" }}>{copy.unlocked}</p>
          )}
        </div>

        <div className="ce-col">
          <h4>{copy.stepSchedule}</h4>
          {unlocked ? (
            placeholder ? (
              <p style={{ color: "rgba(33,29,25,.74)" }}>{copy.embedMissing}</p>
            ) : (
              <CalEmbed url={embed} />
            )
          ) : (
            <div
              style={{
                border: "1px dashed rgba(33,29,25,.2)",
                padding: "48px 20px",
                textAlign: "center",
                color: "rgba(33,29,25,.55)",
              }}
            >
              <p
                style={{
                  margin: 0,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  fontSize: 13,
                }}
              >
                {productTitle}
              </p>
              <p style={{ margin: "12px 0 0", fontSize: 14 }}>
                {locale === "en"
                  ? "Calendar unlocks after payment."
                  : "El calendario se desbloquea después del pago."}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="ce-help">
        <p>{locale === "en" ? "More questions?" : "Para más dudas"}</p>
        <a
          href="https://wa.me/527779866155?text=Hola,%20quiero%20informaci%C3%B3n%20sobre%20las%20visitas%20guiadas%20a%20la%20Casa%20Estudio"
          target="_blank"
          rel="noreferrer"
        >
          {copy.whatsapp}
        </a>
      </div>
    </div>
  );
}
