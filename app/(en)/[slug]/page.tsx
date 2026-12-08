import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { JsonLd } from "@/components/visuals";
import {
  breadcrumbLabels,
  faqHeadingFor,
  faqsFor,
  h1For,
  heroLeadFor,
  internalLinkGroupsFor,
  introFor,
  pageSeoMeta,
  sectionsFor,
} from "@/lib/seo-content";
import { frenchServices, languageAlternates } from "@/lib/french-services";
import { getPhoto, imageForServiceSlug } from "@/lib/images";
import {
  PAGES,
  PHONE_DISPLAY,
  PHONE_E164,
  PILLAR_SLUG,
  SITE_NAME,
  absoluteUrl,
  getPage,
  locationName,
} from "@/lib/pages";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getPage((await params).slug);
  if (!page) return {};
  const { title, description } = pageSeoMeta(page);
  const french = frenchServices.find(s => s.english === page.slug);
  return {
    title,
    description,
    alternates: { canonical: `/${page.slug}`, languages: french ? languageAlternates(page.slug, french.slug) : undefined },
    openGraph: { title, description, url: absoluteUrl(page.slug), type: "website" },
  };
}

export default async function SeoPage({ params }: Props) {
  const page = getPage((await params).slug);
  if (!page) notFound();
  const place = locationName(page);
  const faqs = faqsFor(page);
  const sections = sectionsFor(page);
  const { locations: locationLinks, services: serviceLinks } = internalLinkGroupsFor(page);
  const french = frenchServices.find(s => s.english === page.slug);
  const isPillar = page.slug === PILLAR_SLUG;
  const isLocal = page.kind === "city";
  const isNational = page.kind === "national";
  const fullIntro = introFor(page);
  const crumbs = breadcrumbLabels(page);
  const imageKey = imageForServiceSlug(page.slug);
  const inline = getPhoto(imageKey);

  const breadcrumbSchema = [
    { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl() },
    { "@type": "ListItem", position: 2, name: crumbs.hub, item: absoluteUrl(crumbs.hubPath.replace(/^\//, "")) },
  ];
  if (isLocal) {
    breadcrumbSchema.push({
      "@type": "ListItem",
      position: 3,
      name: crumbs.current,
      item: absoluteUrl(page.slug),
    });
  } else {
    breadcrumbSchema.push({
      "@type": "ListItem",
      position: 3,
      name: crumbs.current,
      item: absoluteUrl(page.slug),
    });
  }

  const schemas: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: h1For(page),
      serviceType: page.keyword || "spill cleanup",
      provider: { "@type": "Organization", name: SITE_NAME, telephone: PHONE_E164, url: absoluteUrl() },
      areaServed: page.area,
      url: absoluteUrl(page.slug),
      description: fullIntro,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbSchema,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ];

  if (isLocal) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: SITE_NAME,
      telephone: PHONE_E164,
      url: absoluteUrl(page.slug),
      areaServed: { "@type": "City", name: place },
      description: fullIntro,
    });
  }

  const kicker = isLocal ? place : page.area.replace(" (National)", "");

  return (
    <main>
      <JsonLd data={schemas} />
      <nav className="breadcrumb wrap" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true"> / </span>
        <Link href={crumbs.hubPath}>{crumbs.hub}</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">{crumbs.current}</span>
      </nav>

      {french && <p className="wrap"><a lang="fr-CA" hrefLang="fr-CA" href={`/fr/${french.slug}`}>Français</a></p>}
      <PageHero
        slug={page.slug}
        kicker={kicker}
        title={h1For(page)}
        lead={<p>{heroLeadFor(page)}</p>}
        ctaLabel="Call now"
        imageKey={isLocal ? "hero-local" : imageKey}
        secondaryHref={isPillar ? "/services" : isLocal ? "/locations" : `/${PILLAR_SLUG}`}
        secondaryLabel={isPillar ? "All services" : isLocal ? "More cities" : "Emergency line"}
      />

      <div className="wrap article-layout">
        <article className="article-body">
          <p className="intro-line">{fullIntro}</p>

          <figure>
            <div className="inline-photo">
              <Image
                src={inline.src}
                alt={inline.alt}
                fill
                sizes="(max-width: 900px) 100vw, 720px"
                loading="lazy"
              />
            </div>
            <figcaption className="figure-caption">
              {inline.caption}
              <span className="figure-credit"> ({inline.credit})</span>
            </figcaption>
          </figure>

          {sections.map((section) => (
            <section key={section.h2} className="content-section">
              <h2>{section.h2}</h2>
              {section.paragraphs.map((para) => (
                <p key={para.slice(0, 48)}>{para}</p>
              ))}
            </section>
          ))}

          <p><a href="https://www.canada.ca/en/environment-climate-change/services/environmental-emergencies-program/report-emergency.html">Find the environmental emergency reporting contact for your province or territory</a></p>
          {locationLinks.length > 0 && (
            <section className="content-section">
              <h2 className="section-title">
                <span className="section-title__mark" aria-hidden="true" />
                {isLocal ? "Other cities" : "Locations"}
              </h2>
              <ul className="city-grid city-grid--inline">
                {locationLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.anchor}</Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {serviceLinks.length > 0 && (
            <section className="content-section">
              <h2 className="section-title">
                <span className="section-title__mark" aria-hidden="true" />
                {isLocal ? `More help in ${place}` : "Related services"}
              </h2>
              <ul className="link-row">
                {serviceLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.anchor}</Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="faq-block" aria-labelledby="faq-heading">
            <h2 id="faq-heading" className="section-title">
              <span className="section-title__mark" aria-hidden="true" />
              {faqHeadingFor(page)}
            </h2>
            <div className="faq-stack">
              {faqs.map((faq, i) => (
                <div className="faq-item" key={faq.q}>
                  <span className="faq-item__num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{faq.q}</h3>
                    <p>{faq.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </article>

        <aside className="side-panel">
          <h2>Call dispatch</h2>
          <p>
            Call from a safe location with the site address, a callback number and any incident details already available.
          </p>
          <a className="btn btn-beacon btn-block" href={`tel:${PHONE_E164}`}>
            <span className="btn-label">Call</span>
            <span className="btn-value">{PHONE_DISPLAY}</span>
          </a>
        </aside>
      </div>
    </main>
  );
}
