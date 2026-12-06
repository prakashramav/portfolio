"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Code2, Github, Linkedin, Trophy } from "lucide-react";
import { profile } from "@/data/profile";
import Reveal from "@/components/animations/Reveal";

const initialStats = {
  github: {
    username: "prakashramav",
    publicRepos: 123,
    followers: 1,
    recentRepos: [],
    topLanguages: [],
    source: "snapshot",
  },
  leetcode: {
    username: "ArjunRathod01",
    totalSolved: 143,
    easySolved: 66,
    mediumSolved: 68,
    hardSolved: 9,
    ranking: "1,221,819",
    source: "snapshot",
  },
  codechef: {
    username: "ms240410700098",
    name: "Ramavath Prakash",
    league: "Rookie League",
    rating: null,
    source: "snapshot",
  },
  geeksforgeeks: {
    username: "ramavama78",
    name: "Ramavath Prakash",
    score: 11,
    problemsSolved: 5,
    source: "snapshot",
  },
};

const featuredRepos = [
  {
    name: "Autonomous_Operations_Agent",
    description:
      "LangGraph StateGraph + 5 MCP servers with RBAC, approval gates, and SHA-256 audit log.",
    language: "Python · FastAPI",
    url: "https://github.com/prakashramav/Autonomous_Operations_Agent",
  },
  {
    name: "AutoDev-Agent",
    description:
      "Autonomous coding agent running bounded self-healing tests in Docker sandboxes.",
    language: "Python · TypeScript",
    url: "https://github.com/prakashramav/AutoDev-Agent",
  },
  {
    name: "resolution_agent",
    description:
      "Multi-agent support resolution with IDOR, injection, and PII guardrails (49 tests).",
    language: "Python · Next.js",
    url: "https://github.com/prakashramav/resolution_agent",
  },
  {
    name: "ResumeAI",
    description:
      "Full-stack AI resume builder and ATS keyword optimizer with PDFKit export.",
    language: "JavaScript · Express",
    url: "https://github.com/prakashramav/ResumeAI",
  },
];

const langColors = [
  "bg-accent",
  "bg-foreground",
  "bg-secondary-text",
  "bg-muted-text",
  "bg-border",
];

