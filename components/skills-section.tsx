import { SectionHeading } from "@/components/section-heading";
import { skillGroups } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-8">
        <SectionHeading id="skills-heading" title="Skills." />
        <div className="divide-y divide-border border-y border-border">
          {skillGroups.map((group) => (
            <article
              key={group.name}
              className="stagger-item grid gap-3 py-5 sm:grid-cols-[12rem_1fr] sm:items-start"
            >
              <h3 className="text-base font-semibold">{group.name}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="chip-pop chip-motion rounded-md bg-accent-soft px-3 py-1 text-sm text-foreground hover:bg-accent hover:text-accent-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
