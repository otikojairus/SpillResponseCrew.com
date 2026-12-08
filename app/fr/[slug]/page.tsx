import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/visuals";
import { frenchServices, languageAlternates } from "@/lib/french-services";
import { getPhoto, imageForServiceSlug } from "@/lib/images";
import { absoluteUrl, PHONE_DISPLAY, PHONE_E164, SITE_NAME } from "@/lib/pages";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return frenchServices.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = frenchServices.find(s => s.slug === slug);
  if (!service) return {};
  const title = `${service.name} au Canada`;
  const url = absoluteUrl(`fr/${slug}`);
  return { title, description: service.description, alternates: { canonical: url, languages: languageAlternates(service.english, slug) },
    openGraph: { title, description: service.description, url, locale: "fr_CA", type: "website", siteName: SITE_NAME } };
}

export default async function FrenchService({ params }: Props) {
  const { slug } = await params;
  const s = frenchServices.find(service => service.slug === slug);
  if (!s) notFound();
  const faqs = [
    { q: s.question, a: s.answer },
    { q: "Dois-je prendre une photo avant de téléphoner?", a: "Non. Appelez depuis un endroit sûr. Ne retournez pas sur les lieux pour prendre une photo." },
    { q: "Comment faire confirmer la disponibilité?", a: `Appelez au ${PHONE_DISPLAY} avec l’adresse et le type de service demandé. La coordination vous précisera les possibilités et les prochaines étapes.` },
  ];
  const url = absoluteUrl(`fr/${slug}`);
  const image = getPhoto(imageForServiceSlug(s.english));
  return <main className="wrap article-layout">
    <JsonLd data={[
      { "@context": "https://schema.org", "@type": "Service", name: s.name, description: s.description, url, areaServed: "Canada", provider: { "@type": "Organization", name: SITE_NAME, telephone: PHONE_E164 } },
      { "@context": "https://schema.org", "@type": "FAQPage", inLanguage: "fr-CA", mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ]} />
    <article className="article-body">
      <p><a href={`/${s.english}`} hrefLang="en-CA" lang="en-CA">English</a></p>
      <h1>{s.name}</h1><p>{s.description}</p>
      <p>Si une personne est en danger immédiat, appelez d’abord le 911. Pour demander une évaluation, téléphonez depuis un endroit sûr.</p>
      <a href={`tel:${PHONE_E164}`} className="btn btn-beacon">Appeler au {PHONE_DISPLAY}</a>
      <figure><div className="inline-photo"><Image src={image.src} alt={s.imageAlt} fill sizes="(max-width: 900px) 100vw, 720px" /></div></figure>
      <h2>Renseignements à transmettre</h2><p>{s.observations}</p><p>{s.records}</p>
      <h2>Accès au site et suivi</h2><p>Donnez l’adresse et le nom de la personne qui peut autoriser l’accès. Avant un déplacement, demandez la confirmation de la disponibilité, des travaux proposés et des frais applicables.</p>
      <FaqSection title="Questions fréquentes" items={faqs} />
      <nav aria-label="Services connexes">{frenchServices.filter(other => other.slug !== slug).map(other =>
        <p key={other.slug}><Link href={`/fr/${other.slug}`}>{other.name}</Link></p>)}</nav>
    </article>
  </main>;
}
