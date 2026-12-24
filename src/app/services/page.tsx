import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Cta } from "@/components/Cta";
import { PageHead } from "@/components/PageHead";
import { services } from "@/data/services";
import { quoteLink } from "@/data/site";
import styles from "./services.module.css";

export const metadata: Metadata = {
  title: "Stone fabrication and installation",
  description:
    "Kitchen countertops, islands, vanities, splashbacks, bar counters, fireplaces, plaques, tombstones and custom stonework, fabricated and installed.",
  alternates: { canonical: "/services" },
};

const steps = [
  { title: "Tell us what you need", text: "Send sizes, drawings or photographs, and the stone you have in mind." },
  { title: "Get your quotation", text: "We price the stone, the fabrication and the installation for your project." },
  { title: "We fabricate", text: "Your stone is cut and finished in our plant to the agreed plan." },
  { title: "We install", text: "Our team fits the finished pieces on site." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHead title="Made in our plant. Fitted in your space.">
        <p className="lead">
          We fabricate and install stone for homes, businesses and families marking a memory. Each photograph says
          whether it shows our work or is illustrative.
        </p>
      </PageHead>
      <div className={`wrap ${styles.list}`}>
        {services.map((service, index) => (
          <section key={service.slug} id={service.slug} className={styles.service} aria-labelledby={`${service.slug}-title`}>
            <div className={styles.photo}>
              <Image
                src={service.photo}
                alt={service.photoAlt}
                sizes="(max-width: 800px) 100vw, 60vw"
                style={{ objectPosition: service.focus }}
                placeholder="blur"
                preload={index === 0}
              />
              <span className="photo-source">{service.ownWork ? "Our work" : "Illustrative photograph"}</span>
            </div>
            <div className={styles.body}>
              <h2 id={`${service.slug}-title`}>{service.name}</h2>
              <p>{service.description}</p>
              <p className={styles.tell}>
                <strong>For a quote, tell us:</strong> {service.tellUs}
              </p>
              <Link href={quoteLink({ service: service.name })} className="btn" data-variant="outline">
                Enquire<span className="sr-only"> about {service.name}</span>
              </Link>
            </div>
          </section>
        ))}
      </div>
      <section className="section tone" aria-labelledby="steps-title">
        <div className="wrap">
          <h2 id="steps-title">How a project runs</h2>
          <ol className={styles.steps}>
            {steps.map((step, index) => (
              <li key={step.title}>
                <span aria-hidden="true">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Cta />
    </>
  );
}
