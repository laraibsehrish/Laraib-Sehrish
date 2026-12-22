import { tickerSkills } from "@/data/portfolio";

export function SkillsTicker() {
  const items = [...tickerSkills, ...tickerSkills];

  return (
    <div
      className="ticker overflow-hidden border-y border-border py-4"
      aria-hidden="true"
    >
      <div className="ticker-track">
        {items.map((skill, index) => (
          <span
            key={`${skill}-${index}`}
            className="px-4 text-sm font-medium tracking-[0.2em] text-ticker uppercase"
          >
            {skill}
            <span className="pl-4 text-muted">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}
