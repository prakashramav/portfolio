"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import HeroVisual from "@/components/hero/HeroVisual";
import { profile } from "@/data/profile";

const socialLinks = [
  { name: "GitHub", href: profile.socials.github.url, external: true },
  { name: "LinkedIn", href: profile.socials.linkedin.url, external: true },
  { name: "LeetCode", href: profile.socials.leetcode.url, external: true },
  { name: "Email", href: profile.socials.email.url, external: false },
];

export default function Hero() {
  const prefersReduced = useReducedMotion();

  const fadeProps = (delay = 0) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section
      id="hero"
      className="relative border-b border-border bg-background"
    >
      <div
        className="pointer-events-none absolute inset-0 hairline-grid opacity-[0.22] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_15%,#000_35%,transparent_100%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1280px] px-5 pt-14 pb-20 sm:px-8 sm:pt-22 sm:pb-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="min-w-0 lg:col-span-7">
            <motion.div
              {...fadeProps(0)}
              className="mb-7 flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-border pb-3 font-mono text-[11px] uppercase tracking-wider"
            >
              <span className="inline-flex items-center gap-2 text-foreground">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-success"
                  aria-hidden="true"
                />
                <span>{profile.availability}</span>
              </span>
              <span className="text-muted-text hidden sm:inline">
                &middot; {profile.location}
              </span>
            </motion.div>

            <motion.h1
              {...fadeProps(0.05)}
              className="font-heading font-semibold tracking-[-0.035em] text-foreground leading-[1.02]"
              style={{ fontSize: "clamp(2.65rem, 5.4vw, 5.1rem)" }}
            >
              {profile.heroHeadline}
              <span className="mt-1.5 block text-secondary-text">
                {profile.heroSubheadline}
              </span>
            </motion.h1>

            <motion.p
              {...fadeProps(0.1)}
              className="mt-6 max-w-xl text-base leading-relaxed text-secondary-text sm:text-[18px]"
            >
              {profile.heroDescription}
            </motion.p>

            <motion.p
              {...fadeProps(0.14)}
              className="mt-3 font-mono text-xs text-muted-text sm:text-[13px]"
            >
              {profile.fullName} &mdash; {profile.educationLine}
            </motion.p>

            <motion.div
              {...fadeProps(0.18)}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-foreground px-5 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/resume"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent/40 hover:bg-surface-elevated"
              >
                <span>Download Resume</span>
                <ArrowDown className="h-4 w-4 text-accent" aria-hidden="true" />
              </Link>
            </motion.div>

            <motion.div
              {...fadeProps(0.22)}
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-muted-text"
              aria-label="Social links"
            >
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target={social.external ? "_blank" : undefined}
                  rel={social.external ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-1 text-secondary-text underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-accent"
                >
                  <span>{social.name}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right Column */}
          <motion.div {...fadeProps(0.12)} className="min-w-0 lg:col-span-5">
            <HeroVisual />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
