import Image from "next/image";
import { SectionHeading } from "@/components/section-heading";
import { about } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-8">
        <SectionHeading id="about-heading" title="About." />
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,18rem)_1fr]">
          <div className="reveal-from-left hover-lift relative mx-auto h-56 w-56 overflow-hidden rounded-sm border-2 border-accent lg:mx-0 lg:h-72 lg:w-72">
            <Image
              src={about.photo.src}
              alt={about.photo.alt}
              fill
              sizes="(max-width: 1024px) 224px, 288px"
              className="object-cover object-[28%_center]"
            />
          </div>
          <div className="reveal-from-right space-y-4 text-base leading-7 text-muted">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
