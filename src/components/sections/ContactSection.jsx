"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { profile } from "@/data/profile";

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

  const socialItems = [
    {
      label: "GitHub",
      handle: profile.socials.github.handle,
      url: profile.socials.github.url,
      icon: Github,
    },
    {
      label: "LinkedIn",
      handle: `/${profile.socials.linkedin.handle}`,
      url: profile.socials.linkedin.url,
      icon: Linkedin,
    },
    {
      label: "LeetCode",
      handle: profile.socials.leetcode.handle,
      url: profile.socials.leetcode.url,
      icon: Code2,
    },
    {
      label: "CodeChef",
      handle: profile.socials.codechef.handle,
      url: profile.socials.codechef.url,
      icon: Code2,
    },
    {
      label: "GeeksforGeeks",
      handle: profile.socials.geeksforgeeks.handle,
      url: profile.socials.geeksforgeeks.url,
      icon: Code2,
    },
  ];

  return (
    <section id="contact" className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="soft-card rounded-3xl p-6 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                Contact
              </p>
              <h2
                className="mt-2 font-heading font-bold tracking-[-0.025em] text-foreground leading-[1.1]"
                style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.75rem)" }}
              >
                Let&apos;s build something together.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-secondary-text sm:text-base">
                Open to software engineering and applied AI internships, engineering collaborations, and full-stack product builds.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={profile.socials.email.url}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send email</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-border bg-surface-elevated px-4 py-2.5 font-mono text-xs font-medium text-foreground transition-colors hover:border-accent-border hover:text-accent"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                      <span>Copied email</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-muted-text" aria-hidden="true" />
                      <span>{profile.email}</span>
                    </>
                  )}
                </button>

                <Link
                  href="/resume"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent-border hover:text-accent"
                >
                  <FileText className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>Résumé</span>
                </Link>
              </div>

              <span className="sr-only" aria-live="polite">
                {copied ? "Email address copied to clipboard." : ""}
              </span>
            </div>

            <div className="min-w-0 divide-y divide-border rounded-2xl border border-border bg-background/60 px-5 lg:col-span-5">
              {socialItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[48px] items-center justify-between gap-3 py-3.5 text-sm text-foreground transition-colors hover:text-accent"
                  >
                    <span className="inline-flex shrink-0 items-center gap-3">
                      <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                      <span className="font-medium">{item.label}</span>
                    </span>
                    <span className="inline-flex min-w-0 items-center gap-1.5 font-mono text-xs text-muted-text group-hover:text-accent">
                      <span className="truncate">{item.handle}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
