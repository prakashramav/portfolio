import Link from "next/link";
import { AlertTriangle, ArrowRight, ArrowUpRight, Github } from "lucide-react";

export default function ProjectLinks({
  project,
  compact = false,
  showCaseStudy = true,
}) {
  const { slug, name, links } = project;
  const buttonPad = compact ? "px-3.5 py-2 text-xs" : "px-4 py-2.5 text-xs sm:text-sm";

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center gap-2.5">
        {showCaseStudy && (
          <Link
            href={`/projects/${slug}`}
            className={`inline-flex items-center gap-1.5 rounded-xl bg-accent font-semibold text-accent-foreground transition-colors hover:bg-accent-hover ${buttonPad}`}
          >
            <span>Read case study</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        )}

        <a
          href={links.repo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${name} source code on GitHub`}
          className={`inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface font-medium text-foreground transition-colors hover:border-accent-border hover:text-accent ${buttonPad}`}
        >
          <Github className="h-3.5 w-3.5" aria-hidden="true" />
          <span>GitHub</span>
        </a>

        {links.demo && (
          <a
            href={links.demo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${name} deployment (${links.demoLabel || "Live demo"})`}
            className={`inline-flex items-center gap-1.5 rounded-xl border font-medium transition-colors ${
              links.restricted
                ? "border-warning/35 bg-warning-soft text-foreground hover:border-warning"
                : "border-border bg-surface-elevated text-foreground hover:border-accent-border hover:text-accent"
            } ${buttonPad}`}
          >
            {links.restricted && (
              <AlertTriangle className="h-3.5 w-3.5 text-warning" aria-hidden="true" />
            )}
            <span>{links.demoLabel || "Live demo"}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>

      {links.restricted && links.deploymentNote && (
        <p className="flex items-start gap-1.5 text-xs leading-relaxed text-secondary-text">
          <AlertTriangle
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-warning"
            aria-hidden="true"
          />
          <span>{links.deploymentNote}</span>
        </p>
      )}
    </div>
  );
}
