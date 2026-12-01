import { notFound } from "next/navigation";
import Link from "next/link";
import Header from "@/components/Header";
import { projects } from "@/content/projects";
import { ArrowUpRight } from "lucide-react";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;

  const project = projects.find((project) => project.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <Header />

      <main>
        <section className="project-hero page">
          <p className="label">
            Work / {project.number}
          </p>

          <h1 className="project-hero__title">
            {project.title}
          </h1>

          <p className="project-hero__description">
            {project.description}
          </p>

          <div className="project-hero__meta">
            <span className="project-hero__year">{project.year}</span>

            <span className="project-hero__separator" aria-hidden="true">
                /
            </span>

            {project.stack.map((item) => (
                <span key={item}>{item}</span>
            ))}

            {project.liveUrl && (
                <>
                <span className="project-hero__separator" aria-hidden="true">
                    /
                </span>

                <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="project-hero__link"
                >
                    Open project 
                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.5}
                      aria-hidden="true"
                  />
                </a>
                </>
            )}
            </div>
        </section>

        {project.slug === "airframe" && (
          <>
            <section className="project-section page">
              <div className="project-section__grid">
                <div className="project-section__label">
                  <p className="label">Overview</p>
                </div>

                <div className="project-section__content">
                  <p className="project-section__lead">
                    Airframe is a personal flight log for keeping
                    track of the flights I've taken and the aircraft
                    I've flown on.
                  </p>

                  <p>
                    I'd previously kept this information in scattered
                    notes. I wanted somewhere to record it properly,
                    so I built a small web application for it.
                  </p>
                </div>
              </div>
            </section>

            <section className="project-section project-section--border page">
              <div className="project-section__grid">
                <div className="project-section__label">
                  <p className="label">Development</p>
                </div>

                <div className="project-section__content">
                  <p className="project-section__lead">
                    Built with Next.js, TypeScript, and Supabase.
                   </p>
                   <p> 
                    The application includes user authentication,
                    a PostgreSQL database, and individual flight
                    records. It also includes automated tests,
                    database migrations, backups, and a CI pipeline
                    using GitHub Actions. It is deployed on Vercel.
                  </p>

                  <p>
                    Further technical details and the source code
                    are available in the GitHub repository.
                  </p>
                </div>
              </div>
            </section>

            <section className="project-section project-section--border page">
              <div className="project-section__grid">
                <div className="project-section__label">
                  <p className="label">Notes</p>
                </div>

                <div className="project-section__content">
                  <p>
                    I built Airframe over the course of about a
                    month during my first semester at university.
                    It was my first substantial full-stack project
                    and a chance to build something I would
                    actually use.
                  </p>
                </div>
              </div>
            </section>
          </>
        )}

        {project.slug === "metar-parser" && (
          <>
            <section className="project-section page">
              <div className="project-section__grid">
                <div className="project-section__label">
                  <p className="label">Overview</p>
                </div>

                <div className="project-section__content">
                  <p className="project-section__lead">
                    A web application that decodes METAR aviation
                    weather reports into a readable format.
                  </p>

                  <p>
                    METARs contain information about airport weather
                    conditions, including wind, visibility, clouds,
                    temperature, and atmospheric pressure.
                  </p>

                  <p>
                    Given my interest in aviation, I thought it
                    would be a fun project to build while learning
                    React and TypeScript.
                  </p>
                </div>
              </div>
            </section>

            <section className="project-section project-section--border page">
              <div className="project-section__grid">
                <div className="project-section__label">
                  <p className="label">Development</p>
                </div>

                <div className="project-section__content">
                  <p>
                    The application takes a METAR string, decodes
                    its individual weather groups, and displays
                    the results in a readable format.
                  </p>

                  <p>
                    The decoder supports a range of ICAO and FAA
                    report conventions, including different units
                    of measurement and optional weather groups.
                  </p>

                  <p>
                    Built with React and TypeScript. The source
                    code and details of the supported formats
                    are available on GitHub.
                  </p>
                </div>
              </div>
            </section>

            <section className="project-easter-egg page">
              <div className="project-easter-egg__inner">
                <p className="label">One Last Thing</p>

                <p className="project-easter-egg__text">
                  Aviation software should probably contain at
                  least one stupid aviation meme.
                </p>

                <span
                  className="project-easter-egg__mark"
                  aria-hidden="true"
                >
                  ✦
                </span>
              </div>
            </section>
          </>
        )}
        <section className="project-next page">
          <div className="project-next__inner">
            <p className="label">More Work</p>

            <Link href="/work" className="project-next__link">
              View all projects
              <ArrowUpRight
                  size={16}
                  strokeWidth={1.5}
                  aria-hidden="true"
              />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}