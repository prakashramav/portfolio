"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { profile } from "@/data/profile";
import Reveal from "@/components/animations/Reveal";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <section id="contact" className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="min-w-0 lg:col-span-7">
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
                Get In Touch
              </p>

              <h2
                className="mt-3 font-heading font-semibold tracking-[-0.03em] text-foreground leading-[1.06]"
                style={{ fontSize: "clamp(2.15rem, 4vw, 3.5rem)" }}
              >
                Let&apos;s build something meaningful.
              </h2>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-secondary-text sm:text-lg">
                I&apos;m open to software engineering internships, AI engineering opportunities, and interesting collaborations.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={profile.socials.email.url}
                  className="inline-flex items-center gap-2 rounded-lg bg-foreground px-5 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send Email</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-3 font-mono text-xs font-medium text-foreground transition-colors hover:border-accent/40 hover:bg-surface-elevated"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-success"
                        aria-hidden="true"
                      />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy
                        className="h-3.5 w-3.5 text-muted-text"
                        aria-hidden="true"
                      />
                      <span>{profile.email}</span>
                    </>
                  )}
                </button>

                <Link
                  href="/resume"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent/40 hover:bg-surface-elevated"
                >
                  <span>Resume</span>
                  <ArrowDown className="h-4 w-4 text-accent" aria-hidden="true" />
                </Link>
              </div>

              <span className="sr-only" aria-live="polite">
                {copied ? "Email address copied to clipboard." : ""}
              </span>
            </div>

            <div className="min-w-0 divide-y divide-border border-y border-border lg:col-span-5">
              <a
                href={profile.socials.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-4 text-sm text-foreground transition-colors hover:text-accent"
              >
                <span className="inline-flex shrink-0 items-center gap-3">
                  <Linkedin className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span className="font-medium">LinkedIn</span>
                </span>
                <span className="inline-flex min-w-0 items-center gap-1.5 font-mono text-xs text-muted-text group-hover:text-foreground">
                  <span className="truncate">/{profile.socials.linkedin.handle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </span>
              </a>

              <a
                href={profile.socials.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-4 text-sm text-foreground transition-colors hover:text-accent"
              >
                <span className="inline-flex shrink-0 items-center gap-3">
                  <Github className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span className="font-medium">GitHub</span>
                </span>
                <span className="inline-flex min-w-0 items-center gap-1.5 font-mono text-xs text-muted-text group-hover:text-foreground">
                  <span className="truncate">{profile.socials.github.handle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </span>
              </a>

              <a
                href={profile.socials.leetcode.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-4 text-sm text-foreground transition-colors hover:text-accent"
              >
                <span className="inline-flex shrink-0 items-center gap-3">
                  <span className="w-4 text-center font-mono text-xs font-bold text-accent">
                    LC
                  </span>
                  <span className="font-medium">LeetCode</span>
                </span>
                <span className="inline-flex min-w-0 items-center gap-1.5 font-mono text-xs text-muted-text group-hover:text-foreground">
                  <span className="truncate">{profile.socials.leetcode.handle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
