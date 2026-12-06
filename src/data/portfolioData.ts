import { PortfolioData } from '../types';

export const portfolioData: PortfolioData = {
  personal: {
    name: "ARYAN NEGI",
    firstName: "Aryan",
    lastName: "Negi",
    title: "Backend & Distributed Systems Engineer",
    positioning:
      "Backend & Distributed Systems Engineer building high-concurrency APIs, resilient gateways, and containerized infrastructure with Python (FastAPI), TypeScript (Node.js), PostgreSQL, Redis, and Docker.",
    availability: "Open to Backend, Distributed Systems & Full-Stack roles",
    location: "New Delhi, India",
    email: "aryannegiofficial@gmail.com",
    social: {
      github: "https://github.com/negikarecode",
      githubDisplay: "github.com/negikarecode",
      linkedin: "https://www.linkedin.com/in/aryannegi29",
      linkedinDisplay: "linkedin.com/in/aryannegi29",
    },
    bio: {
      headline:
        "Backend & Distributed Systems Engineer building high-concurrency APIs, resilient gateways, and containerized infrastructure.",
      short:
        "Focused on correctness under contention, deterministic failure recovery, and shipping measurable, resilient systems.",
      paragraphs: [
        "Based in New Delhi, I'm a B.Sc. (Hons.) Computer Science student at Delhi University focused on backend engineering and distributed systems—building and load-testing concurrent services, lock-safe databases, and sandboxed workers.",
        "From engineering 5-stage async LLM gateways and Redis Lua rate limiters to double-entry financial ledgers and seccomp-hardened Docker sandboxes, I prioritize reliability under load and end-to-end observability.",
        "Certified as an IBM Full Stack Software Developer, I also bring production experience from web engineering internships at Open Limits and Klynt Solutions alongside client operations and B2B growth roles at IE Study Abroad and Starblish.",
      ],
    },
    resumePdfUrl: "/Aryan_Negi_Resume.pdf",
  },

  experiences: [
    {
      company: "Open Limits",
      role: "Web Developer (Intern)",
      period: "2025–26",
      duration: "6 Months",
      location: "New Delhi / Remote",
      category: "engineering",
      description:
        "Customized Shopify e-commerce storefronts, built modular theme components, and optimized store performance.",
      bullets: [
        "Built modular Shopify theme sections using Liquid, HTML5, CSS3, and JavaScript for flexible merchandising.",
        "Resolved cross-browser layout inconsistencies and responsive bugs across mobile, tablet, and desktop viewports.",
        "Optimized theme asset loading and scripts to increase page load speeds and streamline the mobile checkout.",
      ],
      techStack: ["Shopify Liquid", "JavaScript", "HTML5 & CSS3", "Theme Optimization"],
      badgeColor: "mint",
    },
    {
      company: "Klynt Solutions",
      role: "Web Developer (Intern)",
      period: "2025",
      duration: "3 Months",
      location: "New Delhi / Remote",
      category: "engineering",
      description:
        "Developed responsive client web interfaces focusing on layout fidelity and vanilla DOM interactivity.",
      bullets: [
        "Built responsive web interfaces from design mockups utilizing semantic HTML5, CSS Grid/Flexbox, and JavaScript.",
        "Implemented DOM manipulation scripts for dynamic modals, interactive widgets, and responsive navigation menus.",
        "Conducted cross-device responsive testing to ensure layout integrity and smooth rendering across targeted devices.",
      ],
      techStack: ["HTML5 & CSS3", "JavaScript", "DOM Manipulation", "Responsive Layouts"],
      badgeColor: "yellow",
    },
    {
      company: "IE Study Abroad",
      role: "Student Experience Intern",
      period: "Dec 2026 – Present",
      location: "New Delhi (On-site)",
      category: "operations",
      description:
        "Supporting prospective students and families through study-abroad admissions, application workflows, and counselling coordination.",
      bullets: [
        "Guided prospective students and parents through admissions milestones, documentation requirements, and counselling schedules.",
        "Managed university application workflows and coordinated with senior consultants to keep submissions on track.",
      ],
      techStack: ["Student Support", "Application Workflows", "Operations"],
      badgeColor: "pink",
    },
    {
      company: "Starblish",
      role: "Business Development & Lead Gen (Intern)",
      period: "Nov 2026 – Present",
      location: "Remote",
      category: "operations",
      description:
        "International B2B lead generation and client acquisition across e-commerce, D2C, and retail verticals.",
      bullets: [
        "Researched international B2B prospects across e-commerce and D2C verticals, targeting founders and C-suite decision-makers.",
        "Executed LinkedIn and email outreach campaigns, qualified leads against requirements, and maintained CRM pipelines.",
      ],
      techStack: ["B2B Lead Gen", "Outreach Campaigns", "CRM Tracking"],
      badgeColor: "sky",
    },
  ],

  projects: [
    {
      id: "fluxguard",
      title: "FluxGuard",
      tag: "PROJECT #01",
      subtitle: "Distributed LLM & API Cost-Control Gateway",
      role: "Backend / Systems Engineer",
      period: "2026",
      isFlagship: true,
      goal: "Enforce exact multi-tenant LLM cost/rate controls, semantic caching, and outbound secret scrubbing under heavy concurrent streaming traffic.",
      solution: "Engineered a 5-stage async FastAPI gateway with Redis Lua EVALSHA rate limiting, pgvector HNSW semantic cache, and zero-copy SSE streaming.",
      terminalSpec: {
        windowLabel: "spec:\\fluxguard\\bench.sys",
        metrics: [
          "58.9 RPS (300 concurrent, 0 errors)",
          "91.3% Semantic Cache Hit Rate",
          "6.74 ms → 0.77 ms Latency (-88.6%)",
          "Exact 60 RPM Cap (0 Race Leaks)",
        ],
        pipeline:
          "5-STAGE ASYNC: Redis Lua Rate Gate -> tiktoken Reserve -> pgvector HNSW (>=0.94) -> PII Scrubber -> Zero-Copy SSE",
      },
      bullets: [
        "Engineered an OpenAI-compatible /v1/chat/completions 5-stage async gateway with zero-copy SSE streaming, per-model circuit breakers, and Prometheus /metrics.",
        "Built an atomic per-tenant RPM/TPM rate limiter in Redis via Lua (EVALSHA) with tiktoken budget pre-reservation and post-stream reconciliation.",
        "Implemented a PostgreSQL + pgvector HNSW semantic cache (>= 0.94 cosine similarity) and an outbound PII/secret scrubber (AWS keys, JWTs, high-entropy tokens, PAN/Aadhaar), cutting single-request latency by 88.6%.",
      ],
      techStack: ["Python 3.12", "FastAPI", "Redis (Lua)", "PostgreSQL + pgvector", "Prometheus", "Docker"],
      links: {
        code: "https://github.com/negikarecode/FluxGuard",
      },
    },
    {
      id: "seatlock",
      title: "SeatLock",
      tag: "PROJECT #02",
      subtitle: "High-Concurrency Event Ticketing & Seat-Reservation Engine",
      role: "Backend / Systems Engineer",
      period: "2026",
      isFlagship: true,
      goal: "Prevent overselling, deadlocks, and thundering herds during flash-sale seat reservations.",
      solution: "Architected an Nginx + multi-replica FastAPI booking engine with Redis ZSET queue admission, sorted row locking, and distributed hold reaping.",
      terminalSpec: {
        windowLabel: "spec:\\seatlock\\bench.sys",
        metrics: [
          "93.46 RPS (500-User Locust Test)",
          "0 Oversells Across 416 Bookings",
          "57/57 Pytest Tests Passing",
          "100-Buyer Stampede → 10 Booked, 90 HTTP 409",
        ],
        pipeline:
          "Nginx -> 2x FastAPI -> Redis ZSET Queue (HMAC-SHA256 JWT) -> FOR UPDATE SKIP LOCKED + 5s Reaper",
      },
      bullets: [
        "Architected a flash-sale seat-booking backend behind Nginx + 2 FastAPI replicas, using sorted FOR UPDATE SKIP LOCKED and PostgreSQL partial unique indexes to guarantee zero oversells.",
        "Built a Redis ZSET virtual waiting room with signed HMAC-SHA256 JWT admission tokens, dual-layer Idempotency-Key protection, and a distributed-locked Reaper reclaiming expired holds every 5s.",
        "Verified under a 60s 500-user Locust load test (93.46 RPS, 0 oversells) and 57 automated integration and concurrency tests.",
      ],
      techStack: ["Python 3.12", "FastAPI", "PostgreSQL 16", "Redis 7", "Nginx", "Docker"],
      links: {
        code: "https://github.com/negikarecode/SeatLock",
      },
    },
    {
      id: "judgebox",
      title: "Judgebox",
      tag: "PROJECT #03",
      subtitle: "Distributed Sandboxed Code Execution & Streaming Worker Engine",
      role: "Backend / Systems Engineer",
      period: "2026",
      isFlagship: true,
      goal: "Execute untrusted user code safely at high throughput while streaming live stdout/stderr over WebSockets without dropped frames.",
      solution: "Built a Redis Streams worker pool launching hardened seccomp/cgroup-v2 Docker sandboxes paired with Pub/Sub + XRANGE deduplicated streaming.",
      terminalSpec: {
        windowLabel: "spec:\\judgebox\\bench.sys",
        metrics: [
          "19.57 Submissions/sec (200-Job Stress Test)",
          "80.94 ms p50 Exec Time",
          "100% WS Delivery (200/200)",
          "0 Leaked Containers / Zombies",
        ],
        pipeline:
          "Ingest API -> Redis Streams (XREADGROUP/XAUTOCLAIM) -> Docker Sandbox (seccomp/cgroup v2) -> WS + XRANGE Replay",
      },
      bullets: [
        "Built an idempotent job ingestion API backed by PostgreSQL and durable Redis Streams (XADD / XREADGROUP / XAUTOCLAIM) across concurrent worker coroutines.",
        "Hardened untrusted code execution in isolated Docker sandboxes (network_mode=\"none\", read-only rootfs, cap_drop=[\"ALL\"], custom seccomp-bpf, cgroup v2 CPU/RAM limits, pids_limit=16).",
        "Implemented real-time WebSocket output streaming combining Redis Pub/Sub with XRANGE replay and sequence deduplication for 100% frame delivery accuracy.",
      ],
      techStack: ["Python 3.12", "FastAPI", "Redis Streams & Pub/Sub", "WebSockets", "Docker (Seccomp/Cgroups)", "PostgreSQL"],
      links: {
        code: "https://github.com/negikarecode/Judgebox",
      },
    },
    {
      id: "ledgerflow",
      title: "LedgerFlow",
      tag: "PROJECT #04",
      subtitle: "Multi-Tenant Double-Entry Financial Ledger & Webhook Delivery Engine",
      role: "Backend / Systems Engineer",
      period: "2026",
      isFlagship: true,
      goal: "Guarantee zero-discrepancy double-entry accounting and reliable, SSRF-safe webhook delivery under multi-account contention.",
      solution: "Built a TypeScript/Node.js ledger using lexicographical row locking, Transactional Outbox with BullMQ fair polling, and DNS-pinned webhook delivery.",
      terminalSpec: {
        windowLabel: "spec:\\ledgerflow\\bench.sys",
        metrics: [
          "359/359 Automated Tests Passing",
          "67.1 req/s Multi-Account Contention",
          "0 HTTP 500 Errors",
          "Δ = 0 Paise Reconciliation",
        ],
        pipeline:
          "Sorted SELECT FOR UPDATE -> Transactional Outbox -> BullMQ Fair Poll -> Circuit Breaker + HMAC/SSRF Firewall",
      },
      bullets: [
        "Built a double-entry ledger in TypeScript/Node.js using lexicographical SELECT ... FOR UPDATE row locking to prevent overdrafts and circular deadlocks, verified via snapshot-isolation reconciliation (Δ = 0 paise).",
        "Implemented the Transactional Outbox pattern with windowed SQL fair polling in BullMQ, per-endpoint circuit breakers, and token-bucket rate limiting.",
        "Secured outbound webhooks with Stripe-style HMAC-SHA256 signatures and an SSRF firewall with DNS socket pinning, backed by 359 passing tests.",
      ],
      techStack: ["TypeScript", "Node.js", "Express", "PostgreSQL 16", "Redis 7 (BullMQ)", "Prometheus & Grafana"],
      links: {
        code: "https://github.com/negikarecode/LedgerFLow",
      },
    },
    {
      id: "cuetmate",
      title: "CUETMate",
      tag: "FULL-STACK",
      subtitle: "Diagnostic & Mock Test Platform for CUET UG Aspirants",
      role: "Full Stack Developer",
      period: "2025",
      isFlagship: false,
      goal: "Build a preparation platform offering full-length mock tests, chapter-wise practice tests, previous year question archives, and a 150-question diagnostic cycle to identify learning gaps.",
      solution: "Developed the testing engine and performance analytics using React, Django REST framework, and MySQL to deliver structured mock exams and improvement insights.",
      bullets: [
        "Developed the full-stack test engine supporting chapter-wise practice modules, timed mock examinations, and indexed previous year questions (PYQs).",
        "Integrated a 150-question diagnostic cycle system to identify subject weaknesses and generate personalized improvement insights.",
        "Constructed a relational MySQL database schema integrated with Django REST API endpoints for secure, low-latency question retrieval and review.",
      ],
      techStack: ["React", "Python", "Django", "MySQL", "Tailwind CSS", "REST APIs"],
      links: {
        demo: "https://cuetmate.vercel.app/",
      },
      screenshots: [
        {
          src: "/projects/cuetmate-1.png",
          alt: "CUETMate landing page with exam preparation headline, features, and CBT simulator preview",
          caption: "Landing page with interactive computer-based test simulator preview",
          width: 1638,
          height: 935,
        },
        {
          src: "/projects/cuetmate-2.png",
          alt: "CUETMate student dashboard showing diagnostic test banner, performance graph, and priority study topics",
          caption: "Student dashboard showing diagnostic test status, score trend chart, and priority topics to fix",
          width: 1636,
          height: 930,
        },
      ],
    },
    {
      id: "urban-essentials",
      title: "Urban Essentials",
      tag: "CLIENT WORK",
      subtitle: "Shopify Storefront Customization & Merchandising",
      role: "Web Developer",
      period: "2025",
      isFlagship: false,
      isShopifyStore: true,
      goal: "Customize a Shopify storefront with responsive layouts, optimized product pages, and intuitive navigation.",
      solution: "Built custom theme templates using Liquid, HTML, CSS, and JavaScript, refining product pages and storefront usability.",
      bullets: [
        "Built custom Shopify storefront sections using Liquid, HTML, CSS, and JavaScript, creating modular theme templates for flexible merchandising.",
        "Customized product detail pages with instant variant pickers, dynamic stock indicators, and a sticky mobile add-to-cart tray.",
        "Refactored theme stylesheets to eliminate responsive layout inconsistencies and streamline the mobile checkout experience.",
      ],
      techStack: ["Shopify Liquid", "HTML5", "CSS3", "JavaScript", "Tailwind CSS", "Mobile UX"],
      links: {
        demo: "https://urbanessentialsindia.com/",
      },
      screenshots: [
        {
          src: "/projects/urban-essentials-2.webp",
          alt: "Urban Essentials homepage showing routine collection hero banner, product value badges, and featured carry collection",
          caption: "Storefront homepage with hero collection banner, feature badges, and featured backpack",
          width: 1600,
          height: 912,
        },
        {
          src: "/projects/urban-essentials-1.webp",
          alt: "Urban Essentials product page displaying stainless steel tiffin box, color variant options, price, and add to bag buttons",
          caption: "Product page with color variant selector, stock status, and add-to-bag actions",
          width: 1600,
          height: 910,
        },
      ],
    },
  ],

  skills: [
    {
      title: "Languages",
      skills: [
        { name: "Python 3.12", tagColor: "yellow", iconType: "python" },
        { name: "TypeScript", tagColor: "sky", iconType: "typescript" },
        { name: "Node.js", tagColor: "mint", iconType: "nodejs" },
        { name: "C++", tagColor: "lavender", iconType: "cpp" },
        { name: "SQL", tagColor: "sky", iconType: "sql" },
        { name: "Bash", tagColor: "pink", iconType: "bash" },
      ],
    },
    {
      title: "Backend & Web",
      skills: [
        { name: "FastAPI", tagColor: "mint", iconType: "fastapi" },
        { name: "Express", tagColor: "yellow", iconType: "express" },
        { name: "WebSockets", tagColor: "lavender", iconType: "websockets" },
        { name: "REST APIs", tagColor: "pink", iconType: "api" },
        { name: "Django", tagColor: "mint", iconType: "django" },
        { name: "React", tagColor: "sky", iconType: "react" },
        { name: "Next.js", tagColor: "yellow", iconType: "nextjs" },
        { name: "SQLAlchemy", tagColor: "pink", iconType: "sqlalchemy" },
      ],
    },
    {
      title: "Data & Messaging",
      skills: [
        { name: "PostgreSQL 16 (pgvector)", tagColor: "sky", iconType: "postgresql" },
        { name: "Redis 7 (Streams, Lua, BullMQ)", tagColor: "pink", iconType: "redis" },
        { name: "MySQL", tagColor: "yellow", iconType: "mysql" },
      ],
    },
    {
      title: "Infra & Observability",
      skills: [
        { name: "Docker (Seccomp, Cgroups, Compose)", tagColor: "sky", iconType: "docker" },
        { name: "Nginx", tagColor: "mint", iconType: "nginx" },
        { name: "Prometheus", tagColor: "pink", iconType: "prometheus" },
        { name: "Grafana", tagColor: "yellow", iconType: "grafana" },
        { name: "Linux", tagColor: "lavender", iconType: "linux" },
        { name: "Git & GitHub", tagColor: "mint", iconType: "git" },
      ],
    },
  ],

  education: [
    {
      school: "Delhi University",
      degree: "B.Sc. (Hons.) Computer Science",
      period: "2025 – 2028",
      location: "New Delhi, India",
      details: "Coursework in data structures, algorithms, database systems, and software engineering.",
    },
    {
      school: "The Srijan School",
      degree: "Senior Secondary Education",
      period: "Completed 2025",
      location: "New Delhi, India",
      details: "",
    },
  ],

  certifications: [
    {
      title: "IBM Full Stack Software Developer",
      issuer: "IBM",
      year: "2025",
      certificatePdfUrl: "/certs/ibm-full-stack-certificate.pdf",
      topicsCovered: [
        "Front-End Development with React",
        "Back-End Services & Architecture",
        "Relational Database Integration",
        "Application Security & DevOps Foundations",
      ],
    },
  ],
};
