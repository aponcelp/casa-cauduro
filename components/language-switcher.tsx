"use client";

import Link from "next/link";
import { trackCta } from "@/lib/analytics";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/locale";
import { publicPath } from "@/lib/locale";

export function LanguageSwitcher({
  locale,
  path,
  brand = false,
}: {
  locale: Locale;
  path: string;
  brand?: boolean;
}) {
  const t = getDictionary(locale);

  if (brand) {
    return (
      <span className="lang">
        <Link
          href={publicPath("es", path)}
          className={locale === "es" ? undefined : "dim"}
          hrefLang="es"
          onClick={() =>
            trackCta("language_switch", {
              locale,
              target_locale: "es",
              href: publicPath("es", path),
            })
          }
        >
          <b>{t.language.es}</b>
        </Link>
        <span className="sep">/</span>
        <Link
          href={publicPath("en", path)}
          className={locale === "en" ? undefined : "dim"}
          hrefLang="en"
          onClick={() =>
            trackCta("language_switch", {
              locale,
              target_locale: "en",
              href: publicPath("en", path),
            })
          }
        >
          {t.language.en}
        </Link>
      </span>
    );
  }

  return (
    <p className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase">
      <Link
        href={publicPath("es", path)}
        className={
          locale === "es"
            ? "text-[#8c3b2a]"
            : "text-[#5c574f] hover:text-[#1a1814]"
        }
        hrefLang="es"
        onClick={() =>
          trackCta("language_switch", {
            locale,
            target_locale: "es",
            href: publicPath("es", path),
          })
        }
      >
        {t.language.es}
      </Link>
      <span aria-hidden>/</span>
      <Link
        href={publicPath("en", path)}
        className={
          locale === "en"
            ? "text-[#8c3b2a]"
            : "text-[#5c574f] hover:text-[#1a1814]"
        }
        hrefLang="en"
        onClick={() =>
          trackCta("language_switch", {
            locale,
            target_locale: "en",
            href: publicPath("en", path),
          })
        }
      >
        {t.language.en}
      </Link>
    </p>
  );
}
