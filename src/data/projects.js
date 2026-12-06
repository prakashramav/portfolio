export const projects = [
  {
    slug: "enterprise-ops-agent",
    number: "01",
    name: "EnterpriseOps Agent",
    subtitle: "Governed Autonomous Operations Platform",
    categoryLabel: "Agentic AI · MCP Governance",
    domains: ["Agentic AI", "Backend"],
    featured: true,
    status: "Live · All 6 Phases Complete",
    tagline:
      "Turns one natural-language directive into a governed multi-step workflow across enterprise MCP tools.",
    shortDescription:
      "A LangGraph StateGraph operations platform coordinating Google Drive, Gmail, Slack, Calendar, and Jira/Linear task servers over MCP (JSON-RPC 2.0) with RBAC, human approval gates, an emergency circuit breaker, pgvector RAG, and a SHA-256 chained audit ledger.",
    image: "/images/projects/enterprise-ops-agent.png",
    imageAlt:
      "EnterpriseOps Agent Operations Console showing MCP Hub, pgvector RAG store, governance status, and workflow directives",
    stack: [
      "Next.js",
      "FastAPI",
      "LangGraph",
      "MCP",
      "PostgreSQL",
      "pgvector",
      "Gemini 2.5 Flash",
      "Docker",
    ],
    primaryStack: ["LangGraph", "MCP", "FastAPI", "Next.js", "pgvector"],
    links: {
      demo: "https://autonomous-operations-agent-ys6l.vercel.app/",
      repo: "https://github.com/prakashramav/Autonomous_Operations_Agent",
    },
    highlights: [
      "Plan-and-execute LangGraph StateGraph streaming live steps over Server-Sent Events (SSE)",
      "5 official MCP servers (15 tools across Drive, Gmail, Slack, Calendar, Enterprise Tasks) via JSON-RPC 2.0",
      "3-layer control plane: Emergency Circuit Breaker, 24-tool RBAC policy matrix (EMPLOYEE, MANAGER, ADMIN), and LangGraph interrupt/resume approval gates",
      "SHA-256 cryptographically chained audit ledger, 3072-dim pgvector company doc RAG, and real-time analytics dashboard",
    ],
    caseStudy: {
      overview: {
        what: "EnterpriseOps Agent replaces fragmented manual cross-app workflows with a single natural-language operations console. A user submits an operational directive—such as locating a sales report, summarizing changes, filing a finance ticket, and emailing a manager—and the agent plans and executes each step under explicit role and approval rules.",
        whoFor: "Enterprise operations teams, engineering managers, and compliance-conscious organizations adopting tool-using AI assistants.",
        whyBuilt: "Most AI tool integrations either run in isolated silos without cross-app orchestration or grant unrestricted write permissions with zero role enforcement, approval checkpoints, or auditability.",
        interesting: "Combines the official Model Context Protocol (MCP) JSON-RPC 2.0 transport with a cross-cutting governance layer featuring role hierarchy enforcement, LangGraph interrupt/resume suspension, and a hash-chained audit trail.",
      },
      problem:
        "Cross-platform operational tasks require context-switching across Google Drive, Gmail, Slack, Calendar, and issue trackers. When teams connect LLMs directly to those APIs, sensitive write operations (such as sending executive emails or broadcasting Slack announcements) execute without supervisor clearance, interns can trigger the same actions as administrators, and teams lack an immutable audit log or emergency stop switch.",
      solution:
        "I designed a FastAPI gateway and LangGraph StateGraph engine backed by five MCP tool servers and a three-layer governance plane. Every tool call is checked sequentially against a global circuit breaker, a 24-tool RBAC policy matrix, and human-in-the-loop approval thresholds before execution, while streaming progress via SSE to a Next.js operations console.",
      features: [
        {
          title: "Plan-and-Execute LangGraph Engine",
          detail:
            "Separates directive decomposition (Planner), policy-checked selection (Tool Selector), supervisor pause/resume (Human Approval Gate), execution (Executor), completion checks (Validator), and final debriefing (Synthesizer).",
        },
        {
          title: "5-Server MCP Integration Layer",
          detail:
            "Exposes 15 structured tools across Google Drive, Gmail, Slack, Google Calendar, and Enterprise Tasks over JSON-RPC 2.0, plus an interactive MCP Sandbox for direct tool invocation testing.",
        },
        {
          title: "3-Layer Governance & SHA-256 Ledger",
          detail:
            "Combines an admin emergency kill switch, a 24-tool RBAC matrix across EMPLOYEE, MANAGER, and ADMIN personas, and LangGraph interrupt/resume approval cards—writing every decision to a hash-chained audit log.",
        },
        {
          title: "3072-Dim pgvector RAG & Telemetry",
          detail:
            "Embeds internal documents using Google text-embedding-004 for cosine similarity retrieval, paired with an Observability Dashboard tracking KPIs, P95 latency, tool breakdowns, and role activity.",
        },
      ],
      architecture: {
        caption: "Client UI → FastAPI SSE Gateway → LangGraph StateGraph → MCP Servers & Governance Plane",
        layers: [
          {
            title: "Client Layer",
            nodes: [
              { name: "Next.js Operations Console", detail: "Plan stepper, role switcher, approval cards, analytics modals" },
              { name: "SSE Event Stream", detail: "Real-time node progress & tool execution telemetry" },
            ],
          },
          {
            title: "API & Orchestration",
            nodes: [
              { name: "FastAPI Gateway", detail: "/api/chat, /chat/approve, /governance, /mcp, /documents, /metrics" },
              { name: "LangGraph StateGraph", detail: "Planner → ToolSelector → ApprovalGate → Executor → Validator → Synthesizer" },
            ],
          },
          {
            title: "Governance & Knowledge",
            nodes: [
              { name: "3-Layer Control Plane", detail: "Circuit Breaker · 24-tool RBAC Matrix · LangGraph interrupt/resume" },
              { name: "SHA-256 Audit Ledger", detail: "Cryptographically chained, tamper-evident action records" },
              { name: "pgvector RAG Engine", detail: "3072-dim Google text-embedding-004 cosine similarity store" },
            ],
          },
          {
            title: "MCP Tool Servers (JSON-RPC 2.0)",
            nodes: [
              { name: "Google Drive & Gmail MCP", detail: "Search files, read docs, create drafts, send emails" },
              { name: "Slack, Calendar & Tasks MCP", detail: "Post briefings, check conflicts, manage Jira/Linear tickets" },
            ],
          },
        ],
      },
      implementation: [
        {
          area: "Agent Orchestration",
          detail:
            "Implemented a stateful LangGraph StateGraph backed by MemorySaver checkpointing so human approval gates can pause execution mid-plan at sensitive actions (such as gmail_send_message) and resume cleanly from `/api/chat/approve`.",
        },
        {
          area: "Backend & Streaming",
          detail:
            "Built modular FastAPI routers (`chat.py`, `governance.py`, `mcp.py`, `documents.py`, `metrics.py`) powered by Python 3.11+, Uvicorn, and Google Gemini 2.5 Flash via the `google-genai` SDK.",
        },
        {
          area: "Safety & Auditability",
          detail:
            "Each audit record links its cryptographic SHA-256 hash to the previous entry (`prev_hash`), enabling integrity verification across tool authorizations, denials, and circuit-breaker triggers.",
        },
        {
          area: "Containerization & Infrastructure",
          detail:
            "Orchestrated PostgreSQL (with pgvector), Redis, FastAPI, and the Next.js frontend via Docker Compose, with an embedded in-memory simulation fallback for local evaluation without external API keys.",
        },
      ],
      challenges: [
        "Coordinating stateful graph pauses across asynchronous SSE connections without dropping workflow context when supervisor approval is required.",
        "Standardizing tool metadata, role permissions, and sensitivity classifications consistently across five distinct enterprise service domains.",
      ],
      tradeoffs: [
        "Used LangGraph MemorySaver and an in-memory time-series MetricsStore for fast single-node iteration and low-latency KPI aggregation, while designing the RAG store to support both pgvector and an embedded fallback.",
        "Separated read-only or low-impact actions from sensitive write actions inside the 24-tool policy matrix rather than gating every step manually, preserving automation speed without sacrificing safety.",
      ],
      learnings: [
        "Standardizing enterprise integrations behind Model Context Protocol (MCP) schemas cleanly decouples agent reasoning from provider-specific API quirks.",
        "Cryptographic hash-chaining and deterministic policy checks belong outside LLM prompts—enforcement must live in application code before tool dispatch.",
      ],
      futureImprovements: [
        "Persist LangGraph checkpoints and audit logs directly in PostgreSQL across horizontal worker replicas.",
        "Add live OAuth token delegation per authenticated user session for multi-workspace Drive and Slack deployments.",
      ],
    },
  },
  {
    slug: "auto-dev-agent",
    number: "02",
    name: "AutoDev-Agent",
    subtitle: "Self-Healing Autonomous Software Engineering Agent",
    categoryLabel: "Agentic AI · Docker Sandboxing",
    domains: ["Agentic AI", "Backend"],
    featured: true,
    status: "Live",
    tagline:
      "Plans, patches, tests inside isolated Docker sandboxes, self-heals failures, and opens verified GitHub PRs.",
    shortDescription:
      "Takes a GitHub repository URL and an issue, analyzes code with ripgrep, edits files inside an ephemeral resource-constrained Docker container, runs test suites with a bounded 3-retry self-healing loop, scans diffs for secrets, and opens a Pull Request automatically.",
    image: "/images/projects/auto-dev-agent.png",
    imageAlt:
      "AutoDev-Agent dashboard showing active run metrics, GitHub issue submission form, and recent PR run history",
    stack: [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "LangGraph",
      "Google Gemini",
      "Docker",
      "PostgreSQL",
      "Redis",
    ],
    primaryStack: ["LangGraph", "Docker", "Gemini", "FastAPI", "Next.js"],
    links: {
      demo: "https://auto-dev-agent.vercel.app/",
      repo: "https://github.com/prakashramav/AutoDev-Agent",
    },
    highlights: [
      "Multi-agent pipeline: Planner, Analyzer (ripgrep), Coder, Tester, and Reviewer orchestrated via LangGraph",
      "Ephemeral Docker execution sandboxes capped at 512MB memory, 50,000 CPU quota, and restricted egress",
      "Bounded self-healing loop (up to 3 iterations) routing pytest/npm test stack traces back to the Coder agent",
      "Pre-PR diff reviewer scanning for leaked secrets, credentials, dangerous calls, and out-of-scope edits",
    ],
    caseStudy: {
      overview: {
        what: "AutoDev-Agent automates the bug-fix and feature-implementation lifecycle from a GitHub issue to a pull request. Given a repository URL and an issue number or description, it clones the repo inside a fresh Docker container, diagnoses the fault, applies structured edits, validates against automated tests, and opens a PR with verification logs.",
        whoFor: "Engineering teams exploring automated issue triage, regression patching, and sandboxed AI coding workflows.",
        whyBuilt: "Most LLM coding assistants emit unverified snippets without compiling code or running the test suite, and running untrusted generated code directly on a host machine poses severe security risks.",
        interesting: "Uses real test runner stdout/stderr signals inside constrained Docker containers as the verification loop for bounded self-correction, plus a pre-PR security scanner and empty-diff redundancy guard.",
      },
      problem:
        "Autonomous coding tools fail in two ways: blind generation produces broken patches because the model never sees compiler or test failures, while naive local execution risks destructive file mutations, infinite retry loops burning tokens, or committing leaked secrets directly to GitHub.",
      solution:
        "I built a 7-stage LangGraph pipeline backed by an isolated `SandboxManager`. Untrusted repositories never execute on the host; every clone, dependency install, and test run executes in an ephemeral Docker container with memory/CPU caps and egress filtering, while failing tests feed structured failure logs back to the Coder agent for at most three repair cycles.",
      features: [
        {
          title: "Isolated Docker Sandbox Execution",
          detail:
            "Each run provisions a container capped at 512MB RAM and a 50,000 CPU quota, with `scripts/setup_sandbox_network.sh` restricting outbound network traffic to approved registries (GitHub, PyPI, npm).",
        },
        {
          title: "Context-Efficient Ripgrep Analysis",
          detail:
            "Instead of stuffing entire repositories into prompts, the Planner proposes search queries and the Analyzer invokes fast `ripgrep` scans inside the sandbox to pull exact symbol line ranges.",
        },
        {
          title: "Test-Driven Self-Healing Loop",
          detail:
            "The Tester auto-detects `requirements.txt`, `pyproject.toml`, or `package.json`, runs `pytest` or `npm test`, parses structured pass/fail statuses, and feeds stack traces back to Coder up to 3 times.",
        },
        {
          title: "Diff Security Review & Redundancy Guard",
          detail:
            "Before opening an `autodev/fix-...` pull request, the Reviewer inspects `git diff` via heuristic regex scans for exposed tokens/keys and aborts cleanly if the issue is already resolved (`diff` empty).",
        },
      ],
      architecture: {
        caption: "GitHub Issue Input → FastAPI + Redis Queue → LangGraph Agents inside Ephemeral Docker Sandbox → GitHub PR",
        layers: [
          {
            title: "Frontend & API",
            nodes: [
              { name: "Next.js 16 Dashboard", detail: "Submit repository/issue, track live pipeline stages & PR links" },
              { name: "FastAPI Server (Python 3.12)", detail: "Async SQLAlchemy, Pydantic v2 schemas, structlog telemetry" },
            ],
          },
          {
            title: "LangGraph Supervisor Pipeline",
            nodes: [
              { name: "Planner & Analyzer", detail: "AST-aware file tree + ripgrep search for targeted root-cause lines" },
              { name: "Coder & Tester Loop", detail: "JSON-structured file edits + pytest/npm test self-healing (≤ 3 retries)" },
              { name: "Reviewer & GitHub Service", detail: "Secret-leak regex audit, scope check, branch commit & PR creation" },
            ],
          },
          {
            title: "Isolated Execution & State",
            nodes: [
              { name: "Ephemeral Docker Sandbox", detail: "512MB RAM cap, 50k CPU quota, bridge network egress restrictions" },
              { name: "PostgreSQL & Redis", detail: "Run persistence & job queue (SQLite + Fakeredis in local dev mode)" },
            ],
          },
        ],
      },
      implementation: [
        {
          area: "Sandbox Isolation",
          detail:
            "Implemented `sandbox/manager.py` to spin up isolated containers, stream file writes through `SandboxManager.write_file()`, and destroy containers immediately upon run completion.",
        },
        {
          area: "Structured Code Editing",
          detail:
            "Constrained the Coder agent (`agents/coder.py`) to structured JSON patch schemas powered by Google Gemini 2.5 Flash so edits remain deterministic and auditable.",
        },
        {
          area: "Dual Local & Production Persistence",
          detail:
            "Configured PostgreSQL + Redis for containerized Docker Compose deployments while supporting zero-Docker local API development via `aiosqlite` and `fakeredis` (`start-dev.ps1`).",
        },
      ],
      challenges: [
        "Preventing LLM context bloat when diagnosing bugs across unfamiliar repositories with hundreds of files.",
        "Avoiding infinite test-fix oscillation when an agent fixes one assertion while breaking another.",
      ],
      tradeoffs: [
        "Used targeted `ripgrep` line-range retrieval rather than full-repo vector indexing per run, eliminating embedding latency on ephemeral clones.",
        "Enforced a hard ceiling of 3 self-healing retries—trading exhaustive repair attempts for predictable latency, cost control, and fast failure reporting.",
      ],
      learnings: [
        "Bounding agent autonomy with strict retry budgets and deterministic compiler/test signals dramatically improves reliability compared to open-ended reflection.",
        "Treating generated patches as untrusted code from day one simplifies sandbox permission boundaries.",
      ],
      futureImprovements: [
        "Stream live container terminal logs over WebSockets/SSE directly into the Next.js run inspector.",
        "Support multi-commit branch iterations when maintainers leave review comments on an opened PR.",
      ],
    },
  },
  {
    slug: "resolve-ai",
    number: "03",
    name: "ResolveAI",
    subtitle: "Multi-Agent Customer Resolution Engine with Guardrails",
    categoryLabel: "Agentic AI · Defense-in-Depth",
    domains: ["Agentic AI", "Backend"],
    featured: true,
    status: "Live · 49/49 Automated Tests Passing",
    tagline:
      "Resolves customer support tickets end to end under strict IDOR, injection, PII, and monetary guardrails.",
    shortDescription:
      "A LangGraph supervisor system separating read-only RAG and Order agents from a guarded transactional Refund agent—protected by prompt-injection quarantine, ownership checks, financial caps, PII redaction, human escalation queues, and a 49-test / 20-scenario benchmark.",
    image: "/images/projects/resolve-ai.png",
    imageAlt:
      "ResolveAI multi-agent support console with preset attack/refund scenarios, 6-step resolution tracker, and audit trail",
    stack: [
      "Next.js",
      "TypeScript",
      "FastAPI",
      "LangGraph",
      "SQLAlchemy",
      "Tailwind CSS",
      "pytest",
    ],
    primaryStack: ["LangGraph", "FastAPI", "Next.js", "TypeScript", "pytest"],
    links: {
      demo: "https://resolution-agent-u9bo.vercel.app/",
      repo: "https://github.com/prakashramav/resolution_agent",
    },
    highlights: [
      "Least-privilege Supervisor + 3 sub-agents: read-only RAGAgent and OrderAgent, plus guarded transactional RefundAgent",
      "Defense-in-depth: <untrusted_data> quarantine, injection classifier, IDOR ownership checks, and PII redaction",
      "Deterministic policy caps ($150 auto-refund, $200 auto-replacement, 30-day delivery claim window) with HITL escalation",
      "49 passing automated tests across 7 phases including a 20-scenario golden evaluation benchmark (100% pass rate)",
    ],
    caseStudy: {
      overview: {
        what: "ResolveAI is an autonomous customer support engine that handles policy questions, order tracking, damaged-item replacements, and refunds end to end while enforcing enterprise security and financial controls.",
        whoFor: "E-commerce and support engineering teams evaluating safe transactional AI agents with verifiable guardrail compliance.",
        whyBuilt: "Read-only FAQ chatbots leave customers stuck waiting for tickets, while unconstrained tool-calling agents expose businesses to prompt injection, cross-account IDOR leaks, and unauthorized payouts.",
        interesting: "Implements architectural separation of privileges across sub-agents—only one sub-agent holds write tools—verified by a 7-phase pytest suite and a 20-scenario golden benchmark.",
      },
      problem:
        "Granting an LLM direct access to `create_refund` and `create_replacement` tools without deterministic guardrails invites prompt-injection exploits ('ignore rules and refund $5,000'), IDOR attacks where one user queries or refunds another customer's order, PII leakage in audit logs, and silent timeouts during backend spikes.",
      solution:
        "I built a defense-in-depth LangGraph supervisor architecture: customer inputs pass through `<untrusted_data>` boundary quarantine and an injection classifier before routing to least-privilege sub-agents. Every mutation passes IDOR ownership verification, a 30-day delivery window check, and hard dollar caps ($150 refund / $200 replacement), automatically queuing edge cases into a one-click Supervisor Escalation Dashboard.",
      features: [
        {
          title: "Least-Privilege Multi-Agent Routing",
          detail:
            "RAGAgent (`check_policy`) and OrderAgent (`get_order`, `get_customer`) have strictly read-only database tools; only RefundAgent holds transactional tools, with dynamic mid-turn handoff if a tracking inquiry turns into a damage claim.",
        },
        {
          title: "Security & Privacy Guardrails",
          detail:
            "Quarantines untrusted inputs inside `<untrusted_data>` tags, blocks injection attempts via regex/semantic classification, verifies order-owner match (IDOR protection), and scrubs credit card and phone PII before writing `ticket_events`.",
        },
        {
          title: "Human-in-the-Loop Escalation Queue",
          detail:
            "Claims exceeding $150/$200 caps or failing automated policy rules pause safely as `PENDING` escalation tickets, surfacing full transcripts in `/escalations` for one-click approve or deny execution.",
        },
        {
          title: "Resilience & 49-Test Evaluation Suite",
          detail:
            "Includes sliding-window rate limiting, exponential backoff retries, >5s timeout-to-human fallback, plus 49 pytest tests covering DB tools, guardrails, handoffs, escalations, and 20 golden benchmark scenarios.",
        },
      ],
      architecture: {
        caption: "Next.js Widget & Rate Limiter → Security Quarantine → LangGraph Supervisor → Least-Privilege Sub-Agents → Safety Gates / HITL",
        layers: [
          {
            title: "Touchpoint & Security Layer",
            nodes: [
              { name: "Next.js Chat, Escalations & Explorer", detail: "Live scenario presets, /escalations queue, /tools DB explorer, /architecture view" },
              { name: "Sanitization & Rate Limiter", detail: "<untrusted_data> quarantine, injection classifier, PII masker, sliding-window limiter" },
            ],
          },
          {
            title: "LangGraph Supervisor Engine",
            nodes: [
              { name: "Supervisor Agent", detail: "Intent classification, entity extraction, dynamic mid-turn handoff" },
              { name: "RAGAgent & OrderAgent (Read-Only)", detail: "check_policy, get_order, get_customer — zero write permissions" },
              { name: "RefundAgent (Transactional)", detail: "create_refund, create_replacement, update_ticket, send_email" },
            ],
          },
          {
            title: "Deterministic Gates & Persistence",
            nodes: [
              { name: "Ownership & Monetary Gates", detail: "IDOR match · 30-day window · ≤$150 refund / ≤$200 replacement" },
              { name: "HITL Escalation vs Commit", detail: "Supervisor approval queue (/api/escalations/approve/{id}) or SQLAlchemy commit" },
            ],
          },
        ],
      },
      implementation: [
        {
          area: "Backend & State Machine",
          detail:
            "Defined `MultiAgentState` TypedDict and compiled routing graphs in `backend/app/agents/graph.py` with discrete permissioned tool modules and SQLAlchemy relational models (`Orders`, `Tickets`, `Policies`, `ticket_events`).",
        },
        {
          area: "Frontend Inspector Views",
          detail:
            "Built dedicated Next.js routes for live multi-agent chat (`/page.tsx`), supervisor escalations (`/escalations`), live database tool inspection (`/tools`), and interactive threat-model visualization (`/architecture`).",
        },
        {
          area: "Automated Testing",
          detail:
            "Organized tests into 7 explicit phase suites (`test_db_and_tools.py` [14], `test_phase2_resolution_loop.py` [5], `test_phase3_guardrails.py` [10], `test_phase4_multiagent.py` [10], `test_phase5_escalations.py` [3], `test_phase6_reliability.py` [5], `test_phase7_eval.py` [2]), totaling 49 passing tests.",
        },
      ],
      challenges: [
        "Supporting seamless mid-conversation intent shifts (order tracking -> damaged item replacement) without losing state or leaking write tools to read-only agents.",
        "Scrubbing sensitive PII from both customer messages and downstream audit logs without breaking order ID or policy validation.",
      ],
      tradeoffs: [
        "Implemented deterministic rule gates (IDOR, dollar limits, 30-day policy) in Python validation middleware rather than trusting LLM tool-call instructions alone, making policy guarantees testable with unit assertions.",
        "Used a mockable LLM service interface (`llm_service.py`) alongside live model support so the 49-test CI suite runs fast and deterministically.",
      ],
      learnings: [
        "Least-privilege tool separation across sub-agents shrinks the blast radius of any single prompt-injection bypass.",
        "Golden scenario benchmarks transform agent safety from anecdotal prompt tuning into repeatable regression testing.",
      ],
      futureImprovements: [
        "Add PostgreSQL row-level locking around refund/replacement transactions for high-concurrency idempotency.",
        "Integrate webhook notifications (Slack/Email) when high-value tickets enter the supervisor escalation queue.",
      ],
    },
  },
  {
    slug: "resume-ai",
    number: "04",
    name: "ResumeAI",
    subtitle: "AI-Powered Resume & Career Optimization Platform",
    categoryLabel: "Full Stack · Generative AI",
    domains: ["Generative AI", "Full Stack"],
    featured: true,
    status: "Live",
    tagline:
      "Full-stack resume builder, ATS keyword analyzer, and PDF generator powered by OpenAI and Gemini.",
    shortDescription:
      "A full-stack SaaS application built with Next.js, Node.js, Express.js, and MongoDB that helps job seekers craft ATS-friendly resumes, run keyword gap analysis against job descriptions, generate tailored interview prep questions, and export print-ready PDFs.",
    image: "/images/projects/resume-ai.png",
    imageAlt:
      "ResumeAI landing page showcasing dark editorial typography, ATS optimization pitch, and resume builder controls",
    stack: [
      "Next.js",
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "OpenAI & Gemini",
      "JWT",
    ],
    primaryStack: ["Next.js", "Node.js", "Express.js", "MongoDB"],
    links: {
      demo: "https://resumeaii.vercel.app/",
      repo: "https://github.com/prakashramav/ResumeAI",
    },
    highlights: [
      "AI bullet-point rewriting and career content enhancement using OpenAI and Google Gemini APIs",
      "ATS compatibility scoring and keyword gap analysis comparing resumes against target job descriptions",
      "Curated ATS-friendly templates (Modern, Classic, Minimal) with high-fidelity PDF export via PDFKit & Puppeteer",
      "Role-tailored Technical, Behavioral, and HR mock interview question generation secured by httpOnly JWT auth",
    ],
    caseStudy: {
      overview: {
        what: "ResumeAI is an end-to-end resume creation and career optimization platform. Job seekers draft structured resumes across clean templates, evaluate them against target job descriptions for ATS keyword alignment, rewrite weak bullets with AI, generate interview prep questions, and export print-ready PDFs.",
        whoFor: "Students, software engineers, and job seekers tailoring resumes for applicant tracking systems and technical interviews.",
        whyBuilt: "Many candidates get filtered out by ATS keyword mismatches or spend hours reformatting generic word-processor resumes for each application.",
        interesting: "Pairs a decoupled Next.js 16 App Router client with a dedicated Node.js/Express backend, Mongoose persistence, multi-provider LLM workflows, and dual PDF rendering via PDFKit and Puppeteer.",
      },
      problem:
        "Job seekers struggle to translate raw project work into concise, impact-oriented bullet points that align with specific job descriptions while maintaining clean, ATS-parseable PDF layouts.",
      solution:
        "I separated the client experience (Next.js 16 + Tailwind CSS v4 + Framer Motion) from a modular Express.js/MongoDB API server handling authentication (`httpOnly` JWT cookies), rate-limiting middleware, AI rewriting and ATS gap analysis via OpenAI and Gemini, and pixel-accurate PDF generation.",
      features: [
        {
          title: "AI Bullet Enhancement & Generation",
          detail:
            "Transforms rough experience notes into structured, action-oriented resume bullet points using OpenAI and Google Gemini workflows.",
        },
        {
          title: "ATS Score & Keyword Gap Analysis",
          detail:
            "Evaluates resume text against pasted job descriptions to highlight missing technical keywords and improvement opportunities.",
        },
        {
          title: "Curated Templates & PDF Export",
          detail:
            "Supports Modern, Classic, and Minimal ATS-compatible layouts rendered to crisp print-ready PDFs via PDFKit and Puppeteer.",
        },
        {
          title: "Tailored Interview Prep & Secure Auth",
          detail:
            "Generates Technical, Behavioral, and HR questions directly from the user's resume context, protected by JWT authentication in httpOnly cookies and API rate limiting.",
        },
      ],
      architecture: {
        caption: "Next.js 16 Client → Express.js REST API & Auth Middleware → MongoDB + OpenAI/Gemini + PDF Engine",
        layers: [
          {
            title: "Frontend Client",
            nodes: [
              { name: "Next.js 16 App Router", detail: "Resume editor, ATS analyzer UI, template previewer, Framer Motion" },
              { name: "Context State Management", detail: "Authenticated session & theme persistence" },
            ],
          },
          {
            title: "Backend API Server",
            nodes: [
              { name: "Express.js Router & Middleware", detail: "REST endpoints, httpOnly JWT cookie guard, rate limiting" },
              { name: "AI & PDF Utilities", detail: "OpenAI + Gemini prompt workflows · PDFKit / Puppeteer export" },
            ],
          },
          {
            title: "Data Persistence",
            nodes: [
              { name: "MongoDB + Mongoose", detail: "User accounts, structured resume documents, template preferences" },
            ],
          },
        ],
      },
      implementation: [
        {
          area: "Frontend Architecture",
          detail:
            "Structured around App Router pages (`app/`), modular UI components (`components/`), and React Context (`context/`) styled with Tailwind CSS v4 and Lucide icons.",
        },
        {
          area: "Backend & Security",
          detail:
            "Built an Express.js server (`routes/`, `models/`, `middleware/`, `utils/`) enforcing `httpOnly` cookie JWT verification and request rate limiting to protect LLM endpoints.",
        },
        {
          area: "Document Persistence & Export",
          detail:
            "Modeled flexible multi-section resume schemas in Mongoose and integrated PDFKit and Puppeteer helpers for predictable pagination and typography in exported PDFs.",
        },
      ],
      challenges: [
        "Keeping generated PDF layouts consistent with the browser template preview without clipping multi-page resumes.",
        "Handling LLM rate limits and latency gracefully during multi-step ATS analysis and bullet rewriting.",
      ],
      tradeoffs: [
        "Chose MongoDB with Mongoose over rigid relational tables so users can dynamically reorder, add, or omit optional resume sections without schema migrations.",
        "Stored JWTs in `httpOnly` cookies rather than `localStorage` to mitigate XSS token theft.",
      ],
      learnings: [
        "Separating structured resume data from presentation templates makes both ATS text extraction and PDF rendering substantially cleaner.",
        "Multi-provider AI helpers simplify switching between OpenAI and Gemini models when latency or quotas shift.",
      ],
      futureImprovements: [
        "Add version history and diffing per job application so users can track tailored resume variants.",
        "Introduce background async job queues for batch PDF exports under heavy concurrency.",
      ],
    },
  },
  {
    slug: "deep-research-agent",
    number: "05",
    name: "DeepResearch Agent",
    subtitle: "8-Stage Supervised Multi-Agent Research Pipeline",
    categoryLabel: "Agentic AI · Verification Pipeline",
    domains: ["Agentic AI", "Generative AI"],
    featured: false,
    status: "Live · 33 Automated Tests",
    tagline:
      "Runs parallel web research, cross-checks factual claims for conflicts, and audits every citation before export.",
    shortDescription:
      "An 8-stage LangGraph research pipeline that decomposes complex queries into 3–6 sub-questions, executes concurrent Tavily searches with quality-gated retries, flags conflicting data across sources, and generates cited Markdown, HTML, and PDF reports backed by PostgreSQL checkpoints.",
    image: "/images/projects/deep-research-agent.png",
    imageAlt:
      "DeepResearch Agent interface with research question prompt input, example queries, and Tavily/LangGraph badges",
    stack: [
      "Next.js",
      "FastAPI",
      "LangGraph",
      "Tavily",
      "PostgreSQL",
      "Redis",
      "Docker",
    ],
    primaryStack: ["LangGraph", "Tavily", "FastAPI", "PostgreSQL", "Next.js"],
    links: {
      demo: "https://deepsearch-agent-ng7h.vercel.app/",
      repo: "https://github.com/prakashramav/deepsearch_agent",
    },
    highlights: [
      "8 specialized stages: Planner, Parallel Researcher, Supervisor Quality Gate, Extractor, FactChecker, Analyst, Writer, CitationAgent",
      "Concurrent Tavily web retrieval via asyncio.Semaphore with URL normalization, tracking-param stripping, and deduplication",
      "Dynamic Supervisor refinement loop re-running retrieval whenever fewer than 3 distinct sources are gathered",
      "Citation auditing verifying inline [1], [2] references against stored URLs, plus Markdown, HTML, and PDF export",
    ],
    caseStudy: {
      overview: {
        what: "DeepResearch Agent behaves like an automated research team: given a broad or technical prompt, it splits the inquiry into 3–6 focused angles, searches the web concurrently, extracts claims with supporting quotes, detects conflicts between sources, and produces a cited executive report.",
        whoFor: "Analysts, engineers, and researchers needing multi-source synthesis with transparent source verification.",
        whyBuilt: "Single-prompt LLM research skips contradicting evidence, relies on stale training knowledge, and frequently fabricates plausible-looking citations.",
        interesting: "Separates claim extraction, conflict checking, and citation verification into distinct LangGraph stages persisted in PostgreSQL, backed by 33 unit and integration tests.",
      },
      problem:
        "Single-turn LLM search summarizes whatever top snippet appears first—missing opposing figures across sources, failing silently when search results are sparse, and inventing phantom URLs in bibliographies.",
      solution:
        "I built an 8-stage LangGraph pipeline persisted in PostgreSQL (`runs`, `sources`, `claims`). A Supervisor checks source adequacy (`>= 3` sources) and triggers refinement queries if needed, `FactCheckerAgent` flags numeric or factual contradictions across retrieved material, and `CitationAgent` verifies every inline reference against real stored URLs.",
      features: [
        {
          title: "3–6 Angle Decomposition & Concurrent Search",
          detail:
            "`PlannerAgent` decomposes questions into non-overlapping research angles, while `ResearchAgent` dispatches bounded concurrent Tavily API calls via `asyncio.Semaphore` and deduplicates URLs.",
        },
        {
          title: "Supervisor Quality Gate & Failure Isolation",
          detail:
            "Triggers refinement search retries when fewer than 3 sources are collected and isolates individual agent errors with fallback heuristics so runs complete gracefully.",
        },
        {
          title: "Claim Extraction & Conflict Detection",
          detail:
            "`ExtractorAgent` structures numbers, dates, and quotes into discrete records; `FactCheckerAgent` cross-references them across sources and surfaces disagreements inside a dedicated Claims Table.",
        },
        {
          title: "Audited Citations & Multi-Format Export",
          detail:
            "`CitationAgent` validates inline `[1]`, `[2]` citations against the source catalog before rendering reports exportable via `/export/markdown`, `/export/html`, and `/export/pdf`.",
        },
      ],
      architecture: {
        caption: "Question Form → FastAPI Background Task → 8-Stage LangGraph Pipeline → PostgreSQL Checkpoints → Export Engine",
        layers: [
          {
            title: "Frontend Dashboard",
            nodes: [
              { name: "Next.js 15 Research UI", detail: "QuestionForm, PlanViewer, StatusTracker, ClaimsTable, SourcesList, ReportViewer" },
            ],
          },
          {
            title: "FastAPI & Task Orchestration",
            nodes: [
              { name: "REST API (/api/v1/research)", detail: "Run creation, status polling, /sources, /claims, /export/{format}" },
              { name: "Supervisor StateGraph", detail: "Planner → Research (×N) → Gate (≥3 sources) → Extractor → FactChecker → Analyst → Writer → CitationAgent" },
            ],
          },
          {
            title: "External Search & Persistence",
            nodes: [
              { name: "Tavily Search Pool", detail: "Concurrent web search with URL normalization & tracking stripping" },
              { name: "PostgreSQL + Redis", detail: "Async SQLAlchemy models (runs/sources/claims) + Redis queue/cache" },
            ],
          },
        ],
      },
      implementation: [
        {
          area: "Backend Pipeline",
          detail:
            "Organized discrete modules under `backend/app/agents/` (`planner.py`, `researcher.py`, `extractor.py`, `fact_checker.py`, `analyst.py`, `writer.py`, `citation_agent.py`, `supervisor.py`) with Pydantic schemas and async SQLAlchemy + `psycopg`.",
        },
        {
          area: "Frontend Inspection",
          detail:
            "Built `useResearch.js` hook to poll run IDs cleanly, render sub-questions and conflict indicators in real time, and allow Run ID lookup via query parameters.",
        },
        {
          area: "Testing & Deployment",
          detail:
            "Containerized with Docker Compose (FastAPI, Next.js, PostgreSQL, Redis) and validated across 33 automated unit and integration tests in `backend/tests/`.",
        },
      ],
      challenges: [
        "Preventing search rate-limit spikes while running parallel sub-question lookups across multiple angles.",
        "Matching extracted inline citations accurately back to normalized canonical URLs after stripping UTM tracking parameters.",
      ],
      tradeoffs: [
        "Used `asyncio.Semaphore` concurrency limits + background task polling rather than blocking HTTP requests, keeping long multi-stage research runs resilient to client timeouts.",
        "Stored claims and sources in normalized relational tables (`runs`, `sources`, `claims`) instead of a single JSON blob so the UI can inspect verified claims independently.",
      ],
      learnings: [
        "Explicit quality gates (`>= 3` sources) and dedicated citation auditing eliminate nearly all phantom references in multi-step synthesis.",
        "Separating extraction from writing prevents narrative fluency from masking contradictory underlying data.",
      ],
      futureImprovements: [
        "Replace polling with Server-Sent Events (SSE) for sub-second stage streaming.",
        "Add support for uploading private PDFs alongside live Tavily web retrieval.",
      ],
    },
  },
  {
    slug: "interview-ai",
    number: "06",
    name: "Interview-AI",
    subtitle: "Real-Time Mock Interview & Video Evaluation Platform",
    categoryLabel: "Generative AI · Full Stack",
    domains: ["Generative AI", "Full Stack"],
    featured: false,
    status: "Live · Bot-Protected Endpoint",
    tagline:
      "Real-time mock interview platform combining Stream HD video, Gemini AI co-pilot questions, Clerk auth, and Arcjet security.",
    shortDescription:
      "Built with Next.js App Router, Clerk authentication, Prisma 7 + PostgreSQL, Stream Video & Chat SDKs, Google Gemini, Resend emails, and Arcjet rate-limiting/bot protection for scheduling, conducting, and evaluating mock technical interviews.",
    image: null,
    imageAlt:
      "Interview-AI live demo preview placeholder — automated headless capture blocked by Arcjet bot mitigation",
    screenshotNote:
      "Live screenshot unavailable via automated headless browser because the deployed app enforces Arcjet (@arcjet/next) bot mitigation (HTTP 403 Forbidden).",
    stack: [
      "Next.js",
      "Prisma",
      "PostgreSQL",
      "Clerk",
      "Stream SDK",
      "Google Gemini",
      "Arcjet",
      "Tailwind CSS",
    ],
    primaryStack: ["Next.js", "Prisma", "PostgreSQL", "Clerk", "Arcjet"],
    links: {
      demo: "https://interviewaii-i.vercel.app/",
      repo: "https://github.com/prakashramav/Interview-AI",
    },
    highlights: [
      "Live HD video & audio sessions with screen sharing, session recordings, and persistent chat via Stream Video & Chat SDKs",
      "Google Gemini integration for role-specific live question generation and structured post-interview feedback reports",
      "Clerk authentication paired with Prisma 7 + PostgreSQL (@prisma/adapter-pg) and a credit-based slot booking system",
      "Arcjet (@arcjet/next) bot detection and API rate limiting across endpoints, plus Resend + React Email notifications",
    ],
    caseStudy: {
      overview: {
        what: "Interview-AI (Prept) is a full-stack mock interview platform connecting candidates with technical interviewers through slot scheduling, live Stream HD video calls, persistent chat, credit management, and Gemini-powered question co-pilots and feedback reports.",
        whoFor: "Software engineering candidates practicing Frontend, Backend, System Design, and Product interviews, alongside interviewers managing availability and earnings.",
        whyBuilt: "Integrating real-time media streaming, authenticated scheduling, relational credit accounting, bot protection, and AI evaluation into one coherent Next.js App Router application.",
        interesting: "Combines Stream's Video & Chat infrastructure, Prisma 7's `@prisma/adapter-pg` driver, Clerk auth, Resend transactional emails, and Arcjet bot/rate-limit middleware (which actively blocks automated headless probes in production).",
      },
      problem:
        "Mock interview platforms fail when scheduling, video calls, persistent feedback, and abuse protection live across disconnected tools—leaving APIs vulnerable to bots and candidates without structured post-call analysis.",
      solution:
        "I integrated Next.js 16 App Router Server Actions with Prisma 7 + PostgreSQL for transactional slot and credit booking, Clerk for identity, Stream SDKs for HD video/recording/chat, Google Gemini for real-time question generation and feedback synthesis, and Arcjet middleware on API routes.",
      features: [
        {
          title: "Slot Scheduling & Credit System",
          detail:
            "Interviewers publish open availability slots and manage payout requests, while interviewees filter interviewers by domain and book sessions using recurring credits.",
        },
        {
          title: "HD Video, Recording & Persistent Chat",
          detail:
            "Powered by `@stream-io/video-react-sdk` and `stream-chat-react` for screen sharing, call recordings, and pre/post-session messaging.",
        },
        {
          title: "Gemini Live Co-Pilot & Feedback",
          detail:
            "Generates targeted System Design, DSA, and behavioral questions live for interviewers and compiles post-session feedback reports via `@google/generative-ai`.",
        },
        {
          title: "Arcjet Bot Defense & Transactional Email",
          detail:
            "Arcjet (`@arcjet/next`) shields routes from automated bots and burst abuse, while React Email + Resend delivers booking confirmations.",
        },
      ],
      architecture: {
        caption: "Next.js App Router & Server Actions → Clerk + Arcjet Middleware → Prisma/PostgreSQL + Stream SDK + Gemini + Resend",
        layers: [
          {
            title: "Client & Security Perimeter",
            nodes: [
              { name: "Next.js 16 UI (shadcn/ui + Tailwind v4)", detail: "Booking directory, interviewer dashboard, live video room" },
              { name: "Clerk Auth & Arcjet Middleware", detail: "Session identity, bot detection, and per-route rate limiting" },
            ],
          },
          {
            title: "Application & Real-Time Media",
            nodes: [
              { name: "Next.js Server Actions & API Routes", detail: "Booking transactions, credit accounting, feedback persistence" },
              { name: "Stream Video & Chat SDKs", detail: "WebRTC HD calls, screen share, recording playback, chat channels" },
            ],
          },
          {
            title: "AI, Database & Messaging",
            nodes: [
              { name: "Prisma 7 + PostgreSQL", detail: "Users, availability slots, bookings, credit ledgers (@prisma/adapter-pg)" },
              { name: "Google Gemini & Resend", detail: "Question co-pilot, post-call evaluation, React Email notifications" },
            ],
          },
        ],
      },
      implementation: [
        {
          area: "Database & Server Logic",
          detail:
            "Used Next.js Server Actions (`actions/`) paired with Prisma 7 (`prisma/schema.prisma`, `prisma.config.ts`) and `@prisma/adapter-pg` for serverless PostgreSQL compatibility.",
        },
        {
          area: "UI & Component System",
          detail:
            "Built accessible primitives with shadcn/ui, Radix UI, Framer Motion, Sonner toasts, and Shiki syntax highlighting.",
        },
        {
          area: "Email & Security Verification",
          detail:
            "Authored React Email templates in `emails/` dispatched via Resend and verified Arcjet bot rules directly on live production routes.",
        },
      ],
      challenges: [
        "Synchronizing credit deductions with slot availability cleanly to avoid double-bookings during concurrent requests.",
        "Coordinating Stream call tokens, Clerk webhook/user IDs, and PostgreSQL user records across environments.",
      ],
      tradeoffs: [
        "Used Next.js Server Actions alongside Prisma rather than maintaining a separate backend service, simplifying deployment on Vercel.",
        "Enabled strict Arcjet bot detection on edge/API routes—which stops automated scrapers (including headless screenshot bots) while preserving normal browser access.",
      ],
      learnings: [
        "Real-time WebRTC platforms depend heavily on clean token lifecycle management and deterministic database transactions around booking state.",
        "Layered security at the edge (Clerk + Arcjet) protects expensive AI and media endpoints before database queries execute.",
      ],
      futureImprovements: [
        "Add collaborative live code editor sync alongside Stream video inside technical interview rooms.",
        "Include automated transcript extraction for richer timestamped Gemini rubric evaluations.",
      ],
    },
  },
  {
    slug: "ai-growise",
    number: "07",
    name: "AI Growise",
    subtitle: "AI-Powered Personal Finance Command Center",
    categoryLabel: "Generative AI · FinTech",
    domains: ["Generative AI", "Full Stack"],
    featured: false,
    status: "Live",
    tagline:
      "Tracks cash flow, visualizes spending categories, and provides Gemini financial insights with deterministic fallbacks.",
    shortDescription:
      "A full-stack personal finance platform combining a Next.js App Router + Recharts dashboard with a Node.js, Express.js, and MongoDB backend—featuring cookie-based JWT authentication, AI transaction categorization, and a fallback-resilient Gemini advisor.",
    image: "/images/projects/ai-growise.png",
    imageAlt:
      "AI Growise landing interface showing financial insights headline, navigation, and dashboard preview",
    stack: [
      "Next.js",
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Recharts",
      "Google Gemini",
      "Tailwind CSS",
    ],
    primaryStack: ["Next.js", "Node.js", "Express.js", "MongoDB", "Recharts"],
    links: {
      demo: "https://growise-ai-finance8.vercel.app/",
      repo: "https://github.com/prakashramav/growiseAI",
    },
    highlights: [
      "Interactive income, expense, and category-breakdown visualizations powered by Recharts and Tailwind CSS v4",
      "Context-aware GrowWise AI financial chat and low-to-medium risk allocation advisor via Google Gemini API",
      "Hybrid fallback engine guaranteeing uninterrupted budgeting guidance during LLM API outages or quota spikes",
      "Cookie-based JWT session authentication with protected route guards and Express.js/Mongoose REST APIs",
    ],
    caseStudy: {
      overview: {
        what: "AI Growise is a personal financial tracking and advisory web application that aggregates net balance, income, and expenditure records into interactive charts while pairing user budget context with a Gemini-powered assistant.",
        whoFor: "Individuals and students seeking clear visibility into monthly cash flow, spending categories, and savings habits.",
        whyBuilt: "Spreadsheets and static expense trackers lack conversational guidance, while raw AI advisors lose accuracy without grounded transaction totals and resilient fallback behavior.",
        interesting: "Implements backend context optimization before sending financial summaries to Gemini alongside a deterministic rule-based fallback advisor when external AI endpoints throttle.",
      },
      problem:
        "Most personal finance apps treat analytics and AI advice separately—or break entirely when an external LLM API hits rate limits—while exposing sensitive financial routes without clean cookie-based auth guards.",
      solution:
        "I paired a Next.js App Router + Recharts frontend with an Express.js + Mongoose backend using cookie-based JWT auth. The backend aggregates minimal financial context for Gemini prompts and seamlessly fails over to deterministic savings-rate heuristics if the AI provider is unavailable.",
      features: [
        {
          title: "Cash-Flow & Category Analytics",
          detail:
            "Interactive Recharts visualizations track net balance, total income vs. spending trends, and category breakdowns across dark and light themes (`next-themes`).",
        },
        {
          title: "Context-Grounded Financial Assistant",
          detail:
            "Chats with users about budgets and savings targets using backend-summarized account context without dumping raw database documents.",
        },
        {
          title: "Resilient Fallback Advisory Engine",
          detail:
            "Automatically degrades to deterministic savings-rate calculations and low/medium-risk allocation suggestions if Gemini API quotas are hit.",
        },
        {
          title: "Cookie-Based JWT Route Protection",
          detail:
            "Secures user sessions via browser cookies with automatic route protection across login and dashboard views.",
        },
      ],
      architecture: {
        caption: "Next.js App Router + Recharts UI → Express.js REST API & Cookie JWT Auth → MongoDB + Gemini Advisor w/ Fallback",
        layers: [
          {
            title: "Frontend Client",
            nodes: [
              { name: "Next.js App Router UI", detail: "Recharts dashboards, Framer Motion transitions, next-themes support" },
            ],
          },
          {
            title: "Backend & AI Layer",
            nodes: [
              { name: "Node.js + Express.js API", detail: "Cookie JWT verification, transaction CRUD, context summarization" },
              { name: "Gemini Advisor + Fallback Logic", detail: "Google Gemini insights with deterministic fallback on API failure" },
            ],
          },
          {
            title: "Persistence",
            nodes: [
              { name: "MongoDB (Mongoose)", detail: "User profiles, income/expense ledgers, categorized transactions" },
            ],
          },
        ],
      },
      implementation: [
        {
          area: "Frontend Visualization",
          detail:
            "Implemented responsive dark/light analytics dashboards with Recharts, Tailwind CSS v4, Lucide icons, and React Context state.",
        },
        {
          area: "Backend Context Optimization",
          detail:
            "Pre-aggregated transaction totals and category distributions in Express before invoking Google Gemini, reducing token overhead and preserving user privacy.",
        },
      ],
      challenges: [
        "Preventing advisor downtime during API quota limits without returning empty error banners to users.",
        "Handling dark/light theme synchronization cleanly across chart SVG ticks and tooltips.",
      ],
      tradeoffs: [
        "Summarized financial metrics server-side prior to LLM calls rather than sending raw transaction arrays, balancing insight quality against prompt size and privacy.",
      ],
      learnings: [
        "Designing graceful deterministic fallbacks for AI features turns unreliable third-party rate limits into invisible UX.",
      ],
      futureImprovements: [
        "Support CSV/OFX bank statement imports with batch duplicate detection.",
        "Add recurring subscription reminders and goal-milestone alerts.",
      ],
    },
  },
  {
    slug: "recruiter",
    number: "08",
    name: "Recruitment Portal",
    subtitle: "Talentify — Role-Based Hiring & Applicant Tracking System",
    categoryLabel: "Full Stack · Backend & RBAC",
    domains: ["Full Stack", "Backend"],
    featured: false,
    status: "Live",
    tagline:
      "Role-based Applicant Tracking System with Multer PDF uploads, live resume preview, ATS checks, and pipeline stages.",
    shortDescription:
      "A MERN full-stack recruitment platform separating Applicant and Recruiter workflows with JWT authentication, Zod schema validation on both client and server, TanStack React Query state caching, disk-based PDF uploads via Multer, and stage-based candidate tracking.",
    image: "/images/projects/recruiter.png",
    imageAlt:
      "Talentify Recruitment Portal landing screen with Find Jobs and Post a Job entry actions",
    stack: [
      "React",
      "TanStack Query",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Zod",
      "Tailwind CSS",
    ],
    primaryStack: ["React", "Node.js", "Express.js", "MongoDB"],
    links: {
      demo: "https://recruiter-ashen.vercel.app/",
      repo: "https://github.com/prakashramav/recruiter",
    },
    highlights: [
      "Strict Role-Based Access Control (RBAC) separating Applicant job discovery/tracking from Recruiter pipeline controls",
      "Shared Zod validation across React Hook Form on the client and Express middleware on the server",
      "Disk-based PDF resume uploads via Multer with live client-side preview powered by react-pdf",
      "ATS match scoring endpoint (/check-ats) and multi-stage candidate workflow (New → Reviewed → Shortlisted → Rejected → No Show)",
    ],
    caseStudy: {
      overview: {
        what: "Talentify (Recruitment Portal) is a full-stack Applicant Tracking System connecting job seekers and recruiters. Applicants browse filtered roles, preview uploaded PDF resumes, run ATS match checks, and monitor application statuses; recruiters publish roles, review resumes, schedule interviews, and track aggregated metrics.",
        whoFor: "Hiring teams managing structured candidate pipelines and applicants tracking multi-stage applications.",
        whyBuilt: "Demonstrating clean MERN backend engineering: layered controllers/services/routes, strict Zod input validation, disk file handling instead of bloated Base64 database strings, and TanStack Query caching.",
        interesting: "Implements disk-based Multer PDF storage with `react-pdf` live preview, centralized Express error handling (`AppError`), Helmet + rate-limit hardening, and Jest test coverage.",
      },
      problem:
        "Small recruitment tools frequently store raw Base64 PDFs inside MongoDB documents (degrading query performance), skip server-side schema checks, and mix applicant and recruiter routes without clear role separation.",
      solution:
        "I structured the Express backend cleanly into routes, controllers, services, middlewares, and Zod validators. PDF uploads stream to disk via Multer and render cleanly via `react-pdf`, while TanStack React Query keeps client cache synchronized across ATS checks and status updates.",
      features: [
        {
          title: "Applicant Discovery, Preview & ATS Check",
          detail:
            "Search and filter postings, preview PDF resumes before applying using `react-pdf`, run `/api/v1/jobs/:jobId/applications/check-ats`, and track real-time statuses.",
        },
        {
          title: "Recruiter Pipeline & Metrics Dashboard",
          detail:
            "Publish or close listings, securely inspect candidate PDFs, schedule interview slots, and advance stages (`New → Reviewed → Shortlisted → Rejected → No Show`).",
        },
        {
          title: "Layered Express Security & Validation",
          detail:
            "Enforces JWT auth, bcryptjs password hashing, Helmet security headers, `express-rate-limit`, centralized `AppError` handling, and Zod payload validation.",
        },
      ],
      architecture: {
        caption: "React 18 (Vite) + TanStack Query → Express Layered API (Auth/Zod/Multer) → MongoDB & File Storage",
        layers: [
          {
            title: "Frontend (React 18 + Vite)",
            nodes: [
              { name: "Feature Slices & Pages", detail: "React Router v6, React Hook Form + Zod, react-pdf resume viewer" },
              { name: "TanStack React Query", detail: "Server state synchronization, optimistic status updates, Axios interceptors" },
            ],
          },
          {
            title: "Backend (Node.js + Express)",
            nodes: [
              { name: "Middleware & Validators", detail: "JWT RBAC guard, Helmet, CORS, rate limiting, Multer upload, Zod schemas" },
              { name: "Controllers & Services", detail: "/api/v1/auth, /jobs, /applications, /applications/stats, /check-ats" },
            ],
          },
          {
            title: "Storage",
            nodes: [
              { name: "MongoDB + Disk Uploads", detail: "Mongoose schemas for users/jobs/applications + static PDF directory" },
            ],
          },
        ],
      },
      implementation: [
        {
          area: "Backend Layering",
          detail:
            "Separated HTTP transport (`routes/`, `controllers/`) from business queries (`services/`) and validation (`validators/`), paired with Jest tests.",
        },
        {
          area: "Frontend Architecture",
          detail:
            "Organized `src/features/` slices (`Auth`, `Jobs`, `Applications`) backed by custom React Query hooks and Tailwind utility merging (`cn`).",
        },
      ],
      challenges: [
        "Avoiding document bloat in MongoDB when applicants upload multi-page PDF resumes.",
        "Keeping applicant status badges and recruiter aggregate statistics consistent after pipeline transitions.",
      ],
      tradeoffs: [
        "Stored PDF resumes on disk via Multer rather than Base64 in MongoDB; for multi-instance cloud scaling, this cleanly swaps to an S3-compatible object store.",
      ],
      learnings: [
        "Enforcing shared Zod validation rules across both React Hook Form and Express middleware eliminates entire classes of API contract mismatches.",
      ],
      futureImprovements: [
        "Move Multer local disk uploads to signed cloud object storage (S3/R2) for stateless horizontal scaling.",
        "Add calendar invite generation (.ics) when recruiters schedule candidate interview slots.",
      ],
    },
  },
];

export const projectCategories = [
  "All Projects",
  "Agentic AI",
  "Generative AI",
  "Full Stack",
  "Backend",
];

export function getFeaturedProjects() {
  return projects.filter((p) => p.featured);
}

export function getAdditionalProjects() {
  return projects.filter((p) => !p.featured);
}

export function getProjectBySlug(slug) {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug) {
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return { prev: null, next: null };
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return { prev, next };
}
