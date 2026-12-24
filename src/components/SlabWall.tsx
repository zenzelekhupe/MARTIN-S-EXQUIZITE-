"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { products } from "@/data/products";
import styles from "./SlabWall.module.css";

/**
 * The products as upright slabs in a stone yard. Pulling one out shows the raw surface
 * become a finished room. On small screens every product is simply listed open.
 */
export function SlabWall() {
  const [open, setOpen] = useState(0);
  return (
    <ul className={styles.wall}>
      {products.map((product, index) => (
        <li
          key={product.slug}
          className={styles.slab}
          data-open={index === open}
          onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(index)}
        >
          <div className={styles.media}>
            <Image src={product.slab} alt="" fill sizes="(max-width: 1000px) 1px, 60vw" quality={60} className={styles.raw} />
            <Image src={product.photo} alt={product.photoAlt} fill sizes="(max-width: 1000px) 100vw, 60vw" className={styles.photo} />
          </div>
          <button type="button" className={styles.tab} aria-expanded={index === open} onClick={() => setOpen(index)}>
            <span>{product.name}</span>
          </button>
          <div className={styles.panel}>
            <h3>{product.name}</h3>
            <p>{product.summary}</p>
            <p className={styles.uses}>
              <span className="sr-only">Applications: </span>
              {product.applications.join(", ")}
            </p>
            <Link href={`/products#${product.slug}`} className="btn" data-variant="light">
              View more<span className="sr-only"> about {product.name}</span>
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}
