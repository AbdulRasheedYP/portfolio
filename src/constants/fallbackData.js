export const FALLBACK_SETTINGS = {
  subtitle: "Hello, I'm",
  name: "Abdul Rasheed YP",
  roles: "Full-Stack Developer, Backend & AI Applications, Python & FastAPI / Django, React & Modern Web, PostgreSQL & Cloud",
  heroDesc: "Full-Stack Developer specializing in Backend & AI Applications, scalable REST APIs, and modern React interfaces. Experienced in Python, Django, FastAPI, PostgreSQL, LLM/RAG workflows, and AWS deployment.",
  about: `Full-Stack Developer specializing in Backend & AI Applications with hands-on experience building scalable web applications, REST APIs, and intelligent systems using Python, Django, Django REST Framework, FastAPI, PostgreSQL, and React.

Alongside core backend architecture and database design, I build responsive frontend interfaces and LLM-powered workflows—including RAG pipelines, structured function calling, and multi-step agent systems.

My technical foundation also includes secure JWT/OAuth authentication, relational data modeling, modern React/Tailwind UIs, and production deployment using AWS EC2, Gunicorn, and Nginx.`,
  phone: "+91 9778106863",
  email: "abdulrasheed5140@gmail.com",
  location: "Kerala, India",
  profileImg: "/img/profile-pic.png",
  resumeUrl: "/img/AbdulRasheedCV_new.pdf",
  freelanceState: "available",
  bgHero: "/img/working_with_lap.jpg",
  bgAbout: "/img/working_with_lap.jpg",
  bgJourney: "",
  journeyBanner: "/img/sitting_working.jpeg",
  bgSkills: "/img/lap.jpg",
  bgServices: "/img/lap.jpg",
  bgProjects: "/img/lap.jpg",
  bgContact: "/img/team.jpeg",
  bgGal1: "/img/elephant.png",
  bgGal2: "/img/firnds.jpeg",
  bgGal3: "/img/office.png",
  bgGal4: "/img/sitting_working.jpeg",
  bgGal5: "/img/team.jpeg",
  bgGal6: "/img/working.jpeg",
  bgGal7: "/img/working_with_lap.jpg"
};

export const formatBgUrl = (url) => {
  if (!url) return undefined;
  let trimmed = url.trim();
  if (!trimmed) return undefined;
  if (trimmed.endsWith(".jpe")) trimmed += "g";
  if (
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("data:") ||
    trimmed.startsWith("/")
  ) {
    return trimmed;
  }
  return `/${trimmed}`;
};

export const formatBgStyle = (url) => {
  if (!url || typeof url !== "string" || !url.trim() || url.trim() === "none") {
    return { backgroundImage: "none" };
  }
  const formatted = formatBgUrl(url);
  if (!formatted) return { backgroundImage: "none" };
  return { backgroundImage: `url('${formatted}')` };
};

export const getSectionBgProps = (url) => {
  if (!url || typeof url !== "string" || !url.trim() || url.trim() === "none") {
    return { className: "section-card", style: undefined };
  }
  const formatted = formatBgUrl(url);
  if (!formatted) {
    return { className: "section-card", style: undefined };
  }
  return {
    className: "section-card has-section-bg",
    style: { "--section-bg-img": `url('${formatted}')` }
  };
};

