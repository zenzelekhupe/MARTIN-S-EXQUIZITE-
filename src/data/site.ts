/**
 * Company facts, taken from the 2022 business profile and later corrections from the company.
 * Change a phone number, email or address here and it updates everywhere on the site.
 */
export const site = {
  name: "Martin’s Exquizite Granite",
  registration: "2018/011140/07",
  vat: "4770283705",
  description:
    "Martin’s Exquizite Granite fabricates, supplies and installs granite, marble and engineered stone for homes and businesses in South Africa.",
  phones: [
    { label: "+27 83 316 5335", href: "tel:+27833165335" },
    { label: "+27 82 294 3718", href: "tel:+27822943718" },
  ],
  /** Shown on the site, and where the forms are delivered unless ENQUIRY_TO_EMAIL says otherwise. */
  email: "info@martinsexquizite.co.za",
  /** WhatsApp number in international format, digits only. */
  whatsapp: "27833165335",
  address: {
    street: "72 David Street",
    suburb: "Deboir Park",
    city: "Vereeniging",
    country: "South Africa",
  },
  /**
   * What the map shows. Google cannot place the street address (it lands in Vanderbijlpark), so this is the town.
   * Once the location is confirmed, put its coordinates in `query`, set `zoom` to 16 and `exact` to true.
   */
  map: { query: "Vereeniging, South Africa", zoom: 12, exact: false as boolean },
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

export function whatsappLink(message: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function quoteLink(params: { service?: string; material?: string; look?: string }): string {
  const query = new URLSearchParams(
    Object.entries(params).filter((entry): entry is [string, string] => Boolean(entry[1])),
  );
  return `/quote?${query}`;
}
