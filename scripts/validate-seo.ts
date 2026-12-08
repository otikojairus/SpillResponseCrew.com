#!/usr/bin/env npx tsx
/**
 * Automated checks for programmatic SEO standards (uniqueness, linking, on-page, technical).
 * Manual pre-launch: Rich Results Test, PageSpeed ≥70 mobile per template, touch-target audit.
 */
import { heroLeadFor } from "../lib/page-copy";
import { serviceBriefs } from "../lib/spill-services";
import { frenchServices } from "../lib/french-services";
import { provinceFor } from "../lib/location-facts";
import { getPhoto, imageForServiceSlug, type ImageKey } from "../lib/images";
import { faqsFor, h1For, introFor, internalLinksFor, isCityPageSlug, pageSeoMeta, sectionsFor } from "../lib/seo-content";
import { CITY_PAGES, PAGES, PILLAR_SLUG, type SeoPage, serviceBaseSlug } from "../lib/pages";

const FORBIDDEN_ANCHORS = [/click here/i, /read more/i, /learn more/i];
const IMAGE_KEYS: ImageKey[] = [
  "hero-home",
  "hero-service",
  "hero-local",
  "emergency-spill",
  "hazardous-waste",
  "oil-spill",
  "industrial-chemical",
  "hazmat-waste",
  "soil-remediation",
  "fuel-spill",
  "industrial-spill",
  "chemical-spill",
  "environmental",
  "mercury-spill",
  "hydraulic-oil",
  "gasoline-spill",
  "diesel-spill",
];

function metroHubSlug(area: string) {
  return CITY_PAGES.find((p) => p.area === area && p.slug.startsWith(`${PILLAR_SLUG}-`))?.slug;
}

const errors: string[] = [];
const h1Set = new Set<string>();
const introHashes = new Map<string, string>();

const foreignTemplate = /sharp shards?|board[ -]?up|break[ -]?in|rated sheets?|hanging spill|spilll|storefront glass|load rating|permanent spill|code-compliant replacement|search demand|monthly lookups/i;

const inbound = new Map<string, number>();
for (const p of PAGES) inbound.set(p.slug, 0);

function markLink(from: string, to: string) {
  if (from !== to) inbound.set(to, (inbound.get(to) ?? 0) + 1);
}

