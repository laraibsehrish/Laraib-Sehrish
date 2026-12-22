import Image from "next/image";
import { EmailIcon, LinkedInIcon } from "@/components/contact-icons";
import { hero, site } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative scroll-mt-24 overflow-hidden"
    >
      <div aria-hidden="true" className="hero-orb hero-orb-a" />
      <div aria-hidden="true" className="hero-orb hero-orb-b" />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-8 lg:grid-cols-2 lg:py-24">
        <div className="hero-photo relative mx-auto h-72 w-72 sm:h-80 sm:w-80">
          <div className="hero-float relative h-full w-full">
            <div className="absolute inset-6 overflow-hidden rounded-sm">
              <Image
                src={hero.photo.src}
                alt={hero.photo.alt}
                fill
                preload
                sizes="(max-width: 640px) 240px, 272px"
                className="object-cover object-[center_18%]"
              />
            </div>
            <div
              aria-hidden="true"
              className="hero-frame pointer-events-none absolute inset-6 rounded-sm border-2 border-accent"
            />
            <p
              aria-hidden="true"
              className="hero-mark absolute right-0 bottom-0 font-mono text-5xl font-semibold text-accent"
            >
              {"</>"}
            </p>
          </div>
        </div>
        <div>
          <h1
            id="hero-heading"
            className="reveal-hero text-4xl font-semibold tracking-tight sm:text-6xl"
          >
            {hero.greeting}
          </h1>
          <p className="reveal-hero reveal-hero-delay-1 mt-2 text-3xl font-semibold text-heading-muted sm:text-5xl">
            {hero.role}
            <span aria-hidden="true" className="role-caret" />
          </p>
          <p className="reveal-hero reveal-hero-delay-2 mt-6 max-w-xl text-base leading-7 text-muted">
            {hero.summary}
          </p>
          <div className="reveal-hero reveal-hero-delay-3 mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="btn-motion inline-flex h-11 items-center justify-center rounded-md bg-accent px-5 text-sm font-medium text-accent-foreground hover:opacity-90"
            >
              View projects
            </a>
            <a
              href={`mailto:${site.email}`}
              aria-label={`Email ${site.email}`}
              className="btn-motion inline-flex h-11 w-11 items-center justify-center rounded-md border border-border hover:border-accent hover:text-accent"
            >
              <EmailIcon />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="btn-motion inline-flex h-11 w-11 items-center justify-center rounded-md border border-border hover:border-accent hover:text-accent"
            >
              <LinkedInIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
