"use client";

import { PauseIcon, PlayIcon } from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import barOnyx from "@/assets/photos/bar-onyx.jpg";
import kitchenIsland from "@/assets/photos/kitchen-dark-island.jpg";
import kitchenVase from "@/assets/photos/kitchen-vase-island.jpg";
import vanity from "@/assets/photos/vanity-breccia.jpg";
import styles from "./Hero.module.css";

const slides = [
  { image: kitchenIsland, alt: "Dark timber kitchen with a large veined stone island and matching splashback", position: "50% 70%" },
  { image: vanity, alt: "Bathroom vanity in boldly veined purple and white marble", position: "50% 72%" },
  { image: barOnyx, alt: "Bar counter in onyx, lit from behind", position: "50% 75%" },
  { image: kitchenVase, alt: "Brown stone island with a white vase in a timber kitchen", position: "50% 65%" },
];

export function Hero() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  // Only the first photograph loads with the page. The rest follow once it has settled.
  const [loadRest, setLoadRest] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => {
      setLoadRest(true);
      setPlaying(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setActive((current) => (current + 1) % slides.length), 6500);
    return () => clearInterval(timer);
  }, [playing]);

  return (
    <section className={styles.hero} aria-label="Introduction">
      <div className={styles.media}>
        {slides.map((slide, index) =>
          index === 0 || loadRest ? (
            <Image
              key={slide.alt}
              src={slide.image}
              alt={index === active ? slide.alt : ""}
              aria-hidden={index !== active}
              fill
              sizes="100vw"
              preload={index === 0}
              fetchPriority={index === 0 ? "high" : "low"}
              placeholder={index === 0 ? "blur" : "empty"}
              className={styles.slide}
              data-active={index === active}
              style={{ objectPosition: slide.position }}
            />
          ) : null,
        )}
      </div>
      <div className={`wrap ${styles.content}`}>
        <h1>Transforming Spaces Through the Beauty of Natural Stone.</h1>
        <p>
          Premium granite, marble and engineered stone fabrication, supply and installation. Exceptional craftsmanship.
          Timeless finishes.
        </p>
        <div className="actions">
          <Link href="/products" className="btn" data-variant="light">
            Explore Our Products
          </Link>
          <Link href="/quote" className="btn" data-variant="ghost">
            Request a Quote
          </Link>
        </div>
      </div>
      <div className={styles.foot}>
        <span>Illustrative photography</span>
        <button
          type="button"
          onClick={() => {
            setLoadRest(true);
            setPlaying(!playing);
          }}
          aria-label={playing ? "Pause slideshow" : "Play slideshow"}
        >
          {playing ? <PauseIcon size={20} aria-hidden /> : <PlayIcon size={20} aria-hidden />}
        </button>
      </div>
    </section>
  );
}
