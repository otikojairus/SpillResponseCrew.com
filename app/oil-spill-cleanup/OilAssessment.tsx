import { PHONE_DISPLAY, PHONE_E164, SITE_NAME } from "@/lib/pages";
import { englishPath, frenchPath, oilCopy, oilSchema } from "./oil";
export function OilAssessment({ locale }: { locale: keyof typeof oilCopy }) {
  const copy = oilCopy[locale];
  const english = locale === "en-CA";
  const otherLocale = english ? "fr-CA" : "en-CA";
  const schema = oilSchema(locale, SITE_NAME, PHONE_E164);
  return <main lang={locale} className="oil-assessment">
    <link rel="stylesheet" href="/oil-spill-cleanup/pair.css" precedence="oil-pair" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <header className="oil-bar"><span>{SITE_NAME}</span>
      <a href={english ? frenchPath : englishPath} hrefLang={otherLocale} lang={otherLocale}>{copy.link}</a>
    </header>
    <section className="oil-intro">
      <div><h1>{copy.title}</h1><p>{copy.description}</p>
        <a href={`tel:${PHONE_E164}`} className="oil-cta">{copy.action} · {PHONE_DISPLAY}</a></div>
      <img src="/images/spill-hero-home.webp" width="750" height="500" alt={copy.alt} />
    </section>
    <article><h2>{copy.observations}</h2><p>{copy.detail}</p><p>{copy.records}</p>
      <h2>{copy.question}</h2><p>{copy.answer}</p><p>{copy.dispatch}</p>
      <a href={`tel:${PHONE_E164}`}>{copy.action} · {PHONE_DISPLAY}</a></article>
  </main>;
}
