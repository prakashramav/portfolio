import Link from "next/link";
import { Github, Linkedin, Mail, Code2, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-surface font-mono text-xs font-semibold text-accent">
                {profile.monogram}
              </span>
              <span className="text-sm font-semibold text-foreground">
                {profile.fullName}
              </span>
            </div>
            <p className="text-xs text-secondary-text">
              {profile.educationLine}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-secondary-text"
          >
            <Link href="/" className="transition-colors hover:text-foreground">
              Home
            </Link>
            <Link
              href="/projects"
              className="transition-colors hover:text-foreground"
            >
              All Projects
            </Link>
            <Link
              href="/resume"
              className="transition-colors hover:text-foreground"
            >
              Resume
            </Link>
            <Link
              href="/#about"
              className="transition-colors hover:text-foreground"
            >
              About
            </Link>
            <Link
              href="/#contact"
              className="transition-colors hover:text-foreground"
            >
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={profile.socials.github.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-secondary-text transition-colors hover:border-accent/40 hover:text-foreground"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profile.socials.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-secondary-text transition-colors hover:border-accent/40 hover:text-foreground"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profile.socials.leetcode.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-secondary-text transition-colors hover:border-accent/40 hover:text-foreground"
            >
              <Code2 className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profile.socials.email.url}
              aria-label="Send email"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface px-3 text-xs font-medium text-secondary-text transition-colors hover:border-accent/40 hover:text-foreground"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Email</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-text sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono">
            &copy; {year} {profile.fullName}. Built with Next.js App Router &amp; Tailwind CSS.
          </p>
          <p className="font-mono">Bengaluru, India · UTC+05:30</p>
        </div>
      </div>
    </footer>
  );
}
