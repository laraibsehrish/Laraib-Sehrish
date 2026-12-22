import { SectionHeading } from "@/components/section-heading";
import { experience } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-8">
        <SectionHeading id="experience-heading" title="Experience." />
        <ol className="timeline space-y-12">
          {experience.map((job) => (
            <li
              key={`${job.company}-${job.start}`}
              className="stagger-item timeline-item grid gap-4 md:grid-cols-[11rem_1fr]"
            >
              <p className="text-sm font-medium text-accent">
                <time dateTime={job.start}>{job.startLabel}</time>
                {" – "}
                {job.end ? (
                  <time dateTime={job.end}>{job.endLabel}</time>
                ) : (
                  job.endLabel
                )}
              </p>
              <div>
                <h3 className="text-xl font-semibold text-heading-muted">
                  {job.role} | {job.company}
                </h3>
                <ul className="mt-4 space-y-2 text-sm leading-6 text-muted">
                  {job.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
