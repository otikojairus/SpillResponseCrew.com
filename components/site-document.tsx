import type { Metadata } from "next";
import { Manrope, Unbounded } from "next/font/google";
import { SiteFooter, SiteHeader, StickyMobileCta } from "@/components/site-chrome";
import { absoluteUrl, SITE_NAME } from "@/lib/pages";
import { frenchServices } from "@/lib/french-services";
import { PHONE_DISPLAY, PHONE_E164 } from "@/lib/pages";
import "@/app/globals.css";

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const display = Unbounded({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const englishMetadata: Metadata = {
  metadataBase: new URL(absoluteUrl()),
  title: { default: "Canada Spill Cleanup | 24/7 Response", template: "%s" },
  description: "24/7 spill cleanup, hazmat response, and soil remediation across Canada. Call for emergency dispatch.",
  openGraph: {
    type: "website",
    locale: "en_CA",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: "National spill cleanup with metro dispatch across Canada.",
  },
};

export function SiteDocument({ children, locale }: Readonly<{ children: React.ReactNode; locale: "en-CA" | "fr-CA" }>) {
  return (
    <html lang={locale} className={`${body.variable} ${display.variable}`}>
      <head>
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `(function(){var a=document.createElement("script");a.type="text/javascript";a.async=!0;a.defer=!0;a.src=document.location.protocol+"//dist.routingapi.com/jsapi/v1/retreaver.min.js";a.onload=a.onreadystatechange=function(){Retreaver.configure({host:"api.routingapi.com",prefix:"https:"==document.location.protocol?"https":"http"});(new Retreaver.Campaign({campaign_key:"58e722a70a3eaff47762b16453d29a2f"})).auto_replace_numbers()};(document.getElementsByTagName("head")[0]||document.getElementsByTagName("body")[0]).appendChild(a)})();`,
          }}
        />
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-5W5M69VG" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());`,
          }}
        />
      </head>
      <body>
        <div className="site-shell">
          {locale === "en-CA" ? <SiteHeader /> : <header className="site-header"><div className="wrap"><p>{SITE_NAME}</p><nav aria-label="Services en français">{frenchServices.map(s => <p key={s.slug}><a href={`/fr/${s.slug}`}>{s.name}</a></p>)}</nav></div></header>}
          {children}
          {locale === "en-CA" ? <SiteFooter /> : <footer className="site-footer"><div className="wrap"><a href={`tel:${PHONE_E164}`}>Coordination des services · {PHONE_DISPLAY}</a></div></footer>}
        </div>
        {locale === "en-CA" ? <StickyMobileCta /> : <div className="mobile-dial"><a href={`tel:${PHONE_E164}`}>Appeler au {PHONE_DISPLAY}</a></div>}
      </body>
    </html>
  );
}
