import Link from "next/link";
import { notFound } from "next/navigation";
import { BrandShell } from "@/components/brand-shell";
import { MediaFrame } from "@/components/media-frame";
import { MdxBody } from "@/components/mdx-body";
import { ObraCategoryPage } from "@/components/obra-category-page";
import { isObraCategory } from "@/lib/design/categories";
import { listSlugs, readDoc } from "@/lib/content";
import { getDictionary } from "@/lib/i18n";
import { locales, parseLocale, publicPath } from "@/lib/locale";
import { OBRA_CATEGORIES } from "@/lib/design/categories";

export function generateStaticParams() {
  const workParams = locales.flatMap((locale) =>
    listSlugs("obra").map((slug) => ({ locale, slug })),
  );
  const categoryParams = locales.flatMap((locale) =>
    OBRA_CATEGORIES.map((slug) => ({ locale, slug })),
  );
  return [...categoryParams, ...workParams];
}

export default async function ObraSlugPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  const locale = parseLocale(raw);

  if (isObraCategory(slug)) {
    return <ObraCategoryPage locale={locale} category={slug} />;
  }

  const work = readDoc("obra", slug, locale);
  if (!work) notFound();
  const t = getDictionary(locale);
  const cat = work.frontmatter.categoria as
    | keyof typeof t.obra.categories
    | undefined;

  return (
    <BrandShell locale={locale} path={`/obra/${slug}`} active="obra">
      <div className="ce-crumb">
        {locale === "en" ? "Home" : "Inicio"} &nbsp;·&nbsp;{" "}
        <Link href={publicPath(locale, "/")}>{t.nav.obra}</Link>
        {cat ? (
          <>
            {" "}
            &nbsp;·&nbsp;{" "}
            <Link href={publicPath(locale, `/obra/${cat}`)}>
              {t.obra.categories[cat]}
            </Link>
          </>
        ) : null}{" "}
        &nbsp;·&nbsp; <b>{work.frontmatter.title}</b>
      </div>
      <div
        className="r-sec"
        style={{
          display: "grid",
          gap: 40,
          gridTemplateColumns: "minmax(0,1.1fr) minmax(0,0.9fr)",
          alignItems: "start",
        }}
      >
        {work.frontmatter.imagen ? (
          <MediaFrame
            src={work.frontmatter.imagen}
            alt={work.frontmatter.title}
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="w-full"
          />
        ) : null}
        <div>
          <p
            style={{
              font: "500 13px/1 Jost,sans-serif",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "var(--brick)",
            }}
          >
            {cat ? t.obra.categories[cat] : work.frontmatter.categoria}
          </p>
          <h1
            style={{
              marginTop: 12,
              font: "400 44px/1.05 Spectral,serif",
            }}
          >
            {work.frontmatter.title}
          </h1>
          <p style={{ marginTop: 12, color: "rgba(33,29,25,.74)", fontSize: 14 }}>
            {[work.frontmatter.year, work.frontmatter.medium]
              .filter(Boolean)
              .join(" · ")}
          </p>
          <div className="prose-casa" style={{ marginTop: 28 }}>
            <MdxBody source={work.body} />
          </div>
          <p style={{ marginTop: 36, fontSize: 14 }}>
            {t.obra.inquire}:{" "}
            <a
              className="underline underline-offset-4"
              href="mailto:estudio@cauduro.com"
            >
              estudio@cauduro.com
            </a>
          </p>
        </div>
      </div>
    </BrandShell>
  );
}
