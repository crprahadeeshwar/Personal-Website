import Header from "@/components/Header";
import ProjectList from "@/components/ProjectList";
import { ArrowUpRight } from "lucide-react";

export default function Home() {
  return (
    <>
      <Header />

      <main>
        <section className="hero page">

          <h1 className="hero__title">
            Hey There! I'm <em>Prahad.</em>
          </h1>
          <p className="hero__description">
            A Computer Science freshman and an avid aviation enthusiast.
          </p>
        
        </section>
                <section className="hero-links page">
          <a
            href="https://github.com/crprahadeeshwar"
            target="_blank"
            rel="noreferrer"
          >
            GitHub <ArrowUpRight
                      size={16}
                      strokeWidth={1.5}
                      aria-hidden="true"
                  />
          </a>

          <a
            href="https://www.linkedin.com/in/prahadeeshwar-c-r-24676934a/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn <ArrowUpRight
                      size={16}
                      strokeWidth={1.5}
                      aria-hidden="true"
                  />
          </a>

          <a
            href="/resume.pdf" 
            download="resume.pdf"
          >
            Résumé <ArrowUpRight
                      size={16}
                      strokeWidth={1.5}
                      aria-hidden="true"
                  />
          </a>
        </section>

        <section className="work page">
          <div className="section-heading">
            <p className="label">Selected Work</p>
          </div>

          <ProjectList />
        </section>
        <section className="about page">
          <div className="about__grid">
            <div className="about__label">
              <p className="label">About</p>
              <span className="about__number">01</span>
            </div>

            <div className="about__content">
              <p className="about__lead">
                I’m a computer science undergraduate based in Hyderabad, India.
              </p>

              <p>
                Outside university, I enjoy programming,
                working on personal projects, and learning
                about aviation- which has been a longstanding personal
                interest and remains an industry I’d love
                to work in someday.
              </p>

              <p>
                But, for now, I’m focused on learning, building,
                and gaining practical experience.
              </p>

            </div>
          </div>
        </section>
        <section className="contact page">
          <div className="contact__grid">
            <p className="label">Contact</p>

            <div className="contact__content">
              <h2 className="contact__title">
                Wanna chat?
              </h2>

             <a href="mailto:cr.prahadeeshwar@proton.me" className="contact__link">
              Get in touch <ArrowUpRight
                      size={16}
                      strokeWidth={1.5}
                      aria-hidden="true"
                  />
            </a>
            </div>
          </div>
        </section>
        <footer className="footer page">
        <div className="footer__inner">
          <span>CRP</span>

          <div className="footer__links">
            <a href="https://github.com/crprahadeeshwar" target="_blank" rel="noreferrer">
              GitHub
            </a>

            <a href="https://www.linkedin.com/in/prahadeeshwar-c-r-24676934a/" target="_blank" rel="noreferrer">
              LinkedIn
            </a>

            <a href="mailto:cr.prahadeeshwar@proton.me">Email</a>
          </div>

          <span>© 2026</span>
        </div>
      </footer>
      </main>
    </>
  );
}