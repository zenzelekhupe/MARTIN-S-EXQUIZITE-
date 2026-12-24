"use client";

import { CaretLeftIcon, CaretRightIcon, XIcon } from "@phosphor-icons/react";
import Image from "next/image";
import { type KeyboardEvent, useEffect, useRef, useState } from "react";
import { categories, type Category, type GalleryItem } from "@/data/projects";
import styles from "./ProjectGallery.module.css";

type Props = {
  items: GalleryItem[];
  /** Printed on every photograph, so its origin is clear wherever it is seen. */
  source: "Our work" | "Illustrative photograph";
  filters?: boolean;
  layout?: "masonry" | "row" | "single";
};

export function ProjectGallery({ items, source, filters = false, layout = "masonry" }: Props) {
  const [category, setCategory] = useState<Category | "All">("All");
  const [current, setCurrent] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const present = categories.filter((name) => items.some((entry) => entry.categories.includes(name)));
  const visible = category === "All" ? items : items.filter((item) => item.categories.includes(category));
  const item = current === null ? null : visible[current];

  useEffect(() => {
    if (item && !dialog.current?.open) dialog.current?.showModal();
  }, [item]);

  const step = (by: number) =>
    setCurrent((index) => (index === null ? null : (index + by + visible.length) % visible.length));
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };

  return (
    <>
      {filters && (
        <div className={styles.filters} role="group" aria-label="Filter by category">
          {(["All", ...present] as const).map((name) => (
            <button key={name} type="button" aria-pressed={name === category} onClick={() => setCategory(name)}>
              {name}
            </button>
          ))}
        </div>
      )}
      <ul className={styles[layout]}>
        {visible.map((entry, index) => (
          <li key={entry.id}>
            <button type="button" className={styles.item} onClick={() => setCurrent(index)}>
              <span className={styles.frame}>
                <Image
                  src={entry.image}
                  alt={entry.alt}
                  placeholder="blur"
                  sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw"
                />
                <span className="photo-source">{source}</span>
              </span>
              <span className={styles.title}>{entry.title}</span>
              <span className={styles.text}>{entry.description}</span>
              <span className="sr-only">Open larger photograph</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className={styles.lightbox}
        aria-label={item ? item.title : "Photograph"}
        onClose={() => setCurrent(null)}
        onKeyDown={onKeyDown}
        onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
      >
        {item && (
          <div className={styles.inner}>
            <div className={styles.large}>
              <Image key={item.id} src={item.image} alt={item.alt} fill sizes="100vw" />
            </div>
            <div className={styles.caption}>
              <div aria-live="polite">
                <p className={styles.title}>{item.title}</p>
                <p>
                  {item.description} <strong>{source}.</strong>
                </p>
              </div>
              <div className={styles.buttons}>
                <button type="button" aria-label="Previous photograph" onClick={() => step(-1)}>
                  <CaretLeftIcon size={24} aria-hidden />
                </button>
                <button type="button" aria-label="Next photograph" onClick={() => step(1)}>
                  <CaretRightIcon size={24} aria-hidden />
                </button>
                <button type="button" aria-label="Close" onClick={() => dialog.current?.close()}>
                  <XIcon size={24} aria-hidden />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
