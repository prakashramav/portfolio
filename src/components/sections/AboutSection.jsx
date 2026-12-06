import { profile } from "@/data/profile";
import Reveal from "@/components/animations/Reveal";

export default function AboutSection() {
  const { about } = profile;

  return (
    <section
      id="about"
      className="border-b border-border bg-background py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative */}
          <div className="min-w-0 lg:col-span-7">
            <Reveal>
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
                {about.eyebrow}
              </p>
              <h2
                className="mt-2 font-heading font-semibold tracking-[-0.025em] text-foreground leading-[1.15]"
                style={{ fontSize: "clamp(1.85rem, 3.2vw, 2.75rem)" }}
              >
                {about.title}
              </h2>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-secondary-text sm:text-[17px]">
                {about.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10 divide-y divide-border border-y border-border">
                {about.principles.map((pillar, i) => (
                  <div
                    key={pillar.title}
                    className="grid gap-2 py-4 sm:grid-cols-12 sm:gap-4"
                  >
                    <div className="flex items-baseline gap-3 sm:col-span-4">
                      <span className="font-mono text-xs text-accent">
                        0{i + 1}
                      </span>
                      <h3 className="font-heading text-sm font-semibold text-foreground">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-xs leading-relaxed text-secondary-text sm:col-span-8 sm:text-sm">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right Snapshot Ledger */}
          <div className="min-w-0 lg:col-span-5">
            <Reveal delay={0.08}>
              <div className="rounded-xl border border-border bg-surface p-6 sm:p-7">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                    Engineering Snapshot
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-success">
                    <span className="h-1.5 w-1.5 rounded-full bg-success" />
                    <span>Bengaluru, IN</span>
                  </span>
                </div>

                <dl className="mt-5 divide-y divide-border">
                  {about.currentFocus.map((item) => (
                    <div key={item.label} className="py-4 first:pt-0 last:pb-0">
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-text">
                        {item.label}
                      </dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-foreground">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
