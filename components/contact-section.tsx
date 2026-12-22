import { EmailIcon, LinkedInIcon } from "@/components/contact-icons";
import { SectionHeading } from "@/components/section-heading";
import { contact, site } from "@/data/portfolio";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="reveal-on-scroll scroll-mt-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-8">
        <SectionHeading id="contact-heading" title={contact.heading} />
        <div className="grid gap-4 sm:grid-cols-2">
          <a
            href={`mailto:${site.email}`}
            aria-label={`Email ${site.email}`}
            className="flex items-center justify-between rounded-xl border border-border bg-card px-5 py-4 transition-colors hover:border-accent"
          >
            <span className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-accent-soft text-accent">
                <EmailIcon />
              </span>
              <span className="font-medium">{site.email}</span>
            </span>
            <span aria-hidden="true" className="text-accent">
              ↗
            </span>
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`LinkedIn ${site.linkedinLabel}`}
            className="flex items-center justify-between rounded-xl border border-border bg-card px-5 py-4 transition-colors hover:border-accent"
          >
            <span className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-accent-soft text-accent">
                <LinkedInIcon />
              </span>
              <span className="font-medium">{site.linkedinLabel}</span>
            </span>
            <span aria-hidden="true" className="text-accent">
              ↗
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
