import type { Metadata } from "next";
import { OilAssessment } from "./OilAssessment";
import { englishUrl, frenchUrl, oilCopy } from "./oil";

const content = oilCopy["en-CA"];
export const metadata: Metadata = {
  title: content.title, description: content.description,
  alternates: { canonical: englishUrl, languages: { "en-CA": englishUrl, "fr-CA": frenchUrl } },
  openGraph: { title: content.title, description: content.description, url: englishUrl, locale: "en_CA", type: "website" },
};
export default function OilCleanup() { return <OilAssessment locale="en-CA" />; }
