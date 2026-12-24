import {
  ChatsCircleIcon,
  CoinsIcon,
  DiamondIcon,
  GearIcon,
  HandshakeIcon,
  RulerIcon,
  TimerIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import introPhoto from "@/assets/company/two-tone-island.jpg";
import texture from "@/assets/stone/black-veined.jpg";
import { Cta } from "@/components/Cta";
import { Hero } from "@/components/Hero";
import { ProjectGallery } from "@/components/ProjectGallery";
import { ServiceIndex } from "@/components/ServiceIndex";
import { SlabWall } from "@/components/SlabWall";
import { companyProjects } from "@/data/projects";
import styles from "./home.module.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const reasons = [
  { icon: UsersThreeIcon, title: "Skilled, trained professionals", text: "The people who cut and fit your stone are trained for it." },
  { icon: GearIcon, title: "A fully equipped plant", text: "Fabrication happens in our own plant, so we control the detail." },
  { icon: DiamondIcon, title: "Quality materials", text: "Granite, marble and engineered stone chosen for the job it has to do." },
  { icon: RulerIcon, title: "Professional workmanship", text: "Careful edges, tidy joints and a clean handover." },
  { icon: CoinsIcon, title: "Competitive pricing", text: "High-quality materials brought to Southern Africa at a competitive price." },
  { icon: TimerIcon, title: "Quick turnaround", text: "We plan the work so your project keeps moving." },
  { icon: ChatsCircleIcon, title: "Bespoke requests welcome", text: "Bring a drawing, a photograph or just an idea." },
  { icon: HandshakeIcon, title: "Relationships that last", text: "We work to earn your trust and keep it long after installation." },
];

const featured = ["serving-counter", "glowing-island", "double-vanity"];

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className={`section ${styles.intro}`}>
        <div className={`wrap ${styles.introGrid}`}>
          <div>
            <h2>Specialists in cutting, finishing and fitting stone.</h2>
            <div className="prose">
              <p className="lead">
                Martin’s Exquizite Granite is a specialist in the professional fabrication and installation of granite, marble
                and engineered stone.
              </p>
              <p>
                We work for homeowners, architects, designers, builders and businesses, and stay with each project from the
                first conversation to the final fit.
              </p>
            </div>
            <ul className={styles.points}>
              <li>Experienced and skilled professionals</li>
              <li>Quality workmanship</li>
              <li>Professional fabrication</li>
              <li>Reliable project delivery</li>
              <li>Solutions for residential and commercial clients</li>
            </ul>
            <Link href="/about" className="link">
              Read about the company
            </Link>
          </div>
          <Image
            src={introPhoto}
            alt="Kitchen island with a black veined band beside a white veined top, both reaching the floor"
            sizes="(max-width: 900px) 100vw, 55vw"
            placeholder="blur"
          />
        </div>
      </section>

      <section className={styles.products} aria-labelledby="products-title">
        <div className={`wrap ${styles.headRow}`}>
          <h2 id="products-title">Choose your stone</h2>
          <p className="lead">Each material behaves differently. See what each one is good at, and where it works best. Photographs of
            materials are illustrative.</p>
        </div>
        <SlabWall />
      </section>

      <section className="section" aria-labelledby="services-title">
        <div className="wrap">
          <div className={styles.headRow}>
            <h2 id="services-title">What we make</h2>
            <p className="lead">From one vanity top to a full kitchen, and from bar counters to memorials.</p>
          </div>
          <ServiceIndex />
        </div>
      </section>

      <section className="section tone" aria-labelledby="projects-title">
        <div className="wrap">
          <div className={styles.featured}>
            <ProjectGallery items={companyProjects.slice(0, 1)} source="Our work" layout="single" />
            <div className="prose">
              <h2 id="projects-title">Featured projects</h2>
              <p className="lead">
                White with gold veins, carried from the worktops to the splashbacks, the sink and the front of the island, where
                a lit shelf sits under the seating.
              </p>
              <p>
                <Link href="/projects" className="link">
                  See all our projects
                </Link>
              </p>
            </div>
          </div>
          <div className={styles.more}>
            <ProjectGallery
              items={companyProjects.filter((item) => featured.includes(item.id))}
              source="Our work"
              layout="row"
            />
          </div>
        </div>
      </section>

      <section className={styles.why} aria-labelledby="why-title">
        <div className={styles.texture}>
          <Image src={texture} alt="" fill sizes="(max-width: 1000px) 100vw, 34vw" />
        </div>
        <div className={styles.whyBody}>
          <h2 id="why-title">Why people choose Martin’s</h2>
          <ul>
            {reasons.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <Icon size={34} weight="thin" aria-hidden />
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Cta />
    </>
  );
}
