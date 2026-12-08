import { provinceFor } from "./location-facts";
import { locationName, PHONE_DISPLAY, serviceBaseSlug, type SeoPage } from "./pages";
import { serviceLabelFromSlug } from "./service-labels";
import { serviceBriefs } from "./spill-services";

export type FaqItem = { q: string; a: string };
export type ContentSection = { h2: string; paragraphs: string[] };

function briefFor(page: SeoPage) {
  const brief = serviceBriefs[serviceBaseSlug(page.slug)];
  if (!brief) throw new Error(`Missing service copy for ${page.slug}`);
  return brief;
}

export function h1For(page: SeoPage) {
  return `${serviceLabelFromSlug(page.slug)} in ${locationName(page)}`;
}

export function heroLeadFor(page: SeoPage) {
  return briefFor(page).lead;
}

export function introFor(page: SeoPage) {
  const place = locationName(page);
  const service = serviceLabelFromSlug(page.slug).toLowerCase();
  return `For ${service} in ${place}, call ${PHONE_DISPLAY} from a safe location. Give the site address and a callback number so dispatch can confirm who can assess the request. If anyone is in immediate danger, call 911 first.`;
}

export function sectionsFor(page: SeoPage): ContentSection[] {
  const brief = briefFor(page);
  const place = locationName(page);
  const province = provinceFor(page.area);
  const reporting = province
    ? `For an incident in ${place}, use the environmental emergency reporting contact listed for ${province}. Record any reference the authority gives you.`
    : "Use the environmental emergency reporting contact for the province or territory where the incident occurred. Record any reference the authority gives you.";
  return [
    { h2: "Information for the first call", paragraphs: [brief.records] },
    { h2: `Arranging a site assessment in ${place}`, paragraphs: [
      "Give the street address or a known access point. At a shared property, identify the tenant, building or yard where the incident occurred. A safe meeting point and a contact who can authorize entry help the coordinator confirm access.",
      "Ask the coordinator to confirm availability, the proposed scope and any pricing or authorization required before a visit. Keep the reference number for updates if conditions change.",
    ] },
    { h2: "Incident records and reporting", paragraphs: [
      reporting,
      "Record what is known and when it was observed. Identify estimates as estimates. If an authority, insurer or environmental consultant has already opened a file, give the coordinator the reference and the responsible contact.",
    ] },
  ];
}

export function faqsFor(page: SeoPage): FaqItem[] {
  const brief = briefFor(page);
  return [
    { q: brief.question, a: brief.answer },
    { q: "Must I take a photograph before calling?", a: "No. Call from a safe location. Existing photographs may help later. Do not return to the spill to take one." },
    { q: `How do I confirm availability in ${locationName(page)}?`, a: `Call ${PHONE_DISPLAY} with the incident location and service needed. Dispatch can confirm the available response and next steps for that site.` },
  ];
}

export function faqHeadingFor(page: SeoPage) {
  return `Questions about ${serviceLabelFromSlug(page.slug).toLowerCase()}`;
}

export function breadcrumbLabels(page: SeoPage) {
  const city = page.kind === "city";
  return { hub: city ? "Cities" : "Services", hubPath: city ? "/locations" : "/services", parent: city ? locationName(page) : null, current: h1For(page) };
}
