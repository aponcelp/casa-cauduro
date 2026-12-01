import { Suspense } from "react";
import {
  VisitBookingClient,
  VisitBookingFallback,
} from "@/components/visit-booking-section";
import { calEmbedIsPlaceholder, calEmbedUrl } from "@/lib/calcom";
import { readDoc } from "@/lib/content";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/locale";
import { stripeConfigured } from "@/lib/stripe";
import { VISIT_PRODUCT_SLUG, visitIsUnlocked } from "@/lib/visit-unlock";

export function VisitBookingFallbackShell({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <VisitBookingFallback
      locale={locale}
      copy={{
        priceLabel: t.visita.priceLabel,
        cta: t.casa.cta,
        payLocked: t.visita.payLocked,
      }}
    />
  );
}

async function VisitBookingInner({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: Promise<{ checkout?: string; session_id?: string }>;
}) {
  const query = await searchParams;
  const t = getDictionary(locale);
  const product = readDoc("visita", VISIT_PRODUCT_SLUG, locale);
  const unlocked = await visitIsUnlocked();

  return (
    <VisitBookingClient
      locale={locale}
      price={product?.frontmatter.precio_mxn}
      productTitle={product?.frontmatter.title ?? t.visita.book}
      productMedium={product?.frontmatter.medium}
      unlocked={unlocked}
      checkout={query.checkout}
      embed={calEmbedUrl()}
      placeholder={calEmbedIsPlaceholder()}
      stripeOk={stripeConfigured()}
      copy={{
        priceLabel: t.visita.priceLabel,
        peopleLabel: t.visita.peopleLabel,
        totalLabel: t.visita.totalLabel,
        stepPeople: t.visita.stepPeople,
        stepSchedule: t.visita.stepSchedule,
        book: t.visita.book,
        bookLead: t.visita.bookLead,
        cta: t.casa.cta,
        payCta: t.visita.payCta,
        payLocked: t.visita.payLocked,
        unlocked: t.visita.unlocked,
        cancelled: t.visita.cancelled,
        unpaid: t.visita.unpaid,
        stripeMissing: t.visita.stripeMissing,
        embedMissing: t.visita.embedMissing,
        whatsapp: t.visita.whatsapp,
        tcLabel: t.visita.tcLabel,
        tcWarn: t.visita.tcWarn,
      }}
    />
  );
}

export function VisitBookingSection({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: Promise<{ checkout?: string; session_id?: string }>;
}) {
  return (
    <Suspense fallback={<VisitBookingFallbackShell locale={locale} />}>
      <VisitBookingInner locale={locale} searchParams={searchParams} />
    </Suspense>
  );
}
