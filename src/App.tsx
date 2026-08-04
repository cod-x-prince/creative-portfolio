import { useState, type ReactNode } from "react";

import IntroLoader from "./components/system/IntroLoader";
import NotFoundPage from "./pages/NotFoundPage";
import WorkIndexPage from "./pages/WorkIndexPage";
import { projects, siteContent } from "./content/siteContent";

type SectionLabelProps = {
  children: ReactNode;
};

function SectionLabel({ children }: SectionLabelProps) {
  return <p className="section-label">{children}</p>;
}

function App() {
  const isHomeRoute = window.location.pathname === "/";
  const isWorkRoute = window.location.pathname === "/work";
  const [showIntro, setShowIntro] = useState(isHomeRoute);
  const [isHomepageRevealed, setIsHomepageRevealed] = useState(false);

  function revealHomepage() {
    setIsHomepageRevealed(true);
  }

  function completeIntro() {
    setShowIntro(false);
  }

  if (isWorkRoute) {
    return <WorkIndexPage />;
  }

  if (!isHomeRoute) {
    return <NotFoundPage />;
  }

  return (
    <>
      {showIntro ? (
        <IntroLoader
          onRevealStart={revealHomepage}
          onComplete={completeIntro}
        />
      ) : null}

      <main
        className={`portfolio ${
          isHomepageRevealed ? "portfolio--revealed" : ""
        }`}
      >
        <header className="site-header shell intro-reveal intro-reveal--nav">
          <a className="wordmark" href="#top">
            PARMBEER
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {siteContent.navigation.map((item) => (
              <a key={item.label} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <a className="button button--dark" href="#start-project">
            Start a Project
          </a>
        </header>

        <section className="hero shell" id="top">
          <p className="hero__index intro-reveal">01</p>

          <h1 className="hero__masthead intro-reveal intro-reveal--title">
            <span>PARMBEER</span>
          </h1>

          <p className="hero__location intro-reveal intro-reveal--eyebrow">
            BUILT IN BANGALORE / WORKING EVERYWHERE
          </p>

          <div className="hero__showcase intro-reveal intro-reveal--media">
            <div className="hero__grain" aria-hidden="true" />
            <img src="/assets/hero.png" alt="Abstract stacked Parmbeer mark" />
            <p className="hero__showcase-label">
              STRATEGY / EDITING / DIRECTION
            </p>
          </div>

          <div className="hero__manifesto intro-reveal intro-reveal--description">
            <p>/ STRATEGIC CONTENT</p>
            <p>/ SHORT-FORM EDITING</p>
            <p>/ CREATIVE DIRECTION</p>
          </div>

          <div className="hero__bottom intro-reveal intro-reveal--actions">
            <p className="hero__description">{siteContent.hero.description}</p>
            <a className="hero__contact" href="#start-project">
              {siteContent.hero.primaryCta} <span>↗</span>
            </a>
          </div>
        </section>

        <section className="belief shell">
          <SectionLabel>{siteContent.belief.label}</SectionLabel>

          <h2>{siteContent.belief.title}</h2>

          <p className="belief__description">
            {siteContent.belief.description}
          </p>
        </section>

        <section className="transformation shell">
          <SectionLabel>{siteContent.transformation.label}</SectionLabel>

          <h2>{siteContent.transformation.title}</h2>

          <div className="transformation__list">
            {siteContent.transformation.items.map((item) => (
              <article className="transformation__item" key={item.before}>
                <p className="micro-label">Before</p>
                <p>{item.before}</p>

                <p className="micro-label">After</p>
                <p>{item.after}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="projects shell" id="projects">
          <SectionLabel>03 — Selected Projects</SectionLabel>

          <h2>Proof, with a point of view.</h2>

          <div className="project-list">
            {projects.map((project) => (
              <article className="project-row" key={project.id}>
                <span className="project-row__number">{project.number}</span>

                <div>
                  <h3>{project.title}</h3>
                  <p>{project.client}</p>
                </div>

                <span className="project-row__category">
                  {project.category}
                </span>

                <span className="project-row__arrow">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="showreel shell">
          <SectionLabel>{siteContent.showreel.label}</SectionLabel>

          <div className="media-placeholder showreel__media">
            BRAND FILM / SHOWREEL PLACEHOLDER
          </div>

          <h2>{siteContent.showreel.title}</h2>

          <p>{siteContent.showreel.description}</p>
        </section>

        <section className="method shell" id="method">
          <SectionLabel>{siteContent.method.label}</SectionLabel>

          <h2>{siteContent.method.title}</h2>

          <div className="method__grid">
            {siteContent.method.steps.map((step) => (
              <article className="method-card" key={step.number}>
                <p className="micro-label">{step.number}</p>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="for-you shell" id="for-you">
          <SectionLabel>{siteContent.audiences.label}</SectionLabel>

          <h2>{siteContent.audiences.title}</h2>

          <div className="audience-grid">
            {siteContent.audiences.items.map((audience) => (
              <article className="audience-card" key={audience.title}>
                <h3>{audience.title}</h3>
                <p>{audience.description}</p>

                <a className="text-link" href="#start-project">
                  Start a Project <span>↗</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="about shell" id="about">
          <SectionLabel>{siteContent.about.label}</SectionLabel>

          <h2>{siteContent.about.title}</h2>

          <p className="about__description">{siteContent.about.description}</p>
        </section>

        <section className="closing shell" id="start-project">
          <blockquote>{siteContent.closing.quote}</blockquote>

          <p className="closing__signature">{siteContent.closing.signature}</p>

          <h2>{siteContent.closing.title}</h2>

          <a
            className="button button--dark"
            href="mailto:parmbeeredits@gmail.com?subject=Start%20a%20Project"
          >
            {siteContent.closing.button}
          </a>
        </section>
      </main>
    </>
  );
}

export default App;
