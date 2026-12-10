import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Github } from "lucide-react";
import HeroLayersIllustration from "@/components/hero/HeroLayersIllustration";
import { profile } from "@/data/profile";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative border-b border-border bg-background lavender-glow"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="min-w-0 lg:col-span-6">
            <div className="inline-flex max-w-full items-center gap-2 rounded-2xl border border-accent-border bg-surface px-3.5 py-1.5 text-xs font-medium text-secondary-text shadow-xs sm:rounded-full">
              <span className="h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              <span>{profile.educationShort}</span>
            </div>

            <h1
              className="mt-6 font-heading font-bold tracking-[-0.035em] text-foreground leading-[1.06]"
              style={{ fontSize: "clamp(2.25rem, 4.6vw, 3.75rem)" }}
            >
              {profile.heroHeadline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-secondary-text sm:text-lg">
              {profile.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
              >
                <span>Explore projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href={profile.socials.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent-border hover:text-accent"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column */}
          <div className="min-w-0 lg:col-span-6">
            <HeroLayersIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}
