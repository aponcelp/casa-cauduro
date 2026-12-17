"use client";

import { useState } from "react";
import { trackCta } from "@/lib/analytics";
import type { Dictionary } from "@/lib/i18n";

export function ContactForm({
  copy,
  locale,
}: {
  copy: Dictionary["contacto"];
  locale: string;
}) {
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    trackCta("contact_submit", { locale });
    const form = event.currentTarget;
    const body = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      setStatus(response.ok ? "sent" : "error");
      if (response.ok) form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="ct-form">
      <label className="ct-field">
        {copy.name}
        <input required name="name" autoComplete="name" />
      </label>
      <label className="ct-field">
        {copy.email}
        <input required type="email" name="email" autoComplete="email" />
      </label>
      <label className="ct-field">
        {copy.phone}
        <input name="phone" autoComplete="tel" />
      </label>
      <label className="ct-field">
        {copy.subject}
        <input name="subject" />
      </label>
      <label className="ct-field full">
        {copy.message}
        <textarea required name="message" rows={5} />
      </label>
      <div className="ct-submit">
        <button type="submit" data-ph-cta="contact_submit">
          {copy.send}
        </button>
        <small>{copy.consent}</small>
        {status === "sent" ? (
          <p style={{ marginTop: 12, gridColumn: "1 / -1" }}>{copy.sent}</p>
        ) : status === "error" ? (
          <p style={{ marginTop: 12, gridColumn: "1 / -1", color: "var(--brick)" }}>
            {copy.error}
          </p>
        ) : null}
      </div>
    </form>
  );
}