export default function CodingActivity() {
  const [stats, setStats] = useState(initialStats);

  useEffect(() => {
    let active = true;
    fetch("/api/coding-stats")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data) {
          setStats((prev) => ({ ...prev, ...data }));
        }
      })
      .catch(() => {
        // Keep verified snapshot silently
      });

    return () => {
      active = false;
    };
  }, []);

  const lcTotal = Math.max(stats.leetcode.totalSolved, 1);
  const easyPct = (stats.leetcode.easySolved / lcTotal) * 100;
  const mediumPct = (stats.leetcode.mediumSolved / lcTotal) * 100;
  const hardPct = (stats.leetcode.hardSolved / lcTotal) * 100;

  return (
    <section
      id="coding"
      className="border-b border-border bg-background py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
                Code &amp; Problem Solving
              </p>
              <h2
                className="mt-2 font-heading font-semibold tracking-[-0.025em] text-foreground"
                style={{ fontSize: "clamp(2rem, 3.4vw, 3rem)" }}
              >
                GitHub &amp; Coding Profiles
              </h2>
              <p className="mt-3 text-base leading-relaxed text-secondary-text sm:text-lg">
                Open-source repositories alongside regular data structures and algorithmic practice in Java.
              </p>
            </div>

            <a
              href={profile.socials.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/40 hover:bg-surface-elevated md:self-auto"
            >
              <Github className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>View GitHub Profile</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-12">
          {/* GitHub Activity & Repositories (7 cols) */}
          <Reveal delay={0.04} className="min-w-0 lg:col-span-7">
            <div className="flex h-full min-w-0 flex-col justify-between rounded-xl border border-border bg-surface p-5 sm:p-7">
              <div className="min-w-0">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-5">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-foreground">
                      <Github className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <h3 className="font-heading text-lg font-semibold text-foreground">
                          GitHub
                        </h3>
                        <span className="truncate font-mono text-xs text-muted-text">
                          @{stats.github.username}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-secondary-text">
                        {stats.github.publicRepos} public repositories &middot;{" "}
                        {stats.github.source === "live"
                          ? "Live API"
                          : "Verified snapshot"}
                      </p>
                    </div>
                  </div>

                  <a
                    href={profile.socials.github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open GitHub profile"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-secondary-text transition-colors hover:border-accent/40 hover:text-foreground"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                {/* Proportional GitHub Language Bar when returned by live API */}
                {stats.github.topLanguages &&
                  stats.github.topLanguages.length > 0 && (
                    <div className="mt-5 border-b border-border pb-5">
                      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-muted-text">
                        <span>Recent Repository Languages</span>
                        <span>Public API</span>
                      </div>
                      <div
                        className="mt-2.5 flex h-2 w-full overflow-hidden rounded-full bg-surface-elevated"
                        aria-label="Recent repository language breakdown"
                      >
                        {stats.github.topLanguages.map((lang, idx) => (
                          <div
                            key={lang.name}
                            style={{ width: `${lang.percent}%` }}
                            className={`h-full ${langColors[idx % langColors.length]}`}
                          />
                        ))}
                      </div>
                      <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-secondary-text">
                        {stats.github.topLanguages.map((lang, idx) => (
                          <span
                            key={lang.name}
                            className="inline-flex items-center gap-1.5"
                          >
                            <span
                              className={`h-2 w-2 rounded-full ${langColors[idx % langColors.length]}`}
                              aria-hidden="true"
                            />
                            <span>
                              {lang.name} {lang.percent}%
                            </span>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                {/* Featured Repositories */}
                <div className="mt-5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted-text">
                    Featured Repositories
                  </p>
                  <div className="mt-3 grid min-w-0 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
                    {featuredRepos.map((repo) => (
                      <a
                        key={repo.name}
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex min-w-0 flex-col justify-between bg-background p-4 transition-colors hover:bg-surface-elevated/60"
                      >
                        <div>
                          <div className="flex min-w-0 items-center justify-between gap-2">
                            <span className="truncate font-mono text-xs font-semibold text-foreground group-hover:text-accent">
                              {repo.name}
                            </span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5 shrink-0 text-muted-text group-hover:text-accent"
                              aria-hidden="true"
                            />
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-secondary-text">
                            {repo.description}
                          </p>
                        </div>
                        <div className="mt-3 font-mono text-[11px] text-muted-text">
                          {repo.language}
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 font-mono text-xs text-muted-text">
                <span>Primary Languages: Python &middot; TypeScript &middot; Java</span>
                <a
                  href={profile.socials.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-accent hover:underline"
                >
                  All Repositories &rarr;
                </a>
              </div>
            </div>
          </Reveal>

          {/* Competitive Coding & LinkedIn (5 cols) */}
          <div className="flex min-w-0 flex-col justify-between gap-4 lg:col-span-5">
            {/* LeetCode Card */}
            <Reveal delay={0.08} className="flex-1">
              <div className="flex h-full flex-col justify-between rounded-xl border border-border bg-surface p-5 sm:p-6">
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-accent">
                        <Code2 className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <h3 className="font-heading text-lg font-semibold text-foreground">
                            LeetCode
                          </h3>
                          <span className="truncate font-mono text-xs text-muted-text">
                            @{stats.leetcode.username}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-secondary-text">
                          Java Primary &middot;{" "}
                          {stats.leetcode.source === "live"
                            ? "Live API"
                            : "Verified snapshot"}
                        </p>
                      </div>
                    </div>

                    <a
                      href={profile.socials.leetcode.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Open LeetCode profile"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-secondary-text transition-colors hover:border-accent/40 hover:text-foreground"
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border text-center font-mono sm:grid-cols-4">
                    <div className="bg-background p-3">
                      <div className="text-[11px] text-muted-text">Total</div>
                      <div className="mt-1 text-lg font-semibold text-foreground">
                        {stats.leetcode.totalSolved}
                      </div>
                    </div>
                    <div className="bg-background p-3">
                      <div className="text-[11px] text-success">Easy</div>
                      <div className="mt-1 text-lg font-semibold text-foreground">
                        {stats.leetcode.easySolved}
                      </div>
                    </div>
                    <div className="bg-background p-3">
                      <div className="text-[11px] text-accent">Med</div>
                      <div className="mt-1 text-lg font-semibold text-foreground">
                        {stats.leetcode.mediumSolved}
                      </div>
                    </div>
                    <div className="bg-background p-3">
                      <div className="text-[11px] text-secondary-text">Hard</div>
                      <div className="mt-1 text-lg font-semibold text-foreground">
                        {stats.leetcode.hardSolved}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4">
                    <div className="flex justify-between font-mono text-[11px] text-muted-text">
                      <span>Difficulty Mix</span>
                      <span>{Math.round(mediumPct)}% Medium</span>
                    </div>
                    <div
                      className="mt-1.5 flex h-2 w-full overflow-hidden rounded-full bg-surface-elevated"
                      aria-label={`LeetCode solved breakdown: ${stats.leetcode.easySolved} easy, ${stats.leetcode.mediumSolved} medium, ${stats.leetcode.hardSolved} hard`}
                    >
                      <div
                        style={{ width: `${easyPct}%` }}
                        className="h-full bg-success"
                      />
                      <div
                        style={{ width: `${mediumPct}%` }}
                        className="h-full bg-accent"
                      />
                      <div
                        style={{ width: `${hardPct}%` }}
                        className="h-full bg-secondary-text"
                      />
                    </div>
                  </div>
                </div>

                <p className="mt-4 border-t border-border pt-4 font-mono text-[11px] leading-relaxed text-secondary-text">
                  Topics: Binary Trees &amp; BST &middot; Dynamic Programming &middot; Two Pointers &middot; DFS / BFS &middot; Sliding Window
                </p>
              </div>
            </Reveal>

            {/* CodeChef, GeeksforGeeks & LinkedIn */}
            <Reveal delay={0.12}>
              <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
                <a
                  href={profile.socials.codechef.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between bg-surface p-4 transition-colors hover:bg-surface-elevated/60 sm:p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 font-heading text-sm font-semibold text-foreground">
                      <Trophy className="h-4 w-4 text-accent" aria-hidden="true" />
                      <span>CodeChef</span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-muted-text group-hover:text-foreground"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-3">
                    <p className="font-mono text-xs text-muted-text">
                      @{stats.codechef.username}
                    </p>
                    <p className="mt-1 font-mono text-xs text-secondary-text">
                      {stats.codechef.rating
                        ? `Rating ${stats.codechef.rating}`
                        : stats.codechef.league}
                    </p>
                  </div>
                </a>

                <a
                  href={profile.socials.geeksforgeeks.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between bg-surface p-4 transition-colors hover:bg-surface-elevated/60 sm:p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 font-heading text-sm font-semibold text-foreground">
                      <Code2 className="h-4 w-4 text-accent" aria-hidden="true" />
                      <span>GeeksforGeeks</span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-muted-text group-hover:text-foreground"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-3">
                    <p className="font-mono text-xs text-muted-text">
                      @{stats.geeksforgeeks.username}
                    </p>
                    <p className="mt-1 font-mono text-xs text-secondary-text">
                      Score: {stats.geeksforgeeks.score} &middot;{" "}
                      {stats.geeksforgeeks.problemsSolved} Solved
                    </p>
                  </div>
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <a
                href={profile.socials.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-border bg-surface px-5 py-4 transition-colors hover:border-accent/40"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <Linkedin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-foreground">
                      LinkedIn Profile
                    </div>
                    <div className="truncate font-mono text-xs text-muted-text">
                      linkedin.com/in/{profile.socials.linkedin.handle}
                    </div>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-muted-text group-hover:text-foreground"
                  aria-hidden="true"
                />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
