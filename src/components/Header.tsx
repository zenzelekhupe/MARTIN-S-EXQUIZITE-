"use client";

import { ListIcon, PhoneIcon, XIcon } from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { nav, site } from "@/data/site";
import styles from "./Header.module.css";

export function Header() {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();

  // Covers the back button and any other way the page can change under an open menu.
  useEffect(() => {
    menu.current?.close();
  }, [pathname]);

  // The menu only exists on small screens, so it must not stay open when the window grows.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1101px)");
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  const links = (onClick?: () => void) =>
    nav.map((item) => (
      <li key={item.href}>
        <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined} onClick={onClick}>
          {item.label}
        </Link>
      </li>
    ));

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <Link href="/" className={styles.logo} aria-label={`${site.name}, home`}>
          <Image src="/logo-white.svg" alt="" width={288} height={133} priority unoptimized />
        </Link>
        <nav aria-label="Main" className={styles.nav}>
          <ul>{links()}</ul>
        </nav>
        <Link href="/quote" className={`btn ${styles.quote}`}>
          Request a quote
        </Link>
        <button
          type="button"
          className={styles.toggle}
          aria-label="Open menu"
          aria-haspopup="dialog"
          onClick={() => menu.current?.showModal()}
        >
          <ListIcon size={30} weight="light" aria-hidden />
        </button>
      </div>
      <dialog ref={menu} className={styles.menu} aria-label="Menu">
        <button type="button" className={styles.close} aria-label="Close menu" onClick={close}>
          <XIcon size={30} weight="light" aria-hidden />
        </button>
        <nav aria-label="Mobile">
          <ul>{links(close)}</ul>
        </nav>
        <div className={styles.menuFoot}>
          <Link href="/quote" className="btn" data-variant="light" onClick={close}>
            Request a quote
          </Link>
          <a href={site.phones[0].href} className="btn" data-variant="ghost">
            <PhoneIcon size={20} aria-hidden /> {site.phones[0].label}
          </a>
        </div>
      </dialog>
    </header>
  );
}
