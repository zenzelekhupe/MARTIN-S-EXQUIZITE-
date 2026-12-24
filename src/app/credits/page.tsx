import type { Metadata } from "next";
import { PageHead } from "@/components/PageHead";
import { credits } from "@/data/credits";
import styles from "./credits.module.css";

export const metadata: Metadata = {
  title: "Photography credits",
  description: "Photographers whose royalty-free images appear on this website.",
  alternates: { canonical: "/credits" },
  robots: { index: false },
};

export default function CreditsPage() {
  return (
    <>
      <PageHead title="Photography credits">
        <p className="lead">
          The illustrative photographs on this website come from Unsplash and are used under the Unsplash licence. They do not
          show work by Martin’s Exquizite Granite.
        </p>
      </PageHead>
      <ul className={`wrap ${styles.list}`}>
        {credits.map((credit) => (
          <li key={credit.url}>
            <a href={credit.url} target="_blank" rel="noopener">
              {credit.photo}
            </a>
            , {credit.photographer}
          </li>
        ))}
      </ul>
    </>
  );
}
