import { SectionHeading } from "@/components/section-heading";
import { featuredProjects, moreProjects } from "@/data/portfolio";

function StackList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="chip-pop chip-motion rounded-md border border-border px-3 py-1 text-xs tracking-wide text-muted uppercase hover:border-accent hover:text-accent"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-8">
        <SectionHeading id="projects-heading" title="Projects." />
        <div className="space-y-6">
          {featuredProjects.map((project) => (
            <article
              key={project.name}
              className="stagger-item hover-lift rounded-xl border border-border bg-card p-6 sm:p-8"
            >
              <p className="featured-badge text-sm font-medium tracking-wide text-accent uppercase">
                Featured
              </p>
              <h3 className="mt-2 text-2xl font-semibold text-heading-muted sm:text-3xl">
                {project.name}
              </h3>
              <StackList items={project.stack} />
              <ul className="mt-5 space-y-2 text-sm leading-6 text-muted">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {moreProjects.map((project) => (
            <article
              key={project.name}
              className="stagger-item hover-lift rounded-xl border border-border bg-card p-5"
            >
              <h3 className="text-lg font-semibold text-heading-muted">
                {project.name}
              </h3>
              <StackList items={project.stack} />
              <ul className="mt-4 space-y-2 text-sm leading-6 text-muted">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
