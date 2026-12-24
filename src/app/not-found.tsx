import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/PageHead";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageHead title="We can’t find that page.">
      <p className="lead">The address may have changed. These will get you back on track.</p>
      <div className="actions">
        <Link href="/" className="btn">
          Go to the home page
        </Link>
        <Link href="/products" className="btn" data-variant="outline">
          See our products
        </Link>
      </div>
    </PageHead>
  );
}
