import { projects, siteContent } from "../content/siteContent";

function WorkIndexPage() {
  return (
    <main className="work-index">
      <header className="site-header shell">
        <a className="wordmark" href="/">
          PARMBEER
        </a>

        <p className="work-index__header-label">Selected projects</p>

        <a className="button button--dark" href="/#start-project">
          Start a Project
        </a>
      </header>

      <section className="work-index__hero shell">
        <p className="section-label">01 — Work index</p>
        <h1>Proof, with a point of view.</h1>
        <p>
          A select record of strategic short-form editing, creative direction,
          and editorial partnership.
        </p>
      </section>

      <section className="work-index__list shell" aria-label="Selected projects">
        {projects.map((project) => (
          <article className="work-index__row" key={project.id}>
            <p className="work-index__number">{project.number}</p>

            <div className="work-index__project">
              <p className="micro-label">{project.client}</p>
              <h2>{project.title}</h2>
              <p>{project.summary}</p>
            </div>

            <p className="work-index__category">{project.category}</p>

            <p className="work-index__status">
              {project.status === "ready" ? "View project ↗" : "Case study in edit"}
            </p>
          </article>
        ))}
      </section>

      <footer className="work-index__footer shell">
        <p>{siteContent.location}</p>
        <a className="text-link" href="/#start-project">
          {siteContent.hero.primaryCta} <span>↗</span>
        </a>
      </footer>
    </main>
  );
}

export default WorkIndexPage;
