import type { SeoPage } from "./pages";
import { SITE_NAME, locationName } from "./pages";

export function trimTitle(title: string, min = 50, max = 60) {
  let t = title.trim();
  if (t.length > max) {
    const cut = t.slice(0, max - 1);
    const lastSpace = cut.lastIndexOf(" ");
    t = (lastSpace > 40 ? cut.slice(0, lastSpace) : cut).trim() + "…";
  }
  if (t.length < min && t.length + 3 <= max) {
    t = `${t} | CA`;
  }
  return t;
}

export function trimDescription(text: string, min = 150, max = 160) {
  let clean = text.replace(/\s+/g, " ").trim();
  const suffix = " Call now for emergency spill response and hazmat cleanup.";
  if (clean.length < min) {
    clean = `${clean}${clean.endsWith(".") ? "" : "."}${suffix}`;
  }
  if (clean.length > max) {
    const cut = clean.slice(0, max - 1);
    const lastSpace = cut.lastIndexOf(" ");
    clean = (lastSpace >= min ? cut.slice(0, lastSpace) : cut).trim() + "…";
  }
  return clean.slice(0, max);
}

function titleCaseKeyword(keyword: string) {
  return keyword.trim().replace(/\b\w/g, (c) => c.toUpperCase());
}

export function metaTitleFor(page: SeoPage) {
  const kw = titleCaseKeyword(page.keyword || page.slug.replace(/-/g, " "));
  const place = locationName(page);
  let title: string;
  if (page.kind === "city") {
    title = `${kw} ${place} | ${SITE_NAME}`;
  } else {
    title = `${kw} Canada | ${SITE_NAME}`;
  }
  return trimTitle(title);
}

export function metaDescriptionFor(page: SeoPage, phone: string) {
  return `Request ${page.keyword.trim()} in ${locationName(page)}. Call ${phone} with the site address and known incident details to confirm availability and the next steps.`;
}

export { SITE_NAME as BRAND };