for (const page of PAGES) {
  for (const link of internalLinksFor(page)) {
    markLink(page.slug, link.href.replace(/^\//, ""));
  }
}
markLink("home", "services");
for (const p of PAGES.filter((p) => p.kind === "national")) markLink("services", p.slug);
markLink("home", "locations");
for (const p of PAGES.filter((p) => p.kind === "city")) markLink("locations", p.slug);
markLink("home", PILLAR_SLUG);

function cityLinksForService(page: SeoPage, base: string) {
  return internalLinksFor(page).filter((l) => {
    const slug = l.href.replace(/^\//, "");
    return isCityPageSlug(slug) && serviceBaseSlug(slug) === base;
  });
}

function isEmergencyStyleNational(page: SeoPage) {
  if (page.kind !== "national") return false;
  const base = serviceBaseSlug(page.slug);
  return (
    base.includes("emergency") ||
    base.includes("hazmat") ||
    base.includes("fuel") ||
    base.includes("industrial")
  );
}

for (const page of PAGES) {
  const h1 = h1For(page);
  const intro = introFor(page);
  const faqs = faqsFor(page);
  const { title, description } = pageSeoMeta(page);

  if (h1Set.has(h1)) errors.push(`Duplicate H1: ${page.slug} -> ${h1}`);
  h1Set.add(h1);

  const introHash = intro.replace(/\s+/g, " ").trim();
  const prior = introHashes.get(introHash);
  if (prior) errors.push(`Duplicate intro: ${page.slug} matches ${prior}`);
  introHashes.set(introHash, page.slug);

  const sections = sectionsFor(page);
  const parts = [h1, title, description, intro, heroLeadFor(page), ...sections.flatMap(s => [s.h2, ...s.paragraphs]), ...faqs.flatMap(f => [f.q, f.a])];
  if (parts.some(part => !part.trim() || foreignTemplate.test(part))) errors.push(`Empty or off-service copy: ${page.slug}`);
  if (!serviceBriefs[serviceBaseSlug(page.slug)]) errors.push(`No service-specific brief: ${page.slug}`);
  if (faqs.length < 3 || sections.length < 3) errors.push(`Incomplete service information: ${page.slug}`);
  if (title.length < 20 || title.length > 65 || description.length < 75 || description.length > 200) errors.push(`Metadata length: ${page.slug}`);
  const paragraphs = sections.flatMap(s => s.paragraphs);
  if (new Set(paragraphs).size !== paragraphs.length) errors.push(`Repeated paragraph: ${page.slug}`);

  if ((inbound.get(page.slug) ?? 0) < 1) errors.push(`Orphan (no internal inlinks counted): ${page.slug}`);

  if (page.kind === "city") {
    const province = provinceFor(page.area);
    if (!province || !parts.some(part => part.includes(province))) errors.push(`Missing local reporting jurisdiction: ${page.slug}`);
    const hubSlug = metroHubSlug(page.area);
    const hasParent =
      internalLinksFor(page).some((l) => l.href === `/${PILLAR_SLUG}`) ||
      (hubSlug ? internalLinksFor(page).some((l) => l.href === `/${hubSlug}`) : false);
    if (!hasParent) {
      errors.push(`City page missing parent link (pillar or metro hub): ${page.slug}`);
    }
  }

  if (page.kind === "national") {
    const base = serviceBaseSlug(page.slug);
    const expectedCities = CITY_PAGES.filter((p) => serviceBaseSlug(p.slug) === base).length;
    const cityLinks = cityLinksForService(page, base).length;
    if (cityLinks < expectedCities) {
      errors.push(`National service must link all city pages (${cityLinks}/${expectedCities}): ${page.slug}`);
    }
    if (page.slug !== PILLAR_SLUG) {
      const hasPillar = internalLinksFor(page).some((l) => l.href === `/${PILLAR_SLUG}`);
      if (!hasPillar) errors.push(`National page missing pillar link: ${page.slug}`);
    }
    if (isEmergencyStyleNational(page) && page.slug !== PILLAR_SLUG) {
      const metroExtras = cityLinksForService(page, base).length;
      if (metroExtras < 2) {
        errors.push(`Emergency-style national needs city coverage: ${page.slug}`);
      }
    }
  }

  for (const link of internalLinksFor(page)) {
    if (FORBIDDEN_ANCHORS.some((re) => re.test(link.anchor))) {
      errors.push(`Weak anchor on ${page.slug}: "${link.anchor}"`);
    }
    if (link.anchor.trim().length < 8) {
      errors.push(`Anchor too short on ${page.slug}: "${link.anchor}"`);
    }
  }
}

for (const key of IMAGE_KEYS) {
  const photo = getPhoto(key);
  if (!photo.alt.trim()) errors.push(`Missing image alt: ${key}`);
}

// Keep visually reviewed images on the service families with confirmed mismatches.
const reviewedImages: Record<string, string> = {
  "gasoline-spill-cleanup": "/images/spill-hero-local.webp",
  "oil-spill-cleanup": "/images/spill-hero-home.webp",
  "contaminated-soil-removal": "/images/spill-soil-remediation.webp",
};
for (const page of PAGES) {
  const expected = reviewedImages[serviceBaseSlug(page.slug)];
  if (expected && getPhoto(imageForServiceSlug(page.slug)).src !== expected) {
    errors.push("Unexpected photo for " + page.slug);
  }
}

for (const service of frenchServices) {
  if (!PAGES.some(p => p.slug === service.english && p.kind === "national")) errors.push(`Missing English counterpart: ${service.slug}`);
  if (Object.values(service).some(value => !value.trim() || foreignTemplate.test(value))) errors.push(`Incomplete French brief: ${service.slug}`);
}
if (new Set(frenchServices.map(s => s.slug)).size !== frenchServices.length) errors.push("Duplicate French route");

if (errors.length) {
  console.error(`SEO validation failed (${errors.length} issues):\n`);
  for (const e of errors.slice(0, 50)) console.error(" -", e);
  if (errors.length > 50) console.error(` ... and ${errors.length - 50} more`);
  process.exit(1);
}

console.log(`OK: ${PAGES.length} pages passed SEO validation.`);
