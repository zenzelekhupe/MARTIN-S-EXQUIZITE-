import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import profileDark from "@/assets/company/profile-dark-kitchen.jpg";
import hero from "@/assets/photos/lobby-corridor.jpg";
import { Cta } from "@/components/Cta";
import { PageHead } from "@/components/PageHead";
import { addressLine, site } from "@/data/site";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Martin’s Exquizite Granite is a South African company specialising in the fabrication and installation of granite, marble and engineered stone.",
  alternates: { canonical: "/about" },
};

const values = [
  { title: "Sustainability and skills improvement", text: "We are committed to green practice and sustainability while we grow the business." },
  { title: "Community involvement", text: "Taking part in and supporting our community is one of our core values." },
  { title: "Safety and agility", text: "Safety is important. We follow safety regulations and protect our teams at all times." },
  { title: "Growth and development", text: "We invest in our team by upgrading their qualifications and sourcing new technologies." },
  { title: "Quality and excellence", text: "Excellence is central to how we plan and deliver every contract." },
  { title: "Professional workmanship", text: "Highly skilled, trained professionals carry out our fabrication." },
];

export default function AboutPage() {
  return (
    <>
      <PageHead title="A stone company built on workmanship and trust.">
        <p className="lead">
          Martin’s Exquizite Granite specialises in the professional fabrication and installation of granite, marble and
          engineered stone.
        </p>
      </PageHead>
      <Image
        src={hero}
        alt="Corridor clad in large panels of warm, textured stone"
        className={styles.banner}
        sizes="100vw"
        preload
        placeholder="blur"
      />

      <section className="section">
        <div className={`wrap ${styles.story}`}>
          <div className="prose">
            <h2>Who we are</h2>
            <p>
              We serve clients who need marble, granite, Caesarstone, onyx, quartz and other stone products. We are committed
              to delivering high-quality workmanship through skilled and trained professionals.
            </p>
            <p>
              Our clientele ranges from architects, designers and builders to the general public. We give each of them a
              professional experience, working hard to earn lasting trust, and we continue that effort throughout the project
              and the lifetime of our relationship.
            </p>
            <p>
              With a fully equipped plant, we offer quick turnaround and truly professional workmanship. Our work is not limited
              to homes and corporate buildings. We also make custom tombstones in a wide range of stones.
            </p>
            <p>
              <Link href="/services" className="link">
                See what we make
              </Link>
            </p>
          </div>
          <figure>
            <Image
              src={profileDark}
              alt="Kitchen with a pale veined stone splashback, steel extractor and dark glossy cabinets"
              sizes="(max-width: 900px) 100vw, 40vw"
              placeholder="blur"
            />
            <figcaption>A kitchen from our 2022 company profile.</figcaption>
          </figure>
        </div>
      </section>

      <section className={styles.purpose}>
        <div className={`wrap ${styles.purposeGrid}`}>
          <div>
            <h2>Vision</h2>
            <p>To be the best South African supplier of tailored stones to clients’ needs.</p>
          </div>
          <div>
            <h2>Mission</h2>
            <p>
              Improving and adapting to global trends in the marble, granite, onyx, Caesarstone, quartz and other stone sectors.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className={`wrap ${styles.values}`}>
          <h2>Our values</h2>
          <dl>
            {values.map((value) => (
              <div key={value.title}>
                <dt>{value.title}</dt>
                <dd>{value.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section tone">
        <div className={`wrap ${styles.values}`}>
          <h2>Company details</h2>
          <dl>
            <div>
              <dt>Company name</dt>
              <dd>{site.name}</dd>
            </div>
            <div>
              <dt>Company registration number</dt>
              <dd>{site.registration}</dd>
            </div>
            <div>
              <dt>VAT number</dt>
              <dd>{site.vat}</dd>
            </div>
            <div>
              <dt>Registered office</dt>
              <dd>{addressLine}</dd>
            </div>
          </dl>
        </div>
      </section>
      <Cta />
    </>
  );
}
