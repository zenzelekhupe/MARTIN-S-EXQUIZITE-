/**
 * Company facts, taken from the 2022 business profile.
 * Change a phone number or address here and it updates everywhere on the site.
 */
export const site = {
  name: "Martin’s Exquizite Granite",
  registration: "2018/011140/07",
  vat: "4770283705",
  description:
    "Martin’s Exquizite Granite fabricates, supplies and installs granite, marble and engineered stone for homes and businesses in South Africa.",
  phones: [
    { label: "+27 83 316 5335", href: "tel:+27833165335" },
    { label: "+27 28 294 3718", href: "tel:+27282943718" },
  ],
  address: {
    street: "72 David Street",
    suburb: "Deboir Park",
    city: "Vereeniging",
    country: "South Africa",
  },
  /** What the map searches for. The suburb is left out because the profile's spelling is not on the map. */
  mapQuery: "72 David Street, Vereeniging, South Africa",
} as const;

export const addressLine = `${site.address.street}, ${site.address.suburb}, ${site.address.city}, ${site.address.country}`;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About us" },
  { href: "/products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Our projects" },
  { href: "/contact", label: "Contact us" },
] as const;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");

/** Null until a WhatsApp number has been confirmed and configured. */
export function whatsappLink(message: string): string | null {
  return whatsappNumber ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}` : null;
}

export function quoteLink(params: { service?: string; material?: string; look?: string }): string {
  const query = new URLSearchParams(
    Object.entries(params).filter((entry): entry is [string, string] => Boolean(entry[1])),
  );
  return `/quote?${query}`;
}
