"use client"

import React, { useState } from "react"
import { motion } from "framer-motion"
import { Github, ExternalLink, ArrowUpRight, Cpu, Layers, AlertCircle, CheckCircle2, Brain, Sparkles, Globe, Bot } from "lucide-react"
import Card3D from "@/components/Card3D"

// ─── Group A: Agentic AI Systems ──────────────────────────────────────────────
const agenticProjects = [
  {
    id: "enterprise-ops-agent",
    title: "EnterpriseOps Agent: Governed Autonomous Operations",
    category: "Agentic AI / AI Agents",
    type: "agentic",
    featured: true,
    tagline: "Governed autonomous operations engine coordinating enterprise tools via Model Context Protocol (MCP)",
    description: "Turns one natural-language directive into a governed multi-step workflow across Drive, Gmail, Slack, Calendar and task tools via MCP. Includes RBAC, human approval gates, an emergency circuit breaker, a SHA-256 chained audit log, RAG over company docs, and an analytics dashboard.",
    tags: ["LangGraph", "MCP", "FastAPI", "Next.js"],
    tech: ["LangGraph", "MCP", "FastAPI", "Next.js"],
    problem: "Cross-platform enterprise task automation lacks centralized governance, verifiable auditability, role-based permission boundaries, and safety circuit breakers when executing high-impact write operations.",
    architecture: "Plan-and-execute StateGraph (Planner, Tool Selector, Approval Gate, Executor, Validator, Synthesizer) across 5 MCP servers with streaming SSE progress. 3-layer control plane: circuit breaker, RBAC policy matrix (24 tools, 3 roles), and human approval via LangGraph interrupt/resume.",
    terminalFile: "enterprise_mcp_governance.py",
    terminalLines: [
      { num: "01", text: "directive.parse() -> mcp.dispatch([Drive, Slack, Cal])", color: "text-amber-400 font-semibold" },
      { num: "02", text: "rbac.enforce(role=\"ops_admin\", circuit_breaker=ACTIVE)", color: "text-emerald-400" },
      { num: "03", text: "audit.append_sha256_chain(prev_hash, action_payload)", color: "text-indigo-300" },
      { num: "04", text: "pgvector_rag.query(company_docs) -> approval_gate()", color: "text-cyan-300" }
    ],
    highlights: [
      "Plan-and-execute StateGraph breaking one directive into ordered steps across 5 MCP servers, streaming progress over SSE",
      "3-layer control plane: circuit breaker, RBAC policy matrix (24 tools, 3 roles), and human approval via LangGraph interrupt/resume",
      "SHA-256 chained tamper-evident audit ledger and observability dashboard (block & approval rates, P95 latency, per-tool usage)"
    ],
    learnings: [
      "Standardizing disparate enterprise tool APIs into unified Model Context Protocol (MCP) server endpoints",
      "Implementing cryptographic hash-chaining to ensure tamper-proof audit trails for autonomous actions"
    ],
    links: { demo: "https://autonomous-operations-agent-ys6l.vercel.app/", repo: "https://github.com/prakashramav/Autonomous_Operations_Agent" }
  },
  {
    id: "auto-dev-agent",
    title: "AutoDev-Agent: Self-Healing Software Engineering Agent",
    category: "Agentic AI / AI Agents",
    type: "agentic",
    featured: true,
    tagline: "Autonomous coding agent with Docker execution sandboxing, test-driven self-healing, and PR creation",
    description: "Takes a GitHub repo and an issue, then plans, codes, tests in an isolated Docker sandbox, self-heals failing tests (up to 3 retries), reviews the diff for leaked secrets, and opens a Pull Request automatically.",
    tags: ["LangGraph", "Gemini", "Docker", "FastAPI"],
    tech: ["LangGraph", "Gemini", "Docker", "FastAPI"],
    problem: "Autonomous code generation without isolated execution environments risks destructive file mutations, infinite failure loops on broken tests, and committing leaked API keys or credentials directly into repositories.",
    architecture: "Planner, Analyzer, Coder, Tester and Reviewer agents take a GitHub issue through to a Pull Request. Reflection loop sends failures back to Coder for up to 3 self-correction iterations; ripgrep retrieval keeps context small.",
    terminalFile: "autodev_sandbox_worker.py",
    terminalLines: [
      { num: "01", text: "sandbox = docker.create_isolated_sandbox(repo_id)", color: "text-cyan-400 font-semibold" },
      { num: "02", text: "agent.plan_and_patch(github_issue_context)", color: "text-slate-400" },
      { num: "03", text: "pytest.run() -> self_heal(max_retries=3) -> PASS", color: "text-emerald-400" },
      { num: "04", text: "secret_scan.clean() -> github.create_pull_request()", color: "text-indigo-300" }
    ],
    highlights: [
      "Planner, Analyzer, Coder, Tester and Reviewer agents take a GitHub issue through to a Pull Request, using sandboxed test runs as the verification signal",
      "Reflection loop sends test failures and stack traces back to the Coder for up to 3 self-correction iterations, with ripgrep retrieval to keep context small",
      "Ephemeral Docker sandboxes (512 MB memory, CPU quota, restricted egress); PRs gated behind a reviewer that scans diffs for secrets and out-of-scope changes"
    ],
    learnings: [
      "Constraining agent self-healing loops to prevent circular test regressions and runaway token consumption",
      "Isolating execution environments in Docker to prevent malicious or malformed code from affecting host systems"
    ],
    links: { demo: "https://auto-dev-agent.vercel.app/", repo: "https://github.com/prakashramav/AutoDev-Agent" }
  },
  {
    id: "resolve-ai",
    title: "ResolveAI: Multi-Agent Resolution Engine with Guardrails",
    category: "Agentic AI / AI Agents",
    type: "agentic",
    featured: true,
    tagline: "Multi-agent support system that resolves tickets end to end under strict guardrails",
    description: "Multi-agent support system that resolves tickets end to end (refunds, replacements, order checks) under strict guardrails: prompt-injection defense, IDOR protection, financial caps, PII redaction, and human-in-the-loop escalation. 49 automated tests and a 20-scenario evaluation benchmark.",
    tags: ["LangGraph", "FastAPI", "Next.js"],
    tech: ["LangGraph", "FastAPI", "Next.js"],
    problem: "Customer support workflows need automated execution (refunds, replacements, order checks), but raw LLMs risk prompt injection, unauthorized account access (IDOR), and unconstrained financial actions.",
    architecture: "Supervisor architecture with read-only RAG and Order agents and a single transactional Refund agent; least-privilege tools and dynamic mid-turn handoff. Defenses: untrusted-input quarantine, injection classifier, ownership checks.",
    terminalFile: "resolve_support_graph.py",
    terminalLines: [
      { num: "01", text: "graph = StateGraph(SupportTicketState).compile()", color: "text-emerald-400 font-semibold" },
      { num: "02", text: "guardrails.verify(prompt_injection=False, idor=False)", color: "text-rose-400" },
      { num: "03", text: "action = router.dispatch(cap=100, pii_redact=True)", color: "text-indigo-300" },
      { num: "04", text: "eval_benchmark: 20/20 passed • 49 tests green", color: "text-amber-300/90" }
    ],
    highlights: [
      "Supervisor architecture with read-only RAG and Order agents and a single transactional Refund agent; least-privilege tools and dynamic mid-turn handoff",
      "Defenses: untrusted-input quarantine, injection classifier, ownership checks, 30-day claim window, monetary caps ($150 refund, $200 replacement), PII redaction before audit writes",
      "Human approval queue, rate limiting, backoff, timeout-to-human fallback; 49 tests including a 20-scenario golden benchmark"
    ],
    learnings: [
      "Balancing deterministic safety guardrails with non-deterministic agent workflows without introducing latency penalties",
      "Structuring LangGraph human-in-the-loop interrupt states to preserve session consistency during manual escalation"
    ],
    links: { demo: "https://resolution-agent-u9bo.vercel.app/", repo: "https://github.com/prakashramav/resolution_agent" }
  },
  {
    id: "deep-research-agent",
    title: "DeepResearch Agent: Supervised Multi-Agent Research",
    category: "Agentic AI / AI Agents",
    type: "agentic",
    featured: true,
    tagline: "8-stage multi-agent research pipeline with parallel search, claim cross-checking, and cited export",
    description: "8-stage multi-agent research pipeline: plans sub-questions, searches the web in parallel, extracts and cross-checks claims, detects conflicting data, and produces a cited report with PDF/Markdown export. Every citation is audited against real sources.",
    tags: ["LangGraph", "Gemini", "Tavily", "PostgreSQL"],
    tech: ["LangGraph", "Gemini", "Tavily", "PostgreSQL"],
    problem: "Single-turn LLM research generates superficial, generic summaries that miss conflicting perspectives, hallucinate source citations, and fail to cross-verify claims against real independent web sources.",
    architecture: "8-stage pipeline (Planner, Researcher, Extractor, FactChecker, Analyst, Writer, CitationAgent) under a Supervisor that re-runs retrieval when fewer than 3 sources are found. Run state checkpointed in PostgreSQL.",
    terminalFile: "deep_research_pipeline.py",
    terminalLines: [
      { num: "01", text: "stages = [Decompose, ParallelSearch, CrossCheck, Synthesis]", color: "text-purple-400 font-semibold" },
      { num: "02", text: "tavily_pool.parallel_search(sub_questions, depth=3)", color: "text-cyan-300" },
      { num: "03", text: "contradiction_detector.cross_check(extracted_claims)", color: "text-amber-300" },
      { num: "04", text: "audit_citations(100% grounded) -> export_pdf_markdown()", color: "text-emerald-400" }
    ],
    highlights: [
      "8-stage pipeline (Planner, Researcher, Extractor, FactChecker, Analyst, Writer, CitationAgent) under a Supervisor that re-runs retrieval when fewer than 3 sources are found",
      "Run state checkpointed in PostgreSQL, per-agent failure isolation with fallbacks, conflicting-claim flagging, citation auditing; 33 automated tests",
      "Parallel web search execution querying multiple angles simultaneously with Tavily API; full PDF and Markdown export"
    ],
    learnings: [
      "Coordinating concurrent sub-agent web retrieval while managing rate limits and deduplicating source corpora",
      "Designing algorithmic conflict detection between opposing empirical claims across disparate web sources"
    ],
    links: { demo: "https://deepsearch-agent-ng7h.vercel.app/", repo: "https://github.com/prakashramav/deepsearch_agent" }
  }
]

