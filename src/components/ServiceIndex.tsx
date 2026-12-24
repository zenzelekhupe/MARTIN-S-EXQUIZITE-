"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { services } from "@/data/services";
import styles from "./ServiceIndex.module.css";

/** A list of services beside one photograph that follows the pointer or keyboard focus. */
export function ServiceIndex() {
  const [active, setActive] = useState(0);
  // Photographs are fetched the first time they are asked for.
  const [seen, setSeen] = useState([0]);
  const show = (index: number) => {
    setActive(index);
    setSeen((current) => (current.includes(index) ? current : [...current, index]));
  };
  return (
    <div className={styles.index}>
      <ul className={styles.list}>
        {services.map((service, index) => (
          <li key={service.slug}>
            <Link
              href={`/services#${service.slug}`}
              data-active={index === active}
              onPointerEnter={() => show(index)}
              onFocus={() => show(index)}
            >
              {service.name}
            </Link>
          </li>
        ))}
      </ul>
      <div className={styles.stage}>
        {services.map((service, index) =>
          seen.includes(index) ? (
            <Image
              key={service.slug}
              src={service.photo}
              alt={index === active ? service.photoAlt : ""}
              fill
              sizes="(max-width: 800px) 100vw, 50vw"
              style={{ objectPosition: service.focus }}
              data-active={index === active}
            />
          ) : null,
        )}
        <span className="photo-source">{services[active].ownWork ? "Our work" : "Illustrative photograph"}</span>
      </div>
    </div>
  );
}