export const FALLBACK_SKILLS = [
  { id: "sk-python", name: "Python", icon: "fab fa-python", color: "#3776AB", order: 1 },
  { id: "sk-django", name: "Django", icon: "fas fa-server", color: "#10B981", order: 2 },
  { id: "sk-fastapi", name: "FastAPI", icon: "fas fa-bolt", color: "#009688", order: 3 },
  { id: "sk-postgres", name: "PostgreSQL", icon: "fas fa-database", color: "#4169E1", order: 4 },
  { id: "sk-react", name: "React", icon: "fab fa-react", color: "#0EA5E9", order: 5 },
  { id: "sk-js", name: "JavaScript", icon: "fab fa-js", color: "#EAB308", order: 6 },
  { id: "sk-mysql", name: "MySQL", icon: "fas fa-database", color: "#4479A1", order: 7 },
  { id: "sk-ai-llm", name: "LLM Integration", icon: "fas fa-microchip", color: "#10B981", order: 8 },
  { id: "sk-pgvector", name: "pgvector", icon: "fas fa-cubes", color: "#3B82F6", order: 9 },
  { id: "sk-rag", name: "RAG", icon: "fas fa-search", color: "#0EA5E9", order: 10 },
  { id: "sk-html5", name: "HTML5", icon: "fab fa-html5", color: "#E34F26", order: 11 },
  { id: "sk-css3", name: "CSS3", icon: "fab fa-css3-alt", color: "#264DE4", order: 12 },
  { id: "sk-tailwind", name: "Tailwind CSS", icon: "fas fa-wind", color: "#06B6D4", order: 13 },
  { id: "sk-docker", name: "Docker", icon: "fab fa-docker", color: "#2496ED", order: 14 },
  { id: "sk-sqlalchemy", name: "SQLAlchemy", icon: "fas fa-layer-group", color: "#D71F00", order: 15 },
  { id: "sk-git", name: "Git", icon: "fab fa-git-alt", color: "#F05032", order: 16 },
  { id: "sk-linux", name: "Linux", icon: "fab fa-linux", color: "#F59E0B", order: 17 },
  { id: "sk-aws", name: "AWS", icon: "fab fa-aws", color: "#FF9900", order: 18 },
  { id: "sk-nginx", name: "Nginx", icon: "fas fa-server", color: "#009639", order: 19 },
  { id: "sk-cicd", name: "CI/CD", icon: "fas fa-sync-alt", color: "#2088FF", order: 20 },
  { id: "sk-postman", name: "Postman", icon: "fas fa-paper-plane", color: "#FF6C37", order: 21 },
  { id: "sk-pytest", name: "Pytest", icon: "fas fa-vial", color: "#0A9EDC", order: 22 }
];

export const FALLBACK_SERVICES = [
  {
    id: "srv-backend",
    title: "Backend Engineering",
    description: "Building robust, secure, and scalable server-side systems and RESTful APIs using Python, Django, and Django REST Framework.",
    icon: "Server"
  },
  {
    id: "srv-ai",
    title: "AI Systems & LLM Integration",
    description: "Developing LLM-powered applications, function calling, and multi-step agent workflows that connect language models to application logic.",
    icon: "Cpu"
  },
  {
    id: "srv-database",
    title: "Database Architecture",
    description: "Designing optimized relational database schemas, complex SQL queries, and efficient data models with PostgreSQL.",
    icon: "Database"
  },
  {
    id: "srv-cloud",
    title: "API Development & Cloud Deployment",
    description: "Implementing secure JWT authentication, access control mechanisms, and deploying production environments using AWS EC2, Gunicorn, and Nginx.",
    icon: "Globe"
  }
];

