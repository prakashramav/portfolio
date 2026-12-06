import { skillDomains } from "@/data/skills";
import Reveal from "@/components/animations/Reveal";

export default function EngineeringExpertise() {
  return (
    <section
      id="expertise"
      className="border-b border-border bg-surface py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
              Technical Capabilities
            </p>
            <h2
              className="mt-2 font-heading font-semibold tracking-[-0.025em] text-foreground"
              style={{ fontSize: "clamp(2rem, 3.4vw, 3rem)" }}
            >
              Engineering Expertise
            </h2>
            <p className="mt-3 text-base leading-relaxed text-secondary-text sm:text-lg">
              Languages, frameworks, and architectural disciplines applied across my deployed systems.
            </p>
          </div>
        </Reveal>

        {/* Hairline Architectural Specification Bento */}
        <Reveal delay={0.05}>
          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-12">
            {skillDomains.map((domain, idx) => (
              <div
                key={domain.id}
                className={`flex flex-col justify-between bg-background p-6 transition-colors duration-200 hover:bg-surface sm:p-8 ${domain.span}`}
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] text-muted-text">
                    <span className="text-accent">0{idx + 1}</span>
                    <span className="uppercase tracking-wider">Domain</span>
                  </div>

                  <h3 className="mt-3 font-heading text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                    {domain.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-secondary-text">
                    {domain.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 border-t border-border pt-4 font-mono text-xs text-secondary-text">
                  {domain.technologies.map((tech, tIdx) => (
                    <span key={tech} className="inline-flex items-center gap-2.5">
                      <span>{tech}</span>
                      {tIdx < domain.technologies.length - 1 && (
                        <span className="text-border" aria-hidden="true">
                          /
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
