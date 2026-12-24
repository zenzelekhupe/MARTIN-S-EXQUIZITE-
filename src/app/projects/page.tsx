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
    "Kitchen islands, worktops, vanities and counters by Martin’s Exquizite Granite, with ideas for tables, fireplaces, plaques and memorials.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHead title="Our projects">
        <p className="lead">Kitchens, vanities and counters we have worked on, photographed on site.</p>
        <ShareButton title="Our projects | Martin’s Exquizite Granite" />
      </PageHead>
      <section className={`wrap ${styles.own}`} aria-label="Our work">
        <ProjectGallery items={companyProjects} source="Our work" filters />
      </section>
      <section id="ideas" className="section tone" aria-labelledby="ideas-title">
        <div className="wrap">
          <div className={styles.intro}>
            <h2 id="ideas-title">Ideas in stone</h2>
            <p className="lead">
              Tables, fireplaces, memorials and more. These are royalty-free photographs, not Martin’s projects, and each one is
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
