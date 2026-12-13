/**
 * Single source of truth for portfolio projects.
 *
 * HOW TO ADD A PROJECT
 *  1. Append an object to `projects` below (copy an existing one).
 *  2. Set `sourceUrl` ONLY to a public GitHub repo; set `liveUrl` ONLY to a URL you have
 *     opened and confirmed works (see `lastVerified`).
 *  3. Choose one or more `categories` (drives the filter chips) and a truthful `status`.
 *  4. Put a real screenshot in /public/projects/<id>.webp and set `screenshot`.
 *
 * Every fact here was checked against the project's GitHub README (and the resume).
 * Do not add accuracy, user-count, revenue or client claims without evidence.
 */

export type ProjectFilter =
  | 'ai'
  | 'ml'
  | 'genai'
  | 'fullstack'
  | 'backend'
  | 'saas'
  | 'enterprise'
  | 'android'
  | 'automation';

export type ProjectStatus =
  | 'live' // publicly reachable deployment
  | 'client-delivery' // delivered to a client (code/deployment may be private)
  | 'internship' // built during an internship
  | 'academic' // academic / degree project
  | 'prototype' // working prototype, no public deployment
  | 'in-development';

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  valueProposition: string;
  description: string;
  problemStatement?: string;
  solution?: string;
  /** What I personally built / owned. */
  myContribution?: string;
  architectureOverview?: string;
  techStack: string[];
  keyFeatures?: string[];
  challengesSolved?: string[];
  /** Only verified, sourced numbers. Leave undefined otherwise. */
  measurableImpact?: string;
  /** Honest caveat shown on the case study (e.g. "prototype", "private repository"). */
  statusNote?: string;
  liveUrl?: string;
  sourceUrl?: string; // public GitHub repo only
  extraLinks?: ProjectLink[];
  screenshot?: string;
  icon?: string;
  logoUrl?: string;
  categories: ProjectFilter[];
  status: ProjectStatus;
  tags: string[];
  featured?: boolean;
  clientBadge?: string;
  headlineMetric?: string;
  /** ISO date the links were last opened and confirmed. */
  lastVerified?: string;
}

const GH = 'https://github.com/suragms';
const VERIFIED = '2026-12-13';

