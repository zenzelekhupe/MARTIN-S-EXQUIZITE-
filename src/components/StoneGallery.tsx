"use client";

import Image from "next/image";
import Link from "next/link";
import { type PointerEvent, useState } from "react";
import { quoteLink } from "@/data/site";
import { type ColourGroup, colourGroups, stones } from "@/data/stones";
import styles from "./StoneGallery.module.css";

const finishes = [
  { id: "polished", name: "Polished", note: "Mirror-smooth. Colour looks deepest and light reflects off the surface." },
  { id: "honed", name: "Honed", note: "Smooth but matt. Colour looks softer and reflections disappear." },
  { id: "leathered", name: "Leathered", note: "Lightly textured. You can feel the grain, and light catches on it." },
] as const;

export function StoneGallery() {
  const [selectedId, setSelectedId] = useState(stones[1].id);
  const [colour, setColour] = useState<ColourGroup | "All">("All");
  const [finishId, setFinishId] = useState<(typeof finishes)[number]["id"]>("polished");

  const visible = colour === "All" ? stones : stones.filter((stone) => stone.colour === colour);
  const selected = stones.find((stone) => stone.id === selectedId) ?? stones[0];
  const finish = finishes.find((item) => item.id === finishId) ?? finishes[0];

  const chooseColour = (next: ColourGroup | "All") => {
    setColour(next);
    const first = stones.find((stone) => stone.colour === next);
    if (first && selected.colour !== next) setSelectedId(first.id);
  };

  // The reflection on a polished slab moves with the pointer, as it does when you walk past one.
  const moveLight = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--x", `${((event.clientX - box.left) / box.width) * 100}%`);
  };

  return (
    <div className={styles.gallery}>
      <div className={styles.viewer}>
        <div className={styles.sample} data-finish={finish.id} onPointerMove={moveLight}>
          <Image
            key={selected.id}
            src={selected.image}
            alt={`${selected.name}, ${finish.name.toLowerCase()} finish`}
            fill
            sizes="(max-width: 1000px) 100vw, 55vw"
          />
        </div>
        <div className={styles.about} aria-live="polite">
          <h3>{selected.name}</h3>
          <p>
            {selected.material}. {finish.note}
          </p>
        </div>
      </div>
      <div className={styles.controls}>
        <fieldset className={styles.options}>
          <legend>Finish</legend>
          {finishes.map((item) => (
            <label key={item.id}>
              <input type="radio" name="finish" checked={item.id === finish.id} onChange={() => setFinishId(item.id)} />
              <span>{item.name}</span>
            </label>
          ))}
        </fieldset>
        <fieldset className={styles.options}>
          <legend>Colour</legend>
          {(["All", ...colourGroups] as const).map((item) => (
            <label key={item}>
              <input type="radio" name="colour" checked={item === colour} onChange={() => chooseColour(item)} />
              <span>{item}</span>
            </label>
          ))}
        </fieldset>
        <ul className={styles.swatches}>
          {visible.map((stone) => (
            <li key={stone.id}>
              <button
                type="button"
                aria-label={stone.name}
                title={stone.name}
                aria-pressed={stone.id === selected.id}
                onClick={() => setSelectedId(stone.id)}
              >
                <Image src={stone.image} alt="" fill sizes="110px" quality={60} />
              </button>
            </li>
          ))}
        </ul>
        <Link
          className="btn"
          href={quoteLink({ material: selected.material, look: `${selected.name}, ${finish.name.toLowerCase()} finish` })}
        >
          Enquire about this look
        </Link>
        <p className={styles.note}>
          These are reference photographs, and the finishes are simulated on screen. They are not a stock list. Ask us which
          slabs are available, and see the actual stone before you decide.
        </p>
      </div>
    </div>
  );
}
