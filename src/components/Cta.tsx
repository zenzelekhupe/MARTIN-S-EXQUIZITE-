import { PhoneIcon } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import photo from "@/assets/stone/blue-green.jpg";
import { site } from "@/data/site";
import styles from "./Cta.module.css";

export function Cta() {
  return (
    <section className={styles.cta}>
      <Image src={photo} alt="" fill sizes="100vw" />
      <div className={`wrap ${styles.inner}`}>
        <h2>Let’s Bring Your Vision to Life.</h2>
        <p>Tell us about the room, the stone you like and the sizes you have. We will come back to you with a quotation.</p>
        <div className="actions">
          <Link href="/quote" className="btn" data-variant="light">
            Request a quote
          </Link>
          <a href={site.phones[0].href} className="btn" data-variant="ghost">
            <PhoneIcon size={20} aria-hidden /> {site.phones[0].label}
          </a>
        </div>
      </div>
    </section>
  );
}