export const projects: ProjectCaseStudy[] = [
  {
    id: 'hexabill',
    title: 'HexaBill',
    valueProposition: 'Multi-tenant SaaS billing, invoicing and POS platform',
    description:
      'Enterprise multi-tenant billing, invoicing and POS platform built with ASP.NET Core 9 and React 18 on PostgreSQL, with strict tenant isolation and role-based access.',
    problemStatement:
      'Trading and distribution businesses need accurate invoicing, VAT-aware billing and secure separation between customers, without running separate installs per client.',
    solution:
      'A single SaaS codebase where every record is scoped to a tenant, with modular business logic for billing, inventory, customers and reporting.',
    myContribution:
      'Architected the backend and database schema, implemented the multi-tenant and RBAC model, financial reconciliation workflows and deployment pipeline, and built the React front end.',
    architectureOverview:
      'ASP.NET Core 9 API organised in feature modules with EF Core over PostgreSQL, a React 18 SaaS client, a single consolidated SQL setup script, and containerised deployment.',
    techStack: ['ASP.NET Core 9', 'C#', 'EF Core', 'PostgreSQL', 'React 18', 'Docker', 'GitHub Actions'],
    keyFeatures: [
      'Multi-tenant data isolation',
      'Invoicing and POS workflows',
      'Role-based access control',
      'Financial reconciliation and reporting',
      'Containerised CI/CD deployment',
    ],
    challengesSolved: [
      'Keeping tenant data strictly separated in one schema',
      'Reconciling invoices and payments accurately',
      'Separating the SaaS app from the public marketing site',
    ],
    statusNote: 'Public demo deployment and public source repository.',
    liveUrl: 'https://billing-app-nine-sage.vercel.app',
    sourceUrl: `${GH}/HexaBill`,
    icon: 'SaaS',
    categories: ['saas', 'enterprise', 'backend', 'fullstack'],
    status: 'live',
    tags: ['SaaS', 'ASP.NET Core', 'PostgreSQL', 'Multi-tenant'],
    featured: true,
    lastVerified: VERIFIED,
  },
  {
    id: 'foresight',
    title: 'FORESIGHT — Demand & Inventory Intelligence',
    valueProposition: 'Retail demand forecasting and inventory-risk decision support',
    description:
      'A retail decision-support platform that forecasts product demand and scores stock-out and overstock risk, with a Vercel dashboard over a FastAPI scoring service.',
    problemStatement:
      'Retail teams need to know which products will sell, which will stock out, and which SKUs are tying up capital, before it happens.',
    solution:
      'Frozen, validated forecasting models and risk adapters served through a FastAPI API (with Swagger docs) and a static dashboard answering ten core supply-chain questions.',
    myContribution:
      'Built during the Zidio data-science internship: data analysis, feature engineering, model validation, API serving and deployment, plus the project documentation.',
    architectureOverview:
      'Vercel static dashboard → HTTPS → Render-hosted FastAPI scoring service → frozen forecast models and risk adapters. Analysed 1,067,371 transaction rows from the public Online Retail II dataset.',
    techStack: ['Python', 'FastAPI', 'Scikit-learn', 'Pandas', 'Jupyter', 'Vercel', 'Render'],
    keyFeatures: [
      'Multi-horizon demand forecasting',
      'Stock-out and overstock risk scoring',
      'Reorder-point breach detection',
      'REST API with Swagger documentation',
    ],
    challengesSolved: [
      'Validating forecasts with backtests instead of in-sample scores',
      'Freezing models so the API serves reproducible results',
    ],
    measurableImpact:
      'Backtest (validation, not live production): overall WAPE 13.96%, validated h1–h6 WAPE 11.03%. Live production performance is pending real actuals.',
    statusNote: 'Internship project. The API runs on a free tier and may take time to wake up.',
    liveUrl: 'https://foresight-project-green.vercel.app',
    sourceUrl: `${GH}/PROJECT-FORESIGHT`,
    icon: 'FORESIGHT',
    categories: ['ml', 'ai', 'backend'],
    status: 'internship',
    tags: ['Forecasting', 'Zidio', 'FastAPI'],
    featured: true,
    lastVerified: VERIFIED,
  },
  {
    id: 'warehouse-purchase-assistant',
    title: 'Warehouse Purchase Assistant & ERP',
    valueProposition: 'Multi-tenant purchase, inventory and stock-control ERP',
    description:
      'A multi-tenant warehouse and purchase-lifecycle system with a real-time stock ledger, audit logging, role-based security and independent report exports, on .NET and React.',
    problemStatement:
      'Trade businesses lose money to duplicate purchase orders, stock mismatches and missing audit trails when purchasing and stock live in spreadsheets.',
    solution:
      'A state-machine-driven purchase lifecycle (Draft → Pending → Dispatched → Arrived → Verified → Stock committed) feeding a concurrency-safe stock ledger.',
    myContribution: 'Designed and built the full stack: Clean Architecture backend, database model, React client and the ML scaffolding.',
    architectureOverview:
      'ASP.NET Core (.NET 10) Clean Architecture, EF Core global query filters by BusinessId for tenancy, SignalR live events, JWT access plus rotated HttpOnly refresh tokens, idempotency middleware, PostgreSQL; React 19 + Vite + Tailwind client. An earlier Flutter/FastAPI iteration is in the Purchase-Assistant repository.',
    techStack: ['ASP.NET Core', 'C#', 'PostgreSQL', 'React 19', 'TypeScript', 'SignalR', 'Docker'],
    keyFeatures: [
      'Tenant isolation via EF Core query filters',
      'Concurrency tokens preventing stock race conditions',
      'Idempotency keys against duplicate orders',
      'Security audit log and fine-grained permissions',
      'Export Center for PDF / CSV / XLSX reports',
      'Offline training and serving scaffold for consumption forecasts',
    ],
    challengesSolved: [
      'Preventing duplicate purchase creation',
      'Keeping stock correct under concurrent updates',
    ],
    statusNote:
      'Per the repository, this is a "production candidate", not a certified production deployment. No ML accuracy is claimed because no real consumption history was available for training.',
    sourceUrl: `${GH}/warehouse-assistant-erp`,
    extraLinks: [{ label: 'Earlier Flutter/FastAPI version', url: `${GH}/Purchase-Assistant` }],
    icon: 'ERP',
    categories: ['enterprise', 'backend', 'fullstack', 'saas'],
    status: 'in-development',
    tags: ['ERP', 'Inventory', 'Clean Architecture'],
    featured: true,
    lastVerified: VERIFIED,
  },
  {
    id: 'hexacv',
    title: 'HexaCV — AI ATS Resume Builder',
    valueProposition: 'Live ATS resume builder with LLM fallback and scoring',
    description:
      'A live, installable PWA that builds ATS-friendly resumes, rewrites summaries against a job description and scores the result, with multiple LLM providers behind a fallback chain.',
    problemStatement:
      'Job seekers need resumes that pass ATS filters, stay readable and are tailored to each role, without an AI inventing achievements.',
    solution:
      'Strict structured parsing that maps roles, companies and dates verbatim, AI-assisted summary rewriting and an ATS score, with guest mode so users can start instantly.',
    myContribution: 'Built with a teammate at HexaStack Solutions: front end, LLM provider fallback, ATS scoring logic, PDF export and Vercel deployment.',
    architectureOverview:
      'React + TypeScript PWA, tiered LLM providers (Groq and Gemini plus fallbacks), client-side PDF generation, guest data in LocalStorage migrated to a cloud database on sign-up, deployed on Vercel.',
    techStack: ['React', 'TypeScript', 'Groq', 'Gemini', 'PWA', 'Vercel'],
    keyFeatures: [
      'Guest mode with automatic cloud migration',
      'PDF / DOCX / TXT resume parsing',
      'AI summary rewriting for a target job description',
      'ATS scoring and SEO tools',
      'Installable PWA',
    ],
    challengesSolved: ['Keeping AI output free of fabricated content', 'Surviving provider outages with automatic fallback'],
    statusNote: 'Co-developed with Anandu Krishna at HexaStack Solutions.',
    liveUrl: 'https://hexacv.online',
    sourceUrl: `${GH}/HexaCv`,
    icon: 'CV',
    logoUrl: '/hexastack_logo_clean_1770277354478.png',
    categories: ['genai', 'ai', 'fullstack'],
    status: 'live',
    tags: ['LLM', 'ATS', 'PWA'],
    featured: true,
    lastVerified: VERIFIED,
  },
  {
    id: 'trendora',
    title: 'Trendora',
    valueProposition: 'AI-powered trend intelligence for Android',
    description:
      'A native Android app that pulls real headlines from GNews, computes a 0–100 trend score and adds Gemini-powered sentiment, growth and viral-probability insights, with an offline-first design.',
    problemStatement: 'Following what is trending means juggling several apps and sources, and most give headlines without any analysis.',
    solution:
      'One account-free app: live headlines, a transparent Trendora trend score, and Gemini deep-dives, falling back to cache and bundled data when offline.',
    myContribution: 'Designed and built the whole app: UI, architecture, data layer, API integrations and CI.',
    architectureOverview:
      'MVVM with repositories. A Remote → Cache → Mock fallback chain means the UI never shows a blank screen. Room caches trends, news and bookmarks; DataStore holds settings.',
    techStack: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Room', 'Retrofit', 'Gemini API', 'GNews API', 'GitHub Actions'],
    keyFeatures: [
      'Four-destination navigation: Home, Explore, AI Trends, Saved',
      'Search with category, country and time filters',
      'Gemini sentiment, growth and viral-probability analysis',
      'Local bookmarks that persist across restarts',
      'Dark mode and regional preferences',
    ],
    challengesSolved: ['Never showing an empty screen offline', 'Deriving a trend score from real signals, since GNews provides none'],
    statusNote: 'Source-available Android project; no Play Store release is claimed.',
    sourceUrl: `${GH}/trendora`,
    icon: 'NEWS',
    categories: ['android', 'genai', 'ai'],
    status: 'prototype',
    tags: ['Kotlin', 'Compose', 'Gemini'],
    featured: true,
    lastVerified: VERIFIED,
  },
  {
    id: 'personalized-ai-agent',
    title: 'Personalized AI Agent',
    valueProposition: 'Evidence-based personal productivity and intelligence platform',
    description:
      'A full-stack personal AI agent that aggregates authorised data sources, produces evidence-backed insights and daily plans, and records provenance for every recommendation.',
    problemStatement: 'Most AI assistants give confident advice with no traceable evidence behind it.',
    solution:
      'A pipeline of connected data → snapshot → deterministic analysers → AI interpretation → insight, where each insight carries its provenance and freshness.',
    myContribution: 'Designed and built the Django back end, agent orchestration and React dashboard.',
    architectureOverview:
      'Django 6 + DRF with Celery and Redis workers, LangGraph orchestration over a provider-agnostic LLM layer (mock / Ollama / OpenAI / Gemini), PostgreSQL with pgvector for semantic memory, React 19 + Vite client.',
    techStack: ['Django', 'DRF', 'LangGraph', 'PostgreSQL', 'pgvector', 'Celery', 'Redis', 'React 19', 'TypeScript'],
    keyFeatures: [
      'Provenance and freshness labels on every insight',
      'Daily morning-brief and evening-review workflow',
      'Deduplicated alerts with cool-downs',
      'Extensible skill registry',
      'JWT and GitHub / Google OAuth',
    ],
    challengesSolved: ['Making AI output traceable to its sources', 'Running agents on a schedule without duplicate alerts'],
    statusNote: 'In active development; no public deployment.',
    sourceUrl: `${GH}/personalized-ai-agent`,
    icon: 'AI',
    categories: ['ai', 'genai', 'backend', 'automation', 'fullstack'],
    status: 'in-development',
    tags: ['AI Agent', 'RAG', 'LangGraph'],
    featured: true,
    lastVerified: VERIFIED,
  },
  {
    id: 'dynamic-ai-chatbot',
    title: 'Dynamic AI Chatbot',
    valueProposition: 'Conversational AI with NLP, intent recognition and contextual memory',
    description:
      'A full-stack chatbot combining ML intent classification, named-entity recognition, sentiment analysis, contextual memory and Gemini, with an analytics dashboard.',
    problemStatement: 'Rule-based bots break on varied phrasing and forget what was just said.',
    solution: 'An NLP pipeline (intent, entities, sentiment) with conversation memory, optionally escalating to Gemini for generative replies.',
    myContribution: 'Zidio Development internship final project (Team 17), individually built end to end by me without team development support.',
    architectureOverview: 'Flask backend with NLTK, spaCy and scikit-learn; React 18 + TypeScript + Vite + Tailwind front end with Recharts analytics.',
    techStack: ['Python', 'Flask', 'NLTK', 'spaCy', 'Scikit-learn', 'Gemini API', 'React', 'TypeScript'],
    keyFeatures: [
      'ML intent classification and NER',
      'Sentiment analysis',
      'Contextual conversation memory',
      'Voice control and analytics dashboard',
    ],
    challengesSolved: ['Keeping context across turns', 'Degrading gracefully when the LLM provider is unavailable'],
    statusNote:
      'The deployed landing page works without the backend; per the repository, live Gemini connectivity is not claimed and provider tests use mocks.',
    liveUrl: 'https://dynamic-ai-chatbot-ten.vercel.app',
    sourceUrl: `${GH}/dynamic-ai-chatbot`,
    icon: 'AI',
    categories: ['ai', 'ml', 'genai', 'fullstack'],
    status: 'internship',
    tags: ['NLP', 'Zidio', 'Gemini'],
    featured: true,
    lastVerified: VERIFIED,
  },
  {
    id: 'financial-fraud-detection',
    title: 'Financial Fraud Detection & Risk Analytics',
    valueProposition: 'Calibrated ML fraud-risk scoring with a review-threshold dashboard',
    description:
      'An end-to-end fraud-risk system: 18 engineered features, eight candidate models compared, a calibrated Logistic Regression, risk banding, a Streamlit dashboard and a serverless Flask API.',
    problemStatement: 'Fraud is rare (9.64% here), so accuracy is misleading, and a score must help a human reviewer rather than claim certainty.',
    solution:
      'Leakage-safe features, calibrated probabilities and a 0.10 review threshold chosen on training data only, presented as risk bands rather than verdicts.',
    myContribution: 'Zidio internship project: EDA, feature engineering, model comparison and calibration, dashboard and deployment.',
    architectureOverview: 'Raw data → validation → EDA → feature engineering → train-fit preprocessing → model comparison → calibration → Streamlit dashboard and Vercel serverless Flask API.',
    techStack: ['Python', 'Scikit-learn', 'Flask', 'Streamlit', 'Pandas', 'Jupyter', 'Vercel'],
    keyFeatures: ['Eight models compared on an untouched test fold', 'Probability calibration', 'Risk bands and review flags', 'Serverless scoring API'],
    challengesSolved: ['Class imbalance', 'Preventing target and ID leakage into features'],
    statusNote: 'Internship prototype on a 5,000-row dataset. Not a certified banking deployment and not a guarantee of fraud detection.',
    liveUrl: 'https://financial-fraud-detection-eta.vercel.app',
    sourceUrl: `${GH}/PROJECT-Financial-Fraud-Detection`,
    extraLinks: [{ label: 'Deployment repository', url: `${GH}/Financial-Fraud-Detection-Deployment` }],
    icon: 'ML',
    categories: ['ml'],
    status: 'internship',
    tags: ['Fraud', 'Zidio', 'Classification'],
    featured: true,
    lastVerified: VERIFIED,
  },
  {
    id: 'stress-detection',
    title: 'Stress Detection for IT Professionals',
    valueProposition: 'ML stress classification with a Rasa wellness chatbot',
    description:
      'My MCA main project: an AI wellness system that classifies stress from behavioural and physiological signals and offers guidance through a Rasa chatbot inside a Django app.',
    problemStatement: 'Stress in IT work often goes unnoticed until it becomes burnout.',
    solution: 'A monitoring app that turns behavioural and biometric signals into stress levels and personalised recommendations.',
    myContribution: 'Designed and built the ML pipeline, Django application and Rasa integration as my MCA main project.',
    architectureOverview: 'Django web app, Rasa Core and action servers, Random Forest classifier with standard evaluation metrics, SQLite/PostgreSQL.',
    techStack: ['Python', 'Django', 'Scikit-learn', 'Rasa', 'PostgreSQL'],
    keyFeatures: ['Stress classification', 'Rasa chatbot with mindfulness guidance', 'Django results interface'],
    statusNote: 'Academic project. The earlier Render deployment is no longer reachable, so only the source is linked.',
    sourceUrl: `${GH}/STRESS-DETECTION-FOR-IT-PROFESSIONALS`,
    icon: 'ML',
    categories: ['ml', 'ai', 'backend'],
    status: 'academic',
    tags: ['MCA', 'Rasa', 'Django'],
    lastVerified: VERIFIED,
  },
  {
    id: 'starplus-pos',
    title: 'StarPlus UAE POS Billing System',
    valueProposition: 'Bilingual POS billing and inventory for a UAE trading business',
    description:
      'Client delivery for a UAE foodstuff trading business: bilingual (English/Arabic) invoicing, 5% UAE VAT compliance, inventory, customer ledger and a PWA.',
    myContribution: 'Delivered the full-stack system at HexaStack Solutions: React front end, ASP.NET Core API, PostgreSQL schema and Docker/CI deployment.',
    techStack: ['React 18', 'ASP.NET Core 9', 'PostgreSQL', 'Docker', 'GitHub Actions', 'QuestPDF'],
    keyFeatures: ['Bilingual EN/AR invoices', 'UAE VAT handling', 'Inventory and customer ledger', 'Receipt/PDF generation', 'PWA'],
    statusNote: 'Private client project: the repository and deployment are not public.',
    icon: 'POS',
    categories: ['enterprise', 'fullstack', 'backend'],
    status: 'client-delivery',
    tags: ['POS', 'UAE', 'Client work'],
    clientBadge: 'Client delivery',
    lastVerified: VERIFIED,
  },
  {
    id: 'healit-medical-lab',
    title: 'HEALit Medical Lab Management System',
    valueProposition: 'Diagnostic lab workflow with automated PDF reports',
    description:
      'A lab management system for a diagnostics centre: patient registration, preloaded test profiles, result entry, automated PDF reports, WhatsApp and email sharing, staff audit logs and financial tracking.',
    myContribution: 'Built the front end and data layer, report generation and sharing flows at HexaStack Solutions.',
    techStack: ['React', 'Vite', 'Firebase', 'jsPDF', 'Tailwind CSS'],
    keyFeatures: ['Test master with preloaded profiles', 'Auto PDF reports', 'WhatsApp and SMTP email delivery', 'Role-based staff access and activity logs', 'Revenue and expense tracking'],
    statusNote: 'Client project. The earlier demo URL no longer resolves, so only the source is linked.',
    sourceUrl: `${GH}/Medical-Lab`,
    icon: 'LAB',
    categories: ['enterprise', 'fullstack'],
    status: 'client-delivery',
    tags: ['Healthcare', 'PDF', 'Client work'],
    clientBadge: 'Client delivery',
    lastVerified: VERIFIED,
  },
  {
    id: 'hexa-enquiry',
    title: 'Hexa-enquiry — Serverless CRM',
    valueProposition: 'Role-based serverless CRM with analytics',
    description:
      'A serverless CRM with SUPER_ADMIN / ADMIN / STAFF roles, enquiry and project management, analytics tracking and portfolio-management modules.',
    myContribution: 'Built at HexaStack Solutions.',
    techStack: ['Express 5', 'MongoDB', 'Prisma', 'Netlify Functions', 'React 19'],
    keyFeatures: ['Role-based authentication', 'Analytics tracking', 'Project management module', 'Portfolio management module'],
    statusNote: 'Listed from my resume. There is no public repository or demo.',
    icon: 'OPS',
    categories: ['saas', 'backend', 'fullstack'],
    status: 'client-delivery',
    tags: ['CRM', 'Serverless'],
    lastVerified: VERIFIED,
  },
  {
    id: 'hexaattender',
    title: 'HexaAttender — Face Attendance Portal',
    valueProposition: 'Multi-tenant face-verified attendance for institutions',
    description:
      'A multi-tenant attendance platform using face verification with liveness checks, plus LMS, exams and analytics for universities and organisations.',
    myContribution: 'Sole developer of the Django API, face-biometrics pipeline and React client.',
    architectureOverview:
      'Django REST Framework API with Celery/Redis, DeepFace/ArcFace/RetinaFace via OpenCV, AES-encrypted face embeddings, JWT in HttpOnly cookies, RBAC, Docker and Nginx.',
    techStack: ['Django', 'DRF', 'React', 'TypeScript', 'OpenCV', 'DeepFace', 'PostgreSQL', 'Redis', 'Docker'],
    keyFeatures: ['Face verification with anti-spoofing liveness checks', 'Multi-tenant organisation scoping', 'Encrypted embeddings', 'LMS and exams'],
    statusNote: 'Proprietary source (all rights reserved per the repository). No public demo is linked.',
    sourceUrl: `${GH}/Enterprise-Face-Attendance-Portal`,
    icon: 'ML',
    categories: ['ai', 'ml', 'backend', 'enterprise', 'fullstack'],
    status: 'academic',
    tags: ['Face recognition', 'Multi-tenant'],
    lastVerified: VERIFIED,
  },
  {
    id: 'accessibility-super-app',
    title: 'AI Accessibility Super App',
    valueProposition: 'Accessibility-first assistant for people with disabilities',
    description:
      'A Flutter app with voice navigation, live captioning, medication reminders, emergency SOS, caregiver mode and an AI assistant routed through a server-side Gemini proxy.',
    problemStatement: 'Assistive features are scattered across many apps and rarely designed for hands-free use.',
    solution: 'One accessibility-first app with voice-first interaction, offline support and a safe server-side LLM proxy so no API key ships in the client.',
    myContribution: 'Product designer and system architect: wrote the PRD and am building the app.',
    techStack: ['Flutter', 'Dart', 'Firebase', 'Gemini API', 'Node.js'],
    keyFeatures: ['Voice navigation', 'Speech-to-text and text-to-speech', 'Medication reminders and emergency SOS', 'Caregiver mode', 'AI assistant'],
    statusNote: 'In active development; no public release.',
    sourceUrl: `${GH}/accessibility-superapp`,
    icon: 'APP',
    categories: ['ai', 'genai'],
    status: 'in-development',
    tags: ['Accessibility', 'Flutter'],
    lastVerified: VERIFIED,
  },
  {
    id: 'sura-ai',
    title: 'Sura AI',
    valueProposition: 'Accessible AI chat interface',
    description:
      'A responsive AI chat application in React, TypeScript and Vite with a shadcn/ui interface, dark/light themes and form validation.',
    myContribution: 'Built the front end end to end.',
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'TanStack Query'],
    keyFeatures: ['Chat interface', 'Dark/light themes', 'Responsive layout', 'Validated forms'],
    statusNote: 'Front-end project that connects to a configurable API endpoint.',
    sourceUrl: `${GH}/SuraAi`,
    icon: 'AI',
    categories: ['ai', 'fullstack'],
    status: 'prototype',
    tags: ['Chat UI', 'React'],
    lastVerified: VERIFIED,
  },
  {
    id: 'heyauto',
    title: 'HeyAuto',
    valueProposition: 'Auto-rickshaw booking for a Kerala town',
    description: 'A booking application for auto-rickshaws in Vadanappally, Kerala, with map-based features and driver management.',
    myContribution: 'Built the application.',
    techStack: ['React', 'TypeScript', 'Vite', 'Leaflet', 'Tailwind CSS'],
    statusNote: 'Source-available project; no public deployment.',
    sourceUrl: `${GH}/HeyAuto`,
    icon: 'APP',
    categories: ['fullstack'],
    status: 'prototype',
    tags: ['Maps', 'Booking'],
    lastVerified: VERIFIED,
  },
  {
    id: 'syntecxhub-ai-projects',
    title: 'Applied AI Mini-Projects (Syntecxhub)',
    valueProposition: 'Seven focused AI/ML tasks from an AI internship programme',
    description:
      'Sentiment analysis (TF-IDF, Logistic Regression, Naive Bayes), face detection and recognition (OpenCV YuNet + SFace), hand-gesture recognition (MediaPipe), a rule-based chatbot, a voice assistant, an A* maze solver and an end-to-end AI desktop assistant.',
    myContribution: 'Implemented every task individually.',
    techStack: ['Python', 'OpenCV', 'MediaPipe', 'Scikit-learn', 'NLP', 'PySide6'],
    statusNote: 'Short task-based internship projects, kept as separate repositories.',
    sourceUrl: GH,
    extraLinks: [
      { label: 'Sentiment Analysis Tool', url: `${GH}/Syntecxhub_Sentiment_Analysis_Tool` },
      { label: 'Face Detection & Recognition', url: `${GH}/Syntecxhub_Face_Detection_Recognition` },
      { label: 'Hand Gesture Recognition', url: `${GH}/Syntecxhub_Hand_Gesture_Recognition` },
      { label: 'Rule-Based Chatbot', url: `${GH}/Syntecxhub_Simple_Rule_Based_Chatbot` },
      { label: 'Personal Voice Assistant', url: `${GH}/Syntecxhub_Personal_Voice_Assistant` },
      { label: 'A* Maze Solver', url: `${GH}/Syntecxhub_Maze_Solver_AStar` },
      { label: 'End-to-End AI Capstone', url: `${GH}/Syntecxhub_End_to_End_AI_Capstone` },
    ],
    icon: 'ML',
    categories: ['ai', 'ml'],
    status: 'internship',
    tags: ['Computer vision', 'NLP'],
    lastVerified: VERIFIED,
  },
  {
    id: 'hexatrack',
    title: 'HexaTrack',
    valueProposition: 'Fintech expense tracker with a Next.js front end and .NET API',
    description: 'A modern expense tracker with a Next.js 15 front end and an ASP.NET Core back end using EF Core, Hangfire, Redis and JWT.',
    myContribution: 'Built the full stack.',
    techStack: ['Next.js 15', 'TypeScript', 'ASP.NET Core', 'EF Core', 'Redis', 'Hangfire'],
    liveUrl: 'https://hexa-tracker.vercel.app',
    sourceUrl: `${GH}/HexaTrack`,
    icon: 'FIN',
    categories: ['fullstack', 'backend'],
    status: 'live',
    tags: ['Fintech', 'Next.js'],
    lastVerified: VERIFIED,
  },
  {
    id: 'onam-connect',
    title: 'Onam Connect',
    valueProposition: 'AI-written Onam greeting cards, generated server-side',
    description: 'A web app to create, personalise and share Onam greeting cards, with Gemini calls made only through serverless functions so the API key never reaches the browser.',
    myContribution: 'Built the app and the serverless AI layer.',
    techStack: ['React 19', 'TypeScript', 'Vite', 'Gemini API', 'Vercel Serverless'],
    liveUrl: 'https://onam-connect.vercel.app',
    sourceUrl: `${GH}/onam-connect`,
    icon: 'AI',
    categories: ['genai', 'fullstack'],
    status: 'live',
    tags: ['Gemini', 'Serverless'],
    lastVerified: VERIFIED,
  },
];

