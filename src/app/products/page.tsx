import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Cta } from "@/components/Cta";
import { PageHead } from "@/components/PageHead";
import { StoneGallery } from "@/components/StoneGallery";
import { products } from "@/data/products";
import { quoteLink } from "@/data/site";
import { stones } from "@/data/stones";
import styles from "./products.module.css";

export const metadata: Metadata = {
  title: "Granite, marble, quartz and onyx",
  description:
    "Compare natural granite, marble, Caesarstone, engineered quartz, onyx and other stone surfaces, and browse colours and finishes.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHead title="Stone for every surface you live with.">
        <p className="lead">Seven families of stone, what each one is good at, and how it looks. Photographs are illustrative.</p>
        <Link href="#gallery" className="btn" data-variant="outline">
          Browse colours and finishes
        </Link>
      </PageHead>
      <nav aria-label="Stone types" className={styles.jump}>
        <ul className="wrap">
          {products.map((product) => (
            <li key={product.slug}>
              <a href={`#${product.slug}`}>{product.name}</a>
            </li>
          ))}
        </ul>
      </nav>

      {products.map((product, index) => (
        <section key={product.slug} id={product.slug} className={styles.product} aria-labelledby={`${product.slug}-title`}>
          <div className={styles.photo}>
            <Image
              src={product.photo}
              alt={product.photoAlt}
              fill
              sizes="(max-width: 1000px) 100vw, 60vw"
              placeholder="blur"
              preload={index === 0}
            />
          </div>
          <div className={styles.body}>
            <h2 id={`${product.slug}-title`}>{product.name}</h2>
            {product.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <h3>Common applications</h3>
            <p>{product.applications.join(", ")}.</p>
            <h3>Colour and texture</h3>
            <ul className={styles.looks}>
              {stones
                .filter((stone) => stone.products.includes(product.slug))
                .map((stone) => (
                  <li key={stone.id}>
                    <span className={styles.look}>
                      <Image src={stone.image} alt="" fill sizes="220px" />
                    </span>
                    {stone.name}
                  </li>
                ))}
            </ul>
            <Link href={quoteLink({ material: product.name })} className="btn">
              Enquire about {product.slug === "caesarstone" ? product.name : product.name.toLowerCase()}
            </Link>
          </div>
        </section>
      ))}

      <section id="gallery" className="section tone" aria-labelledby="gallery-title">
        <div className="wrap">
          <h2 id="gallery-title" className={styles.galleryTitle}>
            Browse colours and finishes
          </h2>
          <StoneGallery />
        </div>
      </section>
      <Cta />
    </>
  );
}
