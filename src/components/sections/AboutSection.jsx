import { profile } from "@/data/profile";
import { skillDomains } from "@/data/skills";

export default function AboutSection() {
  const { about } = profile;

  return (
    <section
      id="about"
      className="border-b border-border bg-surface/50 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative */}
          <div className="min-w-0 lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
              {about.eyebrow}
            </p>
            <h2
              className="mt-2 font-heading font-bold tracking-[-0.025em] text-foreground leading-[1.15]"
              style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)" }}
            >
              {about.title}
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-secondary-text sm:text-base">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Right Snapshot Card */}
          <div className="min-w-0 lg:col-span-5">
            <div className="soft-card rounded-2xl p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                  Profile Summary
                </span>
                <span className="font-mono text-xs text-muted-text">
                  {profile.location}
                </span>
              </div>

              <dl className="mt-5 divide-y divide-border">
                {about.facts.map((fact) => (
                  <div key={fact.label} className="py-3.5 first:pt-0 last:pb-0">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-text">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium leading-relaxed text-foreground">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Core Technical Stack */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillDomains.map((domain) => (
            <div
              key={domain.id}
              className="soft-card flex flex-col justify-between rounded-2xl p-5"
            >
              <h3 className="font-heading text-base font-bold text-foreground">
                {domain.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {domain.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-lg border border-border bg-surface-elevated/70 px-2.5 py-1 font-mono text-[11px] text-secondary-text"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