// ─── Group B: Full-Stack AI Applications ──────────────────────────────────────
const fullStackProjects = [
  {
    id: "resume-ai",
    title: "ResumeAI: Intelligent Resume and Career Optimization Platform",
    type: "fullstack-ai",
    category: "Full-Stack AI Application",
    tagline: "ATS optimization engine with multi-step AI workflows and job matching",
    description: "Generates ATS-optimized resumes tailored to job descriptions via multi-step AI workflows for keyword optimization and enhancement.",
    highlights: [
      "Generates ATS-optimized resumes tailored to job descriptions via multi-step AI workflows for keyword optimization and enhancement",
      "Career insights, skill-gap analysis and AI-driven recommendations"
    ],
    tech: ["Next.js", "TypeScript", "PostgreSQL"],
    links: { demo: "https://resumeaii.vercel.app/", repo: "https://github.com/prakashramav/ResumeAI" }
  },
  {
    id: "interview-ai",
    title: "Interview-AI: Real-Time AI Interview Assistant",
    type: "fullstack-ai",
    category: "Full-Stack AI Application",
    tagline: "Low-latency mock interview platform with live evaluation and rate limiting",
    description: "Real-time mock interviews with live video/audio; Gemini API for question generation and answer evaluation.",
    highlights: [
      "Real-time mock interviews with live video/audio; Gemini API for question generation and answer evaluation",
      "Clerk and JWT authentication; Arcjet for API rate limiting and bot protection; Prisma + PostgreSQL backend"
    ],
    tech: ["Next.js", "Prisma", "PostgreSQL"],
    links: { demo: "https://interviewaii-i.vercel.app/", repo: "https://github.com/prakashramav/Interview-AI" }
  },
  {
    id: "ai-growise",
    title: "AI Growise: Smart Financial Assistant",
    type: "fullstack-ai",
    category: "Full-Stack AI Application",
    tagline: "Personal finance tracking with AI spending insights and budgeting",
    description: "AI-powered finance tracking and budgeting with personalized spending and savings insights.",
    highlights: [
      "AI-powered finance tracking and budgeting with personalized spending and savings insights",
      "Analytics dashboards and scalable backend APIs"
    ],
    tech: ["React.js", "Node.js", "MongoDB"],
    links: { demo: "https://growise-ai-finance8.vercel.app/", repo: "https://github.com/prakashramav/growiseAI" }
  },
  {
    id: "recruiter",
    title: "Recruitment Portal: Multi-Role Hiring Platform",
    type: "fullstack-ai",
    category: "Full-Stack AI Application",
    tagline: "Role-based hiring platform with Applicant, Recruiter, and Admin portals",
    description: "Applicant, Recruiter and Admin roles with JWT authentication and role-based authorization. 20+ REST APIs covering recruitment and candidate workflows.",
    highlights: [
      "Applicant, Recruiter and Admin roles with JWT authentication and role-based authorization",
      "20+ REST APIs covering recruitment and candidate workflows"
    ],
    tech: ["React.js", "Express.js", "MongoDB"],
    links: { demo: "https://recruiter-ashen.vercel.app/", repo: "https://github.com/prakashramav/recruiter" }
  }
]

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all")

  const filterTabs = [
    { id: "all",        label: "All Projects",          count: 8, icon: <Layers size={14} /> },
    { id: "agentic",   label: "Agentic AI",             count: 4, icon: <Bot size={14} /> },
    { id: "fullstack-ai", label: "Full-Stack",          count: 4, icon: <Globe size={14} /> },
  ]

  const showAgentic   = activeFilter === "all" || activeFilter === "agentic"
  const showFullStack = activeFilter === "all" || activeFilter === "fullstack-ai"

  return (
    <section id="projects" className="py-32" aria-label="Projects">
      <div className="max-w-7xl mx-auto px-6">

        {/* ── Section Header ───────────────────────────────────── */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4 font-mono">
              <Cpu size={14} />
              <span>Agentic AI Systems &amp; Full-Stack Applications</span>
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold font-heading mb-4"
            >
              Featured <span className="text-primary">Projects</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground text-base md:text-lg leading-relaxed"
            >
              8 production-grade projects spanning autonomous multi-agent systems and full-stack AI applications.
            </motion.p>
          </div>

          <motion.a
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            href="https://github.com/prakashramav"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-primary font-semibold hover:underline text-sm md:text-base shrink-0"
          >
            All GitHub Repositories <ArrowUpRight size={18} />
          </motion.a>
        </div>

        {/* ── Filter Tabs ───────────────────────────────────────── */}
        <div
          className="flex flex-wrap gap-2.5 mb-14 p-1.5 rounded-2xl bg-muted/40 border border-border/80 w-fit"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                  isActive
                    ? "bg-primary text-white shadow-md shadow-primary/25"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/70"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                <span
                  className={`text-[11px] font-mono px-1.5 py-0.5 rounded-md ${
                    isActive ? "bg-white/20 text-white" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            )
          })}
        </div>

        {/* ── Group A: Agentic AI Systems ───────────────────────── */}
        {showAgentic && (
          <div className="mb-20">
            <div className="flex items-center gap-3 mb-8">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-primary px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                Group A &bull; Agentic AI Systems
              </span>
              <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/30">
                Featured
              </span>
              <div className="h-[1px] flex-1 bg-border/60" aria-hidden="true"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-10">
              {agenticProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                  className="h-full"
                >
                  <Card3D depth={9} className="group flex flex-col h-full bg-background border border-border hover:border-primary/40 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300">

                    {/* Terminal Header */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#070b12] border-b border-border p-5 flex flex-col justify-between font-mono text-xs" aria-hidden="true">
                      {/* Window chrome */}
                      <div className="flex items-center justify-between border-b border-white/10 pb-3">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
                          <span className="ml-2 text-[11px] text-muted-foreground/80">{project.terminalFile}</span>
                        </div>
                        <span className="text-[10px] font-semibold tracking-wide px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/30 text-primary">
                          {project.category}
                        </span>
                      </div>

                      {/* Code lines */}
                      <div className="my-auto py-2 space-y-2">
                        <div className="space-y-1.5 text-[11px] text-slate-300">
                          {project.terminalLines.map((line, lIdx) => (
                            <div key={lIdx} className={`${line.color} flex items-center gap-1.5`}>
                              <span className="text-slate-500">{line.num}</span>
                              <span>{line.text}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Status bar */}
                      <div className="flex items-center justify-between pt-2.5 border-t border-white/10 text-[10px] text-muted-foreground">
                        <div className="flex items-center gap-1.5 text-emerald-400 font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                          <span>System Live &amp; Verified</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <a href={project.links.repo} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors flex items-center gap-1" tabIndex={-1}>
                            <Github size={12} /> Code
                          </a>
                          <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors flex items-center gap-1 font-bold text-primary" tabIndex={-1}>
                            <ExternalLink size={12} /> Live Demo
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Card body */}
                    <div className="p-7 md:p-8 flex flex-col flex-grow">
                      {/* Stack tags */}
                      <div className="flex flex-wrap gap-1.5 mb-4 font-mono" aria-label="Tech stack">
                        {project.tech.map((t) => (
                          <span key={t} className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded bg-muted text-muted-foreground border border-border/50">
                            {t}
                          </span>
                        ))}
                      </div>

                      <h3 className="text-xl md:text-2xl font-bold font-heading mb-2 group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs text-primary font-medium mb-6">{project.tagline}</p>

                      {/* Problem / Architecture */}
                      <div className="space-y-3.5 mb-6 text-xs md:text-sm">
                        <div className="p-3.5 rounded-xl bg-muted/40 border border-border/60">
                          <div className="flex items-center gap-1.5 font-semibold text-rose-400 mb-1 text-xs">
                            <AlertCircle size={14} />
                            <span>The Engineering Problem</span>
                          </div>
                          <p className="text-muted-foreground leading-relaxed">{project.problem}</p>
                        </div>
                        <div className="p-3.5 rounded-xl bg-muted/40 border border-border/60">
                          <div className="flex items-center gap-1.5 font-semibold text-emerald-400 mb-1 text-xs">
                            <Layers size={14} />
                            <span>Architecture &amp; Solution</span>
                          </div>
                          <p className="text-muted-foreground leading-relaxed">{project.architecture}</p>
                        </div>
                      </div>

                      {/* Key highlights */}
                      <div className="mb-6">
                        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-2.5">Key Highlights</span>
                        <ul className="space-y-2">
                          {project.highlights.map((h, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs md:text-sm text-muted-foreground">
                              <CheckCircle2 size={15} className="text-primary shrink-0 mt-0.5" aria-hidden="true" />
                              <span className="leading-snug">{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* What I Learned */}
                      {project.learnings && project.learnings.length > 0 && (
                        <div className="mb-6">
                          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400 block mb-2.5">What I Learned</span>
                          <ul className="space-y-2">
                            {project.learnings.map((l, i) => (
                              <li key={i} className="flex items-start gap-2 text-xs md:text-sm text-muted-foreground">
                                <Brain size={14} className="text-indigo-400 shrink-0 mt-0.5" aria-hidden="true" />
                                <span className="leading-snug">{l}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Action links */}
                      <div className="mt-auto pt-6 border-t border-border flex items-center justify-between">
                        <a
                          href={project.links.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm font-bold text-primary hover:underline group/link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                          aria-label={`Live preview of ${project.title}`}
                        >
                          Live Preview
                          <ArrowUpRight size={16} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" aria-hidden="true" />
                        </a>
                        <a
                          href={project.links.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                          aria-label={`GitHub repository for ${project.title}`}
                        >
                          <Github size={15} aria-hidden="true" />
                          <span>Source Code</span>
                        </a>
                      </div>
                    </div>
                  </Card3D>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* ── Group B: Full-Stack AI Applications ──────────────── */}
        {showFullStack && (
          <div>
            <div className="flex items-center gap-3 mb-8">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground px-3 py-1 rounded-full bg-muted/60 border border-border">
                Group B &bull; Full-Stack AI Applications
              </span>
              <div className="h-[1px] flex-1 bg-border/60" aria-hidden="true"></div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8">
              {fullStackProjects.map((proj, idx) => (
                <motion.div
                  key={proj.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="h-full"
                >
                  <Card3D depth={7} className="p-7 rounded-3xl bg-background border border-border flex flex-col justify-between hover:border-primary/40 transition-all hover:shadow-xl hover:shadow-primary/5 group h-full">
                    <div>
                      {/* Header row */}
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-muted text-primary border border-border">
                          {proj.category}
                        </span>
                        <div className="flex items-center gap-2">
                          <a
                            href={proj.links.repo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-lg bg-secondary text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            aria-label={`View ${proj.title} on GitHub`}
                          >
                            <Github size={15} aria-hidden="true" />
                          </a>
                          <a
                            href={proj.links.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-lg bg-secondary text-muted-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            aria-label={`View ${proj.title} live demo`}
                          >
                            <ExternalLink size={15} aria-hidden="true" />
                          </a>
                        </div>
                      </div>

                      <h3 className="text-xl font-bold font-heading mb-1.5 group-hover:text-primary transition-colors">
                        {proj.title}
                      </h3>
                      <p className="text-xs text-primary font-medium mb-4">{proj.tagline}</p>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-6">{proj.description}</p>

                      {/* Highlights */}
                      <ul className="space-y-2 mb-6">
                        {proj.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                            <CheckCircle2 size={13} className="text-primary shrink-0 mt-0.5" aria-hidden="true" />
                            <span className="leading-snug">{h}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Stack tags */}
                      <div className="flex flex-wrap gap-1.5 mb-6 font-mono" aria-label="Tech stack">
                        {proj.tech.map((t) => (
                          <span key={t} className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded bg-muted/60 text-muted-foreground border border-border/50">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Footer links */}
                    <div className="pt-4 border-t border-border/60 flex items-center justify-between">
                      <a
                        href={proj.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-primary hover:underline flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                        aria-label={`Live preview of ${proj.title}`}
                      >
                        <span>Live Preview</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                      <a
                        href={proj.links.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
                        aria-label={`GitHub repository for ${proj.title}`}
                      >
                        <Github size={13} aria-hidden="true" />
                        <span>Source Code</span>
                      </a>
                    </div>
                  </Card3D>
                </motion.div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  )
}
