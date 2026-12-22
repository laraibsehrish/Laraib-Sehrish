import { SectionHeading } from "@/components/section-heading";
import { education } from "@/data/portfolio";

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-8">
        <SectionHeading id="education-heading" title="Education." />
        <article className="stagger-item hover-lift flex flex-col gap-4 rounded-xl border border-border bg-card px-5 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <span
              aria-hidden="true"
              className="edu-badge mt-1 inline-flex h-10 w-10 items-center justify-center rounded-md bg-accent-soft font-mono text-sm text-accent"
            >
              IT
            </span>
            <div>
              <h3 className="text-lg font-semibold">{education.degree}</h3>
              <p className="mt-1 text-sm text-muted">{education.school}</p>
            </div>
          </div>
          <p className="text-sm text-muted">
            <time dateTime={education.start}>{education.startLabel}</time>
            {" – "}
            <time dateTime={education.end}>{education.endLabel}</time>
          </p>
        </article>
      </div>
    </section>
  );
}
