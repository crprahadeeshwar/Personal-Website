import Header from "@/components/Header";

export default function About() {
  return (
    <>
      <Header />

      <main>
        <section className="about-hero page">
          <p className="label">About</p>

          <h1 className="about-hero__title">
            A computer science student with a longstanding
            interest in <em>aviation.</em>
          </h1>
        </section>

        <section className="about-detail page">
          <div className="about-detail__grid">
            <div className="about-detail__label">
              <p className="label">01 / Currently</p>
            </div>

            <div className="about-detail__content">
              <p className="about-detail__lead">
                I’m a first-year undergraduate studying
                computer science in Hyderabad, India.
              </p>

              <p>
                Most of my time goes into university,
                learning to program, and working on
                personal projects.
              </p>

              <p>
                This website is a place to keep track of
                what I’ve worked on and share a little
                about myself along the way.
              </p>
            </div>
          </div>
        </section>

        <section className="about-detail about-detail--border page">
          <div className="about-detail__grid">
            <div className="about-detail__label">
              <p className="label">02 / Projects</p>
            </div>

            <div className="about-detail__content">
              <p className="about-detail__lead">
                I enjoy working on personal projects
                outside university.
              </p>

              <p>
                So far, I’ve worked on a few web
                applications, aviation-related programs,
                and this website itself.
              </p>

              <p>
                You can find some of my work here,
                along with the source code on GitHub.
              </p>
            </div>
          </div>
        </section>

        <section className="about-detail about-detail--border page">
          <div className="about-detail__grid">
            <div className="about-detail__label">
              <p className="label">03 / Aviation</p>
            </div>

            <div className="about-detail__content">
              <p className="about-detail__lead">
                I’ve been fascinated by aircraft for
                as long as I can remember.
              </p>

              <p>
                I’m particularly interested in commercial
                and general aviation, aircraft operations,
                and flying itself.
              </p>

              <p>
                I’d love to learn to fly someday.
                Until then, I’m quite happy spending
                too much time reading about airplanes.
              </p>
            </div>
          </div>
        </section>

        <section className="about-closing page">
          <p className="about-closing__text">
            Thanks for stopping by.
          </p>
        </section>
      </main>
    </>
  );
}