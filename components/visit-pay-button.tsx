"use client";

import { useState } from "react";

export function VisitPayButton({
  locale,
  label,
  disabledLabel,
  configured,
  quantity = 1,
}: {
  locale: string;
  label: string;
  disabledLabel: string;
  configured: boolean;
  quantity?: number;
}) {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  if (!configured) {
    return (
      <p style={{ marginTop: 18, fontSize: 14, color: "rgba(33,29,25,.74)" }}>
        {disabledLabel}
      </p>
    );
  }

  async function checkout() {
    setPending(true);
    setError(null);
    try {
      const response = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: "visita-guiada",
          locale,
          kind: "visita",
          quantity,
        }),
      });
      const data = (await response.json()) as { url?: string; error?: string };
      if (!response.ok || !data.url) {
        setError(data.error ?? "Checkout failed");
        return;
      }
      window.location.href = data.url;
    } catch {
      setError("Checkout failed");
    } finally {
      setPending(false);
    }
  }

  return (
    <div style={{ marginTop: 18 }}>
      <button
        type="button"
        onClick={checkout}
        disabled={pending}
        className="ce-pay"
      >
        {pending ? "…" : label}
      </button>
      {error ? (
        <p style={{ marginTop: 10, fontSize: 14, color: "var(--brick)" }}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
