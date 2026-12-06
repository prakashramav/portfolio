import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Github } from "lucide-react";
import BrowserFrame from "@/components/projects/BrowserFrame";
import Reveal from "@/components/animations/Reveal";

export default function FeaturedProjectRow({ project, index }) {
  const reversed = index % 2 === 1;

  return (
    <Reveal delay={0.04}>
      <article className="grid items-center gap-8 border-t border-border pt-12 lg:grid-cols-12 lg:gap-12 lg:pt-16">
        {/* Product Screenshot Preview */}
        <div
          className={`min-w-0 lg:col-span-7 ${
            reversed ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <BrowserFrame
            image={project.image}
            alt={project.imageAlt}
            demoUrl={project.links.demo}
            projectName={project.name}
            screenshotNote={project.screenshotNote}
            href={`/projects/${project.slug}`}
            ariaLabel={`Read engineering case study for ${project.name}`}
            priority={index < 2}
            sizes="(max-width: 1024px) 100vw, 58vw"
          />
        </div>

        {/* Editorial Narrative */}
        <div
          className={`flex min-w-0 flex-col lg:col-span-5 ${
            reversed ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <div className="mb-3 flex items-center gap-2.5 font-mono text-xs">
            <span className="font-semibold text-accent">{project.number}</span>
            <span className="text-muted-text" aria-hidden="true">
              /
            </span>
            <span className="uppercase tracking-wider text-muted-text">
              {project.categoryLabel}
            </span>
          </div>

          <h3 className="font-heading text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl">
            <Link
              href={`/projects/${project.slug}`}
              className="transition-colors hover:text-accent"
            >
              {project.name}
            </Link>
          </h3>

          <p className="mt-2 text-sm font-medium text-foreground sm:text-base">
            {project.tagline}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-secondary-text">
            {project.shortDescription}
          </p>

          {/* Top 3 Verified Highlights */}
          <ul className="mt-5 space-y-2">
            {project.highlights.slice(0, 3).map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 text-xs leading-relaxed text-secondary-text sm:text-sm"
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          {/* Inline Primary Stack */}
          <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted-text">
            {project.primaryStack.map((tech, idx) => (
              <span key={tech} className="inline-flex items-center gap-2">
                <span className="text-secondary-text">{tech}</span>
                {idx < project.primaryStack.length - 1 && (
                  <span aria-hidden="true">&middot;</span>
                )}
              </span>
            ))}
          </div>

          {/* Clear Visual Hierarchy Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border pt-5">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-4 py-2 text-xs font-medium text-background transition-opacity hover:opacity-90 sm:text-sm"
            >
              <span>View Case Study</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent sm:text-sm"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={project.links.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-secondary-text transition-colors hover:text-foreground sm:text-sm"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
