import { GraduationCap, CheckCircle2 } from "lucide-react";
import { profile } from "@/data/profile";
import Reveal from "@/components/animations/Reveal";

export default function EducationTimeline() {
  return (
    <section
      id="education"
      className="border-b border-border bg-surface py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
              Background &amp; Milestones
            </p>
            <h2
              className="mt-2 font-heading font-semibold tracking-[-0.025em] text-foreground"
              style={{ fontSize: "clamp(2rem, 3.4vw, 3rem)" }}
            >
              Education &amp; Engineering Journey
            </h2>
            <p className="mt-3 text-base leading-relaxed text-secondary-text sm:text-lg">
              Academic foundation in Computer Science and AI/ML paired with independent systems building and verified test suites.
            </p>
          </div>
        </Reveal>

        {/* Minimal Vertical Timeline */}
        <div className="mt-12 space-y-8 border-l border-border pl-6 sm:pl-8">
          {profile.education.map((entry, idx) => (
            <Reveal key={entry.title} delay={idx * 0.06}>
              <div className="relative rounded-xl border border-border bg-background p-6 sm:p-7">
                <span
                  className="absolute top-7 -left-[31px] flex h-3 w-3 items-center justify-center rounded-full border-2 border-accent bg-surface sm:-left-[39px]"
                  aria-hidden="true"
                />

                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-accent">
                    <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{entry.period}</span>
                  </span>
                  <span className="font-mono text-xs text-muted-text">
                    {entry.location}
                  </span>
                </div>

                <h3 className="mt-3 font-heading text-xl font-semibold text-foreground">
                  {entry.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-secondary-text">
                  {entry.organization}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-secondary-text">
                  {entry.description}
                </p>

                <ul className="mt-4 space-y-2 border-t border-border pt-4">
                  {entry.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-secondary-text sm:text-sm"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Unified Verified Engineering Ledger */}
        <Reveal delay={0.08}>
          <div className="mt-14">
            <p className="mb-4 font-mono text-xs font-medium uppercase tracking-widest text-muted-text">
              Verified Engineering Evidence
            </p>
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
              {profile.verifiedAchievements.map((item) => (
                <div key={item.label} className="bg-background p-5 sm:p-6">
                  <div className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    {item.metric}
                  </div>
                  <div className="mt-1.5 text-sm font-medium text-foreground">
                    {item.label}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-secondary-text">
                    {item.source}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
