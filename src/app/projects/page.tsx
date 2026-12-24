import type { Metadata } from "next";
import { Cta } from "@/components/Cta";
import { PageHead } from "@/components/PageHead";
import { ProjectGallery } from "@/components/ProjectGallery";
import { ShareButton } from "@/components/ShareButton";
import { companyProjects, inspiration } from "@/data/projects";
import styles from "./projects.module.css";

export const metadata: Metadata = {
  title: "Our projects and stone inspiration",
  description:
    "Kitchens from the Martin’s Exquizite Granite company profile, with a gallery of ideas for kitchens, vanities, commercial interiors and memorials.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHead title="Our projects">
        <p className="lead">Our own work comes first. Below it is a gallery of ideas to help you plan yours.</p>
        <ShareButton title="Our projects | Martin’s Exquizite Granite" />
      </PageHead>
      <section className={`wrap ${styles.own}`} aria-label="Work from our company profile">
        <ProjectGallery items={companyProjects} source="From our company profile" layout="row" />
      </section>
      <section id="ideas" className="section tone" aria-labelledby="ideas-title">
        <div className="wrap">
          <div className={styles.intro}>
            <h2 id="ideas-title">Ideas in stone</h2>
            <p className="lead">
              These are royalty-free photographs that show what stone can do. They are not Martin’s projects, and each one is
              marked as illustrative.
            </p>
          </div>
          <ProjectGallery items={inspiration} source="Illustrative photograph" filters />
        </div>
      </section>
      <Cta />
    </>
  );
}
