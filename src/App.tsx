import { useEffect, useRef, useState, type ReactNode } from "react";

import IntroLoader from "./components/system/IntroLoader";
import NotFoundPage from "./pages/NotFoundPage";
import WorkIndexPage from "./pages/WorkIndexPage";
import { projects, siteContent } from "./content/siteContent";

type SectionLabelProps = { children: ReactNode };

function SectionLabel({ children }: SectionLabelProps) {
  return <p className="section-label">{children}</p>;
}

function App() {
  const pathname = window.location.pathname;
  const isHomeRoute = pathname === "/";
  const isWorkRoute = pathname === "/work";
  const [showIntro, setShowIntro] = useState(isHomeRoute);
  const [isHomepageRevealed, setIsHomepageRevealed] = useState(false);
  const portfolioRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const portfolio = portfolioRef.current;

    if (!isHomeRoute || !portfolio || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    let animationFrame = 0;

    const updateHeroTitle = () => {
      const progress = Math.min(window.scrollY / 32, 1);
      portfolio.style.setProperty("--hero-scroll-progress", progress.toFixed(3));
      animationFrame = 0;
    };

    const onScroll = () => {
      if (!animationFrame) {
        animationFrame = window.requestAnimationFrame(updateHeroTitle);
      }
    };

    updateHeroTitle();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, [isHomeRoute]);

  if (isWorkRoute) return <WorkIndexPage />;
  if (!isHomeRoute) return <NotFoundPage />;

  return (
    <>
      {showIntro ? (
        <IntroLoader
          onRevealStart={() => setIsHomepageRevealed(true)}
          onComplete={() => setShowIntro(false)}
        />
      ) : null}

      <main ref={portfolioRef} className={`portfolio ${isHomepageRevealed ? "portfolio--revealed" : ""}`}>
        <header className="site-header page-rail intro-reveal intro-reveal--nav">
          <a className="wordmark" href="#top" aria-label="Parmbeer home">
            PARMBEER
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {siteContent.navigation.map((item) => (
              <a key={item.label} href={item.href}>{item.label}</a>
            ))}
          </nav>

          <a className="button button--dark" href="#start-project">Work together</a>
        </header>

        <section className="hero" id="top">
          <div className="hero__stage page-rail">
            <p className="hero__index intro-reveal intro-reveal--eyebrow">Independent / 2026</p>
            <p className="hero__kicker intro-reveal intro-reveal--eyebrow">{siteContent.hero.kicker}</p>

            <h1 className="hero__title intro-reveal intro-reveal--title">{siteContent.hero.title}</h1>

            <figure className="hero__portrait intro-reveal intro-reveal--media">
              <img
                src="/assets/portrait/parmbeer-hero.jpg"
                alt="Parmbeer Singh, strategic content partner"
              />
              <figcaption>
                <span>{siteContent.name}</span>
                <span>{siteContent.role} / Video editor</span>
                <span>{siteContent.location}</span>
              </figcaption>
            </figure>

            <div className="hero__service-list intro-reveal intro-reveal--description" aria-label="Services">
              {siteContent.hero.services.map((service) => (
                <p key={service}>/{service}</p>
              ))}
            </div>

            <div className="hero__brief intro-reveal intro-reveal--actions">
              <p>{siteContent.hero.description}</p>
              <div className="hero__actions">
                <a className="button button--dark" href="#start-project">{siteContent.hero.primaryCta}</a>
                <a className="text-link" href="#approach">{siteContent.hero.secondaryCta} <span>↓</span></a>
              </div>
            </div>
          </div>
        </section>

        <section className="belief page-rail">
          <SectionLabel>{siteContent.belief.label}</SectionLabel>
          <h2>{siteContent.belief.title}</h2>
          <p className="belief__description">{siteContent.belief.description}</p>
        </section>

        <section className="transformation page-rail" id="approach">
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

        <section className="projects page-rail" id="projects">
          <div className="section-heading-row">
            <SectionLabel>{siteContent.showreel.label}</SectionLabel>
            <a className="text-link" href="/work">View work index <span>↗</span></a>
          </div>
          <h2>{siteContent.showreel.title}</h2>
          <div className="project-list">
            {projects.map((project) => (
              <a className="project-row" href="/work" key={project.id}>
                <span className="project-row__number">{project.number}</span>
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                </div>
                <span className="project-row__category">{project.category}</span>
                <span className="project-row__arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
          <p className="projects__note">{siteContent.showreel.description}</p>
        </section>

        <section className="method page-rail" id="method">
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

        <section className="for-you page-rail" id="for-founders">
          <SectionLabel>{siteContent.audiences.label}</SectionLabel>
          <h2>{siteContent.audiences.title}</h2>
          <div className="audience-grid">
            {siteContent.audiences.items.map((audience) => (
              <article className="audience-card" key={audience.title}>
                <h3>{audience.title}</h3>
                <p>{audience.description}</p>
                <a className="text-link" href="#start-project">Start a project <span>↗</span></a>
              </article>
            ))}
          </div>
        </section>

        <section className="about page-rail" id="about">
          <SectionLabel>{siteContent.about.label}</SectionLabel>
          <h2>{siteContent.about.title}</h2>
          <p className="about__description">{siteContent.about.description}</p>
        </section>

        <section className="closing page-rail" id="start-project">
          <blockquote>{siteContent.closing.quote}</blockquote>
          <p className="closing__signature">{siteContent.closing.signature}</p>
          <h2>{siteContent.closing.title}</h2>
          <a className="button button--dark" href="mailto:parmbeeredits@gmail.com?subject=Start%20a%20Project">
            {siteContent.closing.button}
          </a>
        </section>
      </main>
    </>
  );
}

export default App;