/* ── Filters ────────────────────────────────────────────────────────── */

export const projectCategories: { label: string; value: ProjectFilter | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Artificial Intelligence', value: 'ai' },
  { label: 'Machine Learning', value: 'ml' },
  { label: 'Generative AI', value: 'genai' },
  { label: 'Full-Stack', value: 'fullstack' },
  { label: 'Backend', value: 'backend' },
  { label: 'SaaS', value: 'saas' },
  { label: 'Enterprise', value: 'enterprise' },
  { label: 'Android', value: 'android' },
  { label: 'Automation', value: 'automation' },
];

export const statusLabels: Record<ProjectStatus, string> = {
  live: 'Live',
  'client-delivery': 'Client delivery',
  internship: 'Internship project',
  academic: 'Academic project',
  prototype: 'Prototype',
  'in-development': 'In development',
};

/* ── Helpers ────────────────────────────────────────────────────────── */

export function getFeaturedProjects(): ProjectCaseStudy[] {
  return projects.filter((project) => project.featured);
}

export function getProjectById(id: string): ProjectCaseStudy | undefined {
  return projects.find((project) => project.id === id);
}

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return getProjectById(slug);
}

export function searchProjects(query: string): ProjectCaseStudy[] {
  const lower = query.trim().toLowerCase();
  if (!lower) return projects;
  return projects.filter(
    (project) =>
      project.title.toLowerCase().includes(lower) ||
      project.description.toLowerCase().includes(lower) ||
      project.tags.some((tag) => tag.toLowerCase().includes(lower)) ||
      project.techStack.some((tech) => tech.toLowerCase().includes(lower))
  );
}

/** Combined filter + search used by the homepage and /projects. */
export function filterProjects(
  filter: ProjectFilter | 'all',
  query: string,
  source: ProjectCaseStudy[] = projects
): ProjectCaseStudy[] {
  const lower = query.trim().toLowerCase();
  return source.filter((project) => {
    const matchesFilter = filter === 'all' || project.categories.includes(filter);
    const matchesQuery =
      !lower ||
      project.title.toLowerCase().includes(lower) ||
      project.description.toLowerCase().includes(lower) ||
      project.tags.some((tag) => tag.toLowerCase().includes(lower)) ||
      project.techStack.some((tech) => tech.toLowerCase().includes(lower));
    return matchesFilter && matchesQuery;
  });
}

/** Verified portfolio statistics, derived from the data above (nothing hand-typed). */
export function getProjectStats(): { label: string; value: string }[] {
  return [
    { label: 'Case studies', value: String(projects.length) },
    { label: 'Live deployments', value: String(projects.filter((p) => p.liveUrl).length) },
    { label: 'Client deliveries', value: String(projects.filter((p) => p.status === 'client-delivery').length) },
  ];
}
