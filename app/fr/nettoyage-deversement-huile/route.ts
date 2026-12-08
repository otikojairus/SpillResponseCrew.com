import { SITE_NAME, PHONE_DISPLAY, PHONE_E164 } from "@/lib/pages";
import { englishPath, englishUrl, frenchUrl, oilCopy, oilSchema } from "@/app/oil-spill-cleanup/oil";

export const dynamic = "force-static";

// This exact route owns its French document, including its language and head.
// Native links allow language switching without changing the shared English layout.
function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]!);
}

export function GET() {
  const copy = oilCopy["fr-CA"];
  const phone = escapeHtml(PHONE_E164);
  const cta = `${escapeHtml(copy.action)} · ${escapeHtml(PHONE_DISPLAY)}`;
  const json = JSON.stringify(oilSchema("fr-CA", SITE_NAME, PHONE_E164)).replace(/</g, "\\u003c");
  const title = escapeHtml(copy.title);
  const description = escapeHtml(copy.description);
  const en = escapeHtml(englishUrl);
  const fr = escapeHtml(frenchUrl);
  return new Response(`<!doctype html><html lang="fr-CA"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title><meta name="description" content="${description}">
<link rel="canonical" href="${fr}"><link rel="alternate" hreflang="en-CA" href="${en}"><link rel="alternate" hreflang="fr-CA" href="${fr}">
<meta property="og:type" content="website"><meta property="og:locale" content="fr_CA">
<meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:url" content="${fr}">
<link rel="stylesheet" href="/oil-spill-cleanup/pair.css">
<script>(function(){var a=document.createElement("script");a.type="text/javascript";a.async=!0;a.defer=!0;a.src=document.location.protocol+"//dist.routingapi.com/jsapi/v1/retreaver.min.js";a.onload=a.onreadystatechange=function(){Retreaver.configure({host:"api.routingapi.com",prefix:"https:"==document.location.protocol?"https":"http"});(new Retreaver.Campaign({campaign_key:"58e722a70a3eaff47762b16453d29a2f"})).auto_replace_numbers()};(document.getElementsByTagName("head")[0]||document.getElementsByTagName("body")[0]).appendChild(a)})();</script><script async src="https://www.googletagmanager.com/gtm.js?id=GTM-5W5M69VG"></script><script>window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());</script>
</head><body style="margin:0"><main class="oil-assessment" lang="fr-CA"><script type="application/ld+json">${json}</script>
<header class="oil-bar"><span>${escapeHtml(SITE_NAME)}</span><a href="${englishPath}" hreflang="en-CA" lang="en-CA">English</a></header>
<section class="oil-intro"><div><h1>${title}</h1><p>${description}</p><a href="tel:${phone}" class="oil-cta">${cta}</a></div>
<img src="/images/spill-hero-home.webp" width="750" height="500" alt="${escapeHtml(copy.alt)}"></section>
<article><h2>${escapeHtml(copy.observations)}</h2><p>${escapeHtml(copy.detail)}</p><p>${escapeHtml(copy.records)}</p>
<h2>${escapeHtml(copy.question)}</h2><p>${escapeHtml(copy.answer)}</p><p>${escapeHtml(copy.dispatch)}</p><a href="tel:${phone}">${cta}</a></article>
</main></body></html>`, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
