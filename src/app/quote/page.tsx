import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageHead } from "@/components/PageHead";
import { site } from "@/data/site";
import { canDeliverEnquiries } from "@/lib/mail";
import styles from "./quote.module.css";

export const metadata: Metadata = {
  title: "Request a quote",
  description: "Send your sizes, drawings or photographs and request a quotation for granite, marble or engineered stone.",
  alternates: { canonical: "/quote" },
};

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function QuotePage({ searchParams }: Props) {
  const params = await searchParams;
  const text = (key: string) => (typeof params[key] === "string" ? params[key].slice(0, 120) : undefined);
  const look = text("look");
  return (
    <>
      <PageHead title="Request a quote">
        <p className="lead">The more you can tell us, the more accurate the quotation. Rough sizes are fine to start with.</p>
      </PageHead>
      <div className={`wrap ${styles.layout}`}>
        <EnquiryForm
          kind="quote"
          enabled={canDeliverEnquiries()}
          defaults={{
            service: text("service"),
            material: text("material"),
            message: look ? `I like this look: ${look}.\n` : undefined,
          }}
        />
        <aside className={styles.aside}>
          <h2>What helps us price it</h2>
          <ul>
            <li>A sketch or plan with lengths and depths</li>
            <li>Where the sink, hob, taps or plugs go</li>
            <li>A photograph of the space as it is now</li>
            <li>When you need the work done</li>
          </ul>
          <h2>Prefer to talk?</h2>
          {site.phones.map((phone) => (
            <p key={phone.href}>
              <a className="link" href={phone.href}>
                {phone.label}
              </a>
            </p>
          ))}
          <p>
            <a className="link" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
        </aside>
      </div>
    </>
  );
}
