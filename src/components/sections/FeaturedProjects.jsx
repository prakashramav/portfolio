import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getFeaturedProjects, getAdditionalProjects } from "@/data/projects";
import FeaturedProjectRow from "@/components/projects/FeaturedProjectRow";
import Reveal from "@/components/animations/Reveal";

export default function FeaturedProjects() {
  const featured = getFeaturedProjects();
  const additional = getAdditionalProjects();

  return (
    <section
      id="projects"
      className="border-b border-border bg-background py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
                Selected Work
              </p>
              <h2
                className="mt-2 font-heading font-semibold tracking-[-0.025em] text-foreground"
                style={{ fontSize: "clamp(2rem, 3.4vw, 3rem)" }}
              >
                Featured Projects
              </h2>
              <p className="mt-3 text-base leading-relaxed text-secondary-text sm:text-lg">
                Four flagship systems spanning governed LangGraph agent workflows, isolated Docker execution sandboxes, and full-stack Generative AI platforms.
              </p>
            </div>

            <Link
              href="/projects"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/40 hover:bg-surface-elevated md:self-auto"
            >
              <span>Browse All 8 Projects</span>
              <ArrowRight className="h-4 w-4 text-accent" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        {/* 4 Alternating Editorial Showcases */}
        <div className="mt-12 space-y-16 lg:space-y-24">
          {featured.map((project, index) => (
            <FeaturedProjectRow
              key={project.slug}
              project={project}
              index={index}
            />
          ))}
        </div>

        {/* Unified Hairline Strip for Remaining 4 Case Studies */}
        <Reveal delay={0.05}>
          <div className="mt-20">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-xs uppercase tracking-wider text-muted-text">
                Additional Full-Stack &amp; Multi-Agent Systems
              </p>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1 font-mono text-xs font-medium text-accent transition-opacity hover:opacity-80"
              >
                <span>Open Full Directory</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
              {additional.map((proj) => (
                <Link
                  key={proj.slug}
                  href={`/projects/${proj.slug}`}
                  className="group flex flex-col justify-between bg-surface p-5 transition-colors hover:bg-surface-elevated/60"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px] text-muted-text">
                      <span>{proj.number}</span>
                      <span>{proj.domains[0]}</span>
                    </div>
                    <h3 className="mt-2.5 font-heading text-base font-semibold text-foreground transition-colors group-hover:text-accent">
                      {proj.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-secondary-text">
                      {proj.tagline}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-border pt-3 font-mono text-[11px] text-muted-text">
                    <span>{proj.primaryStack.slice(0, 2).join(" · ")}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
