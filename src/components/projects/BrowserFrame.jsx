import Image from "next/image";
import Link from "next/link";
import { ExternalLink, ShieldAlert } from "lucide-react";

function formatDomain(url) {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

export default function BrowserFrame({
  image,
  alt,
  demoUrl,
  projectName,
  screenshotNote,
  href,
  ariaLabel,
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 720px",
}) {
  const domain = formatDomain(demoUrl);

  const viewportContent = (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-background">
      {image ? (
        <Image
          src={image}
          alt={alt}
          width={1440}
          height={900}
          priority={priority}
          sizes={sizes}
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover/frame:scale-[1.015]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-4 text-center hairline-grid sm:p-6">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-accent">
            <ShieldAlert className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="max-w-sm space-y-1.5 rounded-lg border border-border bg-surface/95 p-3.5 backdrop-blur-sm sm:p-4">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-accent sm:text-[11px]">
              Preview Unavailable in Automated Capture
            </p>
            <p className="text-sm font-semibold text-foreground">
              {projectName}
            </p>
            <p className="text-xs leading-relaxed text-secondary-text">
              {screenshotNote ||
                "Automated headless capture could not render a preview for this deployment."}
            </p>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="group/frame w-full min-w-0 overflow-hidden rounded-xl border border-border bg-surface shadow-[0_18px_50px_-20px_rgba(0,0,0,0.18)] transition-colors duration-300 hover:border-accent/40 dark:shadow-[0_24px_64px_-24px_rgba(0,0,0,0.75)]">
      {/* Slim Browser Bar */}
      <div className="flex h-9 items-center justify-between gap-3 border-b border-border bg-surface-elevated/60 px-3.5 sm:px-4">
        <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-border" />
          <span className="h-2 w-2 rounded-full bg-border" />
          <span className="h-2 w-2 rounded-full bg-border" />
        </div>

        <span className="min-w-0 truncate font-mono text-[11px] text-muted-text">
          {domain}
        </span>

        <a
          href={demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open live deployment for ${projectName}`}
          className="shrink-0 text-muted-text transition-colors hover:text-foreground"
        >
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      {href ? (
        <Link
          href={href}
          aria-label={ariaLabel || `Read case study for ${projectName}`}
          className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
        >
          {viewportContent}
        </Link>
      ) : (
        viewportContent
      )}
    </div>
  );
}
