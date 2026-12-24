import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageHead } from "@/components/PageHead";
import { addressLine, site, whatsappLink } from "@/data/site";
import { canDeliverEnquiries } from "@/lib/mail";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact us",
  description: `Call Martin’s Exquizite Granite on ${site.phones[0].label} or ${site.phones[1].label}. Registered office: ${addressLine}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const whatsapp = whatsappLink("Hello, I would like to enquire about stone for a project.");
  const map = encodeURIComponent(site.map.query);
  return (
    <>
      <PageHead title="Contact us">
        <p className="lead">Call us, email us, send a message, or go straight to a quotation if you already have sizes.</p>
        <Link href="/quote" className="btn" data-variant="outline">
          Request a quote
        </Link>
      </PageHead>
      <div className={`wrap ${styles.layout}`}>
        <div className={styles.details}>
          <div>
            <h2>Telephone</h2>
            {site.phones.map((phone) => (
              <p key={phone.href}>
                <a className={styles.phone} href={phone.href}>
                  {phone.label}
                </a>
              </p>
            ))}
            <a className={`btn ${styles.whatsapp}`} href={whatsapp} target="_blank" rel="noopener">
              <WhatsappLogoIcon size={22} aria-hidden /> WhatsApp us
            </a>
          </div>
          <div>
            <h2>Email</h2>
            <p>
              <a className="link" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </p>
          </div>
          <div>
            <h2>Registered office</h2>
            <address>
              {site.address.street}
              <br />
              {site.address.suburb}, {site.address.city}
              <br />
              {site.address.country}
            </address>
          </div>
          <div>
            <h2>Business registration</h2>
            <p>Company registration number {site.registration}</p>
            <p>VAT number {site.vat}</p>
          </div>
        </div>
        <section aria-labelledby="message-title">
          <h2 id="message-title" className={styles.formTitle}>
            Send a message
          </h2>
          <EnquiryForm kind="contact" enabled={canDeliverEnquiries()} />
        </section>
      </div>
      <section className={styles.map} aria-label="Map">
        <iframe
          title={`Map showing ${site.map.exact ? addressLine : site.address.city}`}
          src={`https://www.google.com/maps?q=${map}&z=${site.map.zoom}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
        <p className="wrap">
          {!site.map.exact && "This map shows the town. Please call us for directions before you visit. "}
          <a className="link" href={`https://www.google.com/maps/search/?api=1&query=${map}`} target="_blank" rel="noopener">
            Open in Google Maps
          </a>
        </p>
      </section>
    </>
  );
}