export const FALLBACK_PROJECTS = [
  {
    id: "ZoeZX4xucPEgPrWAnRQl",
    title: "E-Commerce Platform",
    category: "python",
    description: "Full-featured footwear e-commerce platform with offer coupons, wishlist, cart, order tracking, custom admin dashboard, and automated wallet refund system.",
    longDescription: "Shoedrop is a robust full-stack e-commerce application built using Django and PostgreSQL. It features a complete online shopping experience including product catalog filtering, cart & wishlist management, promotional offer coupon engines, and user wallet integration with automated refunds. On the management side, it includes a custom administrative dashboard for tracking orders, managing product stock, handling discount coupons, and controlling user accounts.",
    image: "/img/shoedrop-1.png",
    images: [
      {
        url: "/img/shoedrop-1.png",
        title: "Product Catalog & Storefront",
        desc: "Interactive storefront with category filtering, instant search, stock indicators, and dynamic price calculations."
      },
      {
        url: "/img/shoedrop-2.png",
        title: "Admin Management Dashboard",
        desc: "Custom management console featuring sales analytics, inventory level control, coupon configuration, and order status updates."
      },
      {
        url: "/img/shoedrop-3.png",
        title: "Cart & Checkout Flow",
        desc: "Streamlined multi-step checkout workflow with promotional coupon validation and instant wallet refund capabilities."
      }
    ],
    techStack: ["Python", "Django", "PostgreSQL", "Tailwind CSS", "JavaScript", "AWS EC2", "Nginx"],
    githubUrl: "https://github.com/Rashi0099/Shoedrop_E-Commerce_Platform.git",
    liveUrl: "https://github.com/Rashi0099/Shoedrop_E-Commerce_Platform.git",
    features: [
      "Custom Admin Dashboard for Inventory & Sales Control",
      "Promotional Offer Coupons & Discount Engine",
      "Shopping Cart & Interactive Wishlist Management",
      "Order Tracking & Cancel/Return Management",
      "User Wallet & Automated Refund System",
      "Product Filtering, Search & Stock Management",
      "RESTful API Endpoints with Django REST Framework"
    ]
  },
  {
    id: "proj-jobpilot-ai",
    title: "JobPilot AI",
    category: "python",
    description: "Automated AI job discovery & 3-layer deterministic CV validation platform built with FastAPI, React, and Neon PostgreSQL, scoring real employer openings against parsed resumes.",
    longDescription: "JobPilot AI is a full-stack career intelligence and job validation platform built with FastAPI, React 18, and Neon PostgreSQL. Rather than returning unverified aggregator links, it executes a 3-layer deterministic validation pipeline: checking search criteria and official employer URLs (Gate 1), filtering out ineligible roles across experience, location, work mode, and freshness (Gate 2), and computing a weighted 0–100% CV match score across Skills (40%), Role (25%), Experience (15%), Location/Mode (10%), and Education (10%) (Gate 3). It features PDF/DOCX CV parsing, a 5-stage live agent execution funnel, application pipeline tracking, Resend Email OTP & Google OAuth 2.0 authentication with token revocation, and Razorpay plan upgrades backed by 94 Pytest and 7 Vitest tests.",
    image: "/img/jobpilot-7.png",
    images: [
      {
        url: "/img/jobpilot-7.png",
        title: "Secure Onboarding, Email OTP & Google OAuth 2.0",
        desc: "Dual-mode Sign In and Create Account portal supporting verified Email OTP flows via Resend, Google OAuth 2.0 sign-in, encrypted JWT sessions with token_version revocation, and rate-limited auth endpoints."
      },
      {
        url: "/img/jobpilot-1.png",
        title: "Dashboard Overview & Career KPIs",
        desc: "Unified workspace overview displaying 4/4 profile setup completion, total agent runs, verified matches, and saved/applied counts alongside the Top Validated Real Jobs feed with instant CV match scores."
      },
      {
        url: "/img/jobpilot-2.png",
        title: "CV Parser & Candidate Profile Manager",
        desc: "Interactive resume ingestion supporting PDF and DOCX uploads with automatic extraction and inline editing of personal details, core skills, work experience, and education credentials."
      },
      {
        url: "/img/jobpilot-3.png",
        title: "Search Criteria & Deterministic Validation Rules",
        desc: "Granular role taxonomy across 18 industry categories, global location selectors, work mode filters, experience thresholds, and date posted windows passed directly to live job APIs and pre-DB validators."
      },
      {
        url: "/img/jobpilot-4.png",
        title: "5-Stage Live Agent Execution Funnel",
        desc: "Real-time wave pipeline (Plan -> Execute -> Validate -> Decide -> Ready) tracing raw job ingestion across JSearch and Adzuna feeds, deterministic rule filtering breakdown, deduplication, and top match selection."
      },
      {
        url: "/img/jobpilot-5.png",
        title: "Validated Real Jobs & Weighted Match Scorecards",
        desc: "Pre-screened job cards displaying four verification gate badges (Official URL Verified, Freshness & Role Match, Eligibility Gate, CV Score %), skill match rationale, bookmarking, and direct employer apply links."
      },
      {
        url: "/img/jobpilot-6.png",
        title: "Applications Pipeline Tracker",
        desc: "End-to-end application CRM tracking submitted and self-tracked roles across Applied, Interviewing, Offer, Rejected, and Withdrawn stages with confirmation status and interview notes."
      }
    ],
    techStack: [
      "Python",
      "FastAPI",
      "React",
      "Tailwind CSS",
      "PostgreSQL (Neon)",
      "SQLAlchemy",
      "Google OAuth 2.0",
      "Razorpay"
    ],
    githubUrl: "https://github.com/AbdulRasheedYP/jobpilot-ai",
    liveUrl: "https://github.com/AbdulRasheedYP/jobpilot-ai",
    features: [
      "3-Layer Deterministic Validation Pipeline (Gate 1 URL/Criteria, Gate 2 Eligibility, Gate 3 CV Match Score)",
      "Weighted 0–100% CV Scoring Engine (Skills 40%, Role 25%, Experience 15%, Location 10%, Education 10%)",
      "PDF & DOCX Resume Parsing with Editable Skills, Experience & Education Sections",
      "5-Stage Live Agent Execution Funnel with Deduplication & Rejection Breakdown",
      "Application Pipeline Tracker Across Applied, Interviewing, Offer & Rejected Stages",
      "Resend Email OTP, Google OAuth 2.0 & JWT Session Revocation via token_version",
      "Razorpay Plan Upgrades & Daily Quota Enforcement Backed by 94 Pytest + 7 Vitest Tests"
    ]
  },
  {
    id: "proj-travel-planning-agent",
    title: "Travel Planning Agent",
    category: "python",
    description: "AI-powered multi-step travel itinerary planner using Django REST Framework, React, PostgreSQL with pgvector RAG, Google Gemini API, and live Open-Meteo weather telemetry.",
    longDescription: "Travel Planning Agent (TravelAI) is a full-stack AI itinerary orchestration platform built with Django REST Framework, React, Tailwind CSS, and PostgreSQL with pgvector. It executes a multi-step agent workflow: a Planner decomposes user trip parameters (origin, destination, budget, duration, and travelers) into structured tasks, while an Executor coordinates live Open-Meteo geocoding and meteorological telemetry alongside pgvector cosine-similarity RAG retrieval over curated destination guides. Using Google Gemini structured JSON output, it generates weather-adapted day-wise itineraries and validates itinerary duration and INR budget thresholds with graceful fallbacks.",
    image: "/img/travel-agent-1.png",
    images: [
      {
        url: "/img/travel-agent-1.png",
        title: "TravelAI Landing & Hero Experience",
        desc: "Responsive travel discovery storefront with quick-jump navigation to the trip planner and an immersive hero call-to-action built with React and Tailwind CSS."
      },
      {
        url: "/img/travel-agent-2.png",
        title: "Interactive Trip Parameters & Budget Form",
        desc: "Structured trip configuration form capturing starting location, destination, total budget in INR, trip duration, and traveler count before dispatching to the DRF workflow endpoint."
      },
      {
        url: "/img/travel-agent-3.png",
        title: "RAG-Grounded Day-Wise Itinerary Cards",
        desc: "Personalized multi-day schedule generated via Google Gemini structured JSON schemas and pgvector cosine-similarity retrieval over curated local travel guides, grouped logically by nearby spots."
      },
      {
        url: "/img/travel-agent-4.png",
        title: "Live Open-Meteo Weather Telemetry & Validation",
        desc: "Real-time destination weather dashboard displaying temperature, humidity, wind speed, and precipitation fetched from Open-Meteo alongside duration/budget validation warnings and weather fallback handling."
      }
    ],
    techStack: [
      "Python",
      "Django REST Framework",
      "React",
      "Tailwind CSS",
      "PostgreSQL",
      "pgvector",
      "Google Gemini API",
      "Open-Meteo API"
    ],
    githubUrl: "https://github.com/AbdulRasheedYP/Travel-Planning-Agent",
    liveUrl: "",
    features: [
      "Multi-Step Planner & Executor Agent Workflow (Weather, RAG Retrieval, LLM Generation, Validation)",
      "PostgreSQL + pgvector Cosine-Similarity RAG Pipeline with Chunking & Gemini Embeddings",
      "Structured JSON Itinerary Generation via Google Gemini API (gemini-3.8-flash)",
      "Live Geocoding & Meteorological Telemetry via Open-Meteo API with Graceful Fallback",
      "Deterministic Duration & INR Budget Validation with Real-Time Travel Notices",
      "Responsive React + Tailwind CSS Frontend with Instant Day-Wise Itinerary Cards"
    ]
  },
  {
    id: "proj-hired",
    title: "HireD — B2B Fleet & Trip Operations",
    category: "python",
    description: "Enterprise B2B driver & corporate trip operations platform uniting Admin Portal, Partner Portal, Flutter Driver App, and a FastAPI + PostgreSQL modular monolith across the full Request -> Settle lifecycle.",
    longDescription: "HireD is a full-scale B2B mobility and driver operations platform built with a FastAPI modular monolith, PostgreSQL, SQLAlchemy, React 18 TypeScript portals, and a Flutter driver application. It orchestrates the complete corporate transportation lifecycle — Request -> Assign -> Execute -> Verify -> Settle -> Report — across dedicated Admin Operations and Partner portals. Core engineering modules include regional multi-tenant isolation, RBAC with role/user permission grants and audit history, 4-document driver KYC onboarding, odometer & vehicle-condition evidence capture with distance review holds, immutable versioned driver rate charts with day/night tiers, monthly salary runs, B2B credit control, client invoicing, and CSV operational reporting.",
    image: "/img/hired-1.png",
    images: [
      {
        url: "/img/hired-1.png",
        title: "Admin Operations Portal Sign-In",
        desc: "Cookie-backed session authentication portal with CSRF token enforcement, role-gated access control, and dedicated isolation separating Admin staff, B2B Partners, and Driver apps."
      },
      {
        url: "/img/hired-2.png",
        title: "Operations Command Dashboard",
        desc: "Real-time regional dispatch console aggregating orders awaiting review, unassigned trips, ongoing trips, pending verification statements, and driver leave & escalation queues."
      },
      {
        url: "/img/hired-3.png",
        title: "Corporate Enquiries & Orders Register",
        desc: "Unified order inbox filtering Partner Portal submissions and WhatsApp/phone bookings entered by operations admins across regions with instant review workflows."
      },
      {
        url: "/img/hired-4.png",
        title: "Live Trips Dispatch & Lifecycle Tracking",
        desc: "End-to-end trip board monitoring Unassigned, Assigned, Ongoing, and Closed states with execution plans, manual trip adjustments, driver assignment actions, and trip evidence inspection."
      },
      {
        url: "/img/hired-5.png",
        title: "Active Driver Directory & Presence",
        desc: "Workforce directory displaying real-time app online status, active region eligibility, engagement models (Salaried, Commission FT, Outsourced), and live ongoing trip badges."
      },
      {
        url: "/img/hired-6.png",
        title: "Driver Onboarding & KYC Document Queue",
        desc: "Structured applicant pipeline tracking Driver License, Aadhaar, PAN, and Police Clearance verification progress before activating drivers into regional dispatch pools."
      },
      {
        url: "/img/hired-7.png",
        title: "B2B Partner Companies & Commercial Profiles",
        desc: "Client organization registry managing GSTIN records, corporate contact personnel, assigned pickup regions, active status, and cumulative order & trip volumes."
      },
      {
        url: "/img/hired-8.png",
        title: "Driver Payroll & Immutable Rate Charts",
        desc: "Financial compensation engine featuring versioned distance-tier rate charts (Day/Night base fares and per-km rates), salaried incentive rules, outsourced agreements, and monthly salary runs."
      },
      {
        url: "/img/hired-9.png",
        title: "Operations, Payroll & Billing Audit Reports",
        desc: "Regional reporting suite covering Live Trip Reports, Order Outcomes, Driver Delays, Trip Payroll variance, and Billing Reconciliation with 1-click CSV exports."
      },
      {
        url: "/img/hired-10.png",
        title: "Partner Portal — Corporate Overview & Credit Ledger",
        desc: "Self-service B2B client portal providing real-time journey tracking alongside live company credit utilization, unbilled completed trips, reserved amounts, and monthly statements."
      }
    ],
    techStack: [
      "Python 3.12",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "React 18 (TypeScript)",
      "Tailwind CSS",
      "Flutter",
      "Docker"
    ],
    githubUrl: "",
    liveUrl: "",
    features: [
      "Modular Monolith Backend (Auth, RBAC, Regions, Orders, Trips, Evidence, Payroll & Client Finance)",
      "Separate Admin Operations Portal, B2B Partner Portal (React + TypeScript) & Flutter Driver App",
      "4-Document Driver KYC Onboarding Pipeline with Verification & Rejection Workflows",
      "Trip Execution Readiness, Odometer Evidence Review Holds & Receiver OTP Closure",
      "Immutable Versioned Driver Rate Charts with Day/Night Tiers, Payout Snapshots & Salary Runs",
      "B2B Credit Limit Enforcement, Locked Tariffs/Packages & Monthly Billing Statements",
      "Fine-Grained RBAC Role Matrix, Regional Isolation & Full Permission Audit History"
    ]
  }
];

