import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr";
import { whatsappLink } from "@/data/site";
import styles from "./ContactFab.module.css";

export function ContactFab() {
  const whatsapp = whatsappLink("Hello, I would like to enquire about stone for a project.");
  return (
    <a className={styles.fab} href={whatsapp} target="_blank" rel="noopener">
      <WhatsappLogoIcon size={26} aria-hidden /> <span>WhatsApp us</span>
    </a>
  );
}
