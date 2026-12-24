import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Marcellus } from "next/font/google";
import type { ReactNode } from "react";
import { ContactFab } from "@/components/ContactFab";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site, siteUrl } from "@/data/site";
import "./globals.css";

const display = Marcellus({ subsets: ["latin"], weight: "400", variable: "--font-marcellus" });
const body = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Martin’s Exquizite Granite | Granite, marble and engineered stone, South Africa",
    template: "%s | Martin’s Exquizite Granite",
  },
  description: site.description,
  openGraph: { siteName: site.name, locale: "en_ZA", type: "website" },
  twitter: { card: "summary_large_image" },
};

// Refreshes the copyright year without a new deployment.
export const revalidate = 86400;

export const viewport: Viewport = { themeColor: "#0d3a48" };

const structuredData = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: site.name,
  description: site.description,
  url: siteUrl,
  logo: `${siteUrl}/icon.png`,
  image: `${siteUrl}/opengraph-image.jpg`,
  telephone: site.phones.map((phone) => phone.label),
  email: site.email,
  vatID: site.vat,
  areaServed: "South Africa",
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.street}, ${site.address.suburb}`,
    addressLocality: site.address.city,
    addressCountry: "ZA",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-ZA" className={`${display.variable} ${body.variable}`} data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} style={{ outline: "none" }}>
          {children}
        </main>
        <Footer />
        <ContactFab />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </body>
    </html>
  );
}
