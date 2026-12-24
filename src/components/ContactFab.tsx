import { PhoneIcon, WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr";
import { site, whatsappLink } from "@/data/site";
import styles from "./ContactFab.module.css";

/** WhatsApp when a confirmed number is configured, otherwise a phone link. */
export function ContactFab() {
  const whatsapp = whatsappLink("Hello, I would like to enquire about stone for a project.");
  return whatsapp ? (
    <a className={styles.fab} href={whatsapp} target="_blank" rel="noopener">
      <WhatsappLogoIcon size={26} aria-hidden /> <span>WhatsApp us</span>
    </a>
  ) : (
    <a className={styles.fab} href={site.phones[0].href}>
      <PhoneIcon size={24} aria-hidden /> <span>Call us</span>
    </a>
  );
}