export const FALLBACK_SOCIALS = [
  { id: "soc-gh", name: "GitHub", url: "https://github.com/AbdulRasheedYP", icon: "fab fa-github" },
  { id: "soc-li", name: "LinkedIn", url: "https://www.linkedin.com/in/abdulrasheedyp/", icon: "fab fa-linkedin" },
  { id: "soc-em", name: "Email", url: "mailto:abdulrasheed5140@gmail.com", icon: "fas fa-envelope" }
];

export const DEFAULT_BROTOTYPE_SPRINTS = [
  {
    id: "sp-1",
    period: "Month 1",
    title: "Python Core & Algorithmic Problem Solving",
    description: "Mastered Python syntax, OOP concepts, Data Structures & Algorithms, and problem-solving through daily coding challenges.",
    skills: ["Python 3", "OOP", "DSA", "Clean Code", "Git"],
    current: false,
    order: 1,
    type: "sprint"
  },
  {
    id: "sp-2",
    period: "Month 2",
    title: "Database Engineering & Web Essentials",
    description: "Designed relational schemas with PostgreSQL, complex queries, table normalization, indexing & responsive HTML5/CSS3/JavaScript.",
    skills: ["PostgreSQL", "SQL Relational Schemas", "Query Tuning", "JavaScript", "HTML5 & CSS3"],
    current: false,
    order: 2,
    type: "sprint"
  },
  {
    id: "sp-3",
    period: "Month 3",
    title: "Django Framework & RESTful APIs",
    description: "Architected web apps with Django MVT, Django REST Framework (DRF), JWT token authentication, and ORM query optimization.",
    skills: ["Django", "Django REST Framework", "JWT Auth", "API Design", "ORM"],
    current: false,
    order: 3,
    type: "sprint"
  },
  {
    id: "sp-4",
    period: "Month 4 — Present",
    title: "Production Systems, DevOps & Deployment",
    description: "Developing production-grade systems with complex logic (wallets, offer discounts, admin dashboard) and deploying to AWS EC2 with Nginx & Linux.",
    skills: ["Full-Stack Systems", "AWS EC2", "Nginx", "Linux CLI", "Gunicorn"],
    current: true,
    order: 4,
    type: "sprint"
  }
];

export const FALLBACK_JOURNEY = [
  {
    id: "j-bcom",
    period: "2022 — 2025",
    title: "Bachelor of Commerce (B.Com)",
    subtitle: "Sullamussalam Science College • University of Calicut | 2025",
    badge: "Academic Foundation",
    type: "academic",
    current: false,
    order: 1,
    icon: "GraduationCap",
    description:
      "Developed strong quantitative reasoning, structured analytical thinking, and an in-depth understanding of commercial workflows and business logic.",
    skills: []
  },
  {
    id: "j-brototype",
    period: "2025 — Present",
    title: "Software Development Training Program",
    subtitle: "Brototype • Duration: 2 Years | Intensive Project-Driven Training",
    badge: "Active Developer",
    type: "tech",
    current: true,
    order: 2,
    icon: "Code2",
    description:
      "Undergoing intensive project-driven software development training, architecting full-stack web applications, database schemas, REST APIs, and production deployment.",
    skills: ["Python & Django", "DRF & PostgreSQL", "LLM Integration", "AWS EC2 & Linux"],
    sprints: DEFAULT_BROTOTYPE_SPRINTS
  }
];
