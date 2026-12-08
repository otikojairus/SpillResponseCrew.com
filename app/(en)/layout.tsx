import { SiteDocument, englishMetadata } from "@/components/site-document";

export const metadata = englishMetadata;

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument locale="en-CA">{children}</SiteDocument>;
}
