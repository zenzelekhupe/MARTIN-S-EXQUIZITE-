import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { nav, site } from "@/data/site";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.brand}>
          <Image src="/logo-white.svg" alt={site.name} width={288} height={133} unoptimized />
          <p>{site.description}</p>
        </div>
        <nav aria-label="Quick links">
          <h2>Quick links</h2>
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/quote">Request a quote</Link>
            </li>
          </ul>
        </nav>
        <nav aria-label="Products">
          <h2>Products</h2>
          <ul>
            {products.map((product) => (
              <li key={product.slug}>
                <Link href={`/products#${product.slug}`}>{product.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Services" className={styles.services}>
          <h2>Services</h2>
          <ul>
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/services#${service.slug}`}>{service.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2>Contact</h2>
          <ul>
            {site.phones.map((phone) => (
              <li key={phone.href}>
                <a href={phone.href}>{phone.label}</a>
              </li>
            ))}
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
          </ul>
          <h2 className={styles.second}>Registered office</h2>
          <address>
            {site.address.street}
            <br />
            {site.address.suburb}, {site.address.city}
            <br />
            {site.address.country}
          </address>
        </div>
      </div>
      <div className={`wrap ${styles.legal}`}>
        <p>
          © {new Date().getFullYear()} {site.name}. All Rights Reserved.
        </p>
        <p>Company registration number {site.registration}</p>
        <p>VAT number {site.vat}</p>
        <p>Design by Top Service Solutions</p>
      </div>
    </footer>
  );
}
