import type { Metadata } from "next";
import { SiteDocument } from "@/components/site-document";
import { absoluteUrl, SITE_NAME } from "@/lib/pages";

export const metadata: Metadata = { metadataBase: new URL(absoluteUrl()), openGraph: { locale: "fr_CA", siteName: SITE_NAME } };

export default function FrenchLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument locale="fr-CA">{children}</SiteDocument>;
}
