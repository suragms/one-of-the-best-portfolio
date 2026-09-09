/**
 * Single source of truth for portfolio projects.
 */

export type ProjectCategory = 'featured' | 'client' | 'academic' | 'personal';

export interface ProjectCaseStudy {
  id: string;
  title: string;
  description: string;
  problemStatement?: string;
  architectureOverview?: string;
  techStack: string[];
  keyDecisions?: string[];
  challengesSolved?: string[];
  measurableImpact?: string;
  screenshotPlaceholder?: string;
  liveUrl?: string;
  sourceUrl?: string;
  icon?: string;
  logoUrl?: string;
  category: ProjectCategory;
  isPlanned?: boolean;
  clientBadge?: string;
  headlineMetric?: string;
  isLiveProduct?: boolean;
  actionText?: string;
}

const DM_ENQUIRY = 'https://www.instagram.com/surag_sunil?message=Hi!%20I%20am%20interested%20in%20your%20project.';
const DM_PURCHASE = 'https://www.instagram.com/surag_sunil?message=Hi!%20I%20would%20like%20to%20purchase%20this%20project.';

export const projects: ProjectCaseStudy[] = [
  {
    id: 'hexacv',
    title: 'HexaCV',
    description:
      'Live ATS resume builder with dual AI providers, custom scoring logic, PDF generation, and production deployment on Vercel.',
    problemStatement:
      'Job seekers need resumes that both match ATS systems and remain readable, tailored, and fast to produce.',
    architectureOverview:
      'React application with provider fallback, scoring workflows, client-side PDF generation, and deployment-ready frontend architecture.',
    techStack: ['React', 'TypeScript', 'Groq', 'Gemini', 'ATS Scoring', 'jsPDF', 'Vercel'],
    keyDecisions: ['Use dual AI providers for reliability', 'Keep scoring logic transparent', 'Generate PDF exports client-side for speed'],
    challengesSolved: ['Unified multiple AI workflows', 'Added real-time scoring feedback', 'Shipped a clean production-ready resume flow'],
    measurableImpact: 'Live product at hexacv.online with a polished candidate workflow.',
    liveUrl: 'https://hexacv.online',
    sourceUrl: DM_ENQUIRY,
    icon: 'CV',
    logoUrl: '/hexastack_logo_clean_1770277354478.png',
    category: 'featured',
    isLiveProduct: true,
  },
  {
    id: 'hexabill',
    title: 'HexaBill - Multi-Tenant Billing SaaS',
    description:
      'Business billing platform with tenant isolation, reporting, reconciliation logic, and a production-focused stack for high-volume teams.',
    problemStatement:
      'Trading and distribution teams need reliable billing, secure role-based access, and clear financial workflows across business units.',
    architectureOverview:
      'ASP.NET Core and PostgreSQL architecture with tenant-aware business logic, operational modules, and deployment-ready services.',
    techStack: ['ASP.NET Core', 'EF Core', 'PostgreSQL', 'Docker', 'RBAC', 'CI/CD'],
    keyDecisions: ['Treat tenant isolation as a core architectural rule', 'Design for financial accuracy first', 'Package deployment with Docker'],
    challengesSolved: ['Separated client data safely', 'Handled invoice and reconciliation workflows', 'Built a maintainable SaaS foundation'],
    measurableImpact: 'Production-ready platform supporting real B2B billing workflows.',
    liveUrl: 'https://billingapp.hexa-stack.com',
    sourceUrl: DM_ENQUIRY,
    icon: 'ERP',
    category: 'featured',
  },
  {
    id: 'stress-detection',
    title: 'Stress Detection for IT Professionals',
    description:
      'Applied ML project for stress classification using behavioral and physiological features, integrated with a Django application and Rasa chatbot.',
    problemStatement:
      'Teams and individuals need better visibility into stress indicators without turning the workflow into a manual analysis exercise.',
    architectureOverview:
      'Django-based application with preprocessing, classification, reporting, and conversational guidance layered into a single product flow.',
    techStack: ['Django', 'scikit-learn', 'Random Forest', 'Rasa', 'SQLite', 'PostgreSQL', 'Render'],
    keyDecisions: ['Use interpretable features', 'Prioritize evaluation quality', 'Pair ML output with conversational guidance'],
    challengesSolved: ['Built the feature pipeline', 'Integrated ML into a usable product flow', 'Deployed the system with a supporting chatbot'],
    measurableImpact: 'Delivered a complete end-to-end academic ML system with live deployment.',
    liveUrl: 'https://stress-detection-for-it-professionals.onrender.com',
    sourceUrl: DM_ENQUIRY,
    icon: 'ML',
    category: 'featured',
  },
  {
    id: 'billing-pos',
    title: 'Billing App (POS)',
    description:
      'Enterprise POS billing system for StarPlus Foodstuff Trading with bilingual invoicing, inventory management, and deployment-ready operations.',
    problemStatement: 'The client needed a stable billing workflow that supported day-to-day operations without manual workarounds.',
    techStack: ['React', '.NET', 'PostgreSQL', 'PWA'],
    liveUrl: 'https://billingapp.hexa-stack.com',
    sourceUrl: DM_ENQUIRY,
    icon: 'POS',
    category: 'featured',
  },
  {
    id: 'auto-career-hub',
    title: 'Auto Career Hub',
    description:
      'Planned SaaS concept for AI-assisted job search workflows, resume review, and application automation across multiple platforms.',
    problemStatement:
      'Candidates spend too much time repeating the same application tasks without enough feedback on quality or fit.',
    architectureOverview:
      'Concept system with AI review workflows, application tracking, and automation-ready integrations.',
    techStack: ['React', 'AI Review', 'LinkedIn', 'Indeed', 'Automation'],
    isPlanned: true,
    sourceUrl: DM_ENQUIRY,
    icon: 'OPS',
    category: 'featured',
  },
  {
    id: 'billing-app-client',
    title: 'StarPlus UAE POS Billing and Inventory System',
    description:
      'Client delivery for a UAE business with bilingual billing, inventory flows, VAT support, and production deployment.',
    techStack: ['React', 'ASP.NET Core', 'PostgreSQL', 'Docker', 'GitHub Actions', 'QuestPDF'],
    liveUrl: 'https://www.hexastacksolutions.com',
    sourceUrl: DM_ENQUIRY,
    icon: 'POS',
    category: 'client',
    clientBadge: 'UAE enterprise delivery',
    headlineMetric: 'Delivered in 20 days',
  },
  {
    id: 'medical-lab',
    title: 'HEALit Medical Lab Diagnostic System',
    description:
      'Diagnostic workflow platform with structured medical profiles, automated reports, and multi-channel report delivery.',
    techStack: ['React', 'Node.js', 'MongoDB', 'Firestore', 'Zustand', 'jsPDF'],
    liveUrl: 'https://www.hexastacksolutions.com',
    sourceUrl: DM_ENQUIRY,
    icon: 'LAB',
    category: 'client',
    clientBadge: 'Medical platform',
    headlineMetric: '30+ test profiles',
  },
  {
    id: 'hexabill-client',
    title: 'HexaBill B2B SaaS Platform',
    description:
      'Billing SaaS supporting multiple B2B clients with reconciliation workflows, subscriptions, and a large operational schema.',
    techStack: ['React', 'ASP.NET Core', 'PostgreSQL', 'Stripe', 'Docker', 'GitHub Actions'],
    liveUrl: 'https://www.hexastacksolutions.com',
    sourceUrl: 'https://hexastacksolutions.com',
    icon: 'SaaS',
    category: 'client',
    clientBadge: '4 B2B clients',
    headlineMetric: 'Production billing operations',
  },
  {
    id: 'zayoga-general-trading',
    title: 'ZAYOGA General Trading on HexaBill',
    description:
      'UAE trading workflow implemented on HexaBill with legacy data migration, structured operations, and safer billing management.',
    problemStatement:
      'The client needed a clean digital foundation and a safe way to migrate legacy data into a more scalable workflow.',
    architectureOverview:
      'Used the HexaBill platform as a structured business system with tenant-aware workflows and validated migration support.',
    techStack: ['HexaBill', 'PostgreSQL', 'Multi-Tenant', 'Stripe', 'Financial Workflows'],
    measurableImpact:
      'Migrated 241 live invoices with validation and zero data loss while enabling an improved operational setup.',
    liveUrl: 'https://www.hexastacksolutions.com',
    sourceUrl: DM_ENQUIRY,
    icon: 'MIG',
    category: 'client',
  },
  {
    id: 'stress-detection-academic',
    title: 'Stress Detection for IT Professionals',
    description:
      'Academic AI system that analyzes stress indicators and presents results through a practical user workflow.',
    techStack: ['Django', 'scikit-learn', 'SQLite', 'Rasa'],
    liveUrl: DM_PURCHASE,
    actionText: 'DM to purchase',
    sourceUrl: DM_ENQUIRY,
    icon: 'ML',
    category: 'academic',
  },
  {
    id: 'finance-tracker',
    title: 'Enhanced Personal Finance Tracker',
    description:
      'Finance management application with expense tracking, uploads, charts, and personal reporting workflows.',
    techStack: ['Django', 'Bootstrap', 'Chart.js', 'SQLite'],
    liveUrl: DM_PURCHASE,
    actionText: 'DM to purchase',
    sourceUrl: DM_ENQUIRY,
    icon: 'FIN',
    category: 'academic',
  },
  {
    id: 'heyauto',
    title: 'HeyAuto',
    description:
      'Local auto-rickshaw booking application with route-aware features and an admin-friendly delivery approach.',
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Leaflet'],
    liveUrl: DM_PURCHASE,
    actionText: 'DM to purchase',
    sourceUrl: DM_ENQUIRY,
    icon: 'APP',
    category: 'personal',
  },
  {
    id: 'sura-ai',
    title: 'Sura AI',
    description:
      'AI assistant interface built with React and Gemini integrations, focused on a fast, responsive frontend experience.',
    techStack: ['React', 'TypeScript', 'Gemini API', 'Tailwind CSS', 'Vite'],
    liveUrl: DM_PURCHASE,
    actionText: 'DM to purchase',
    sourceUrl: DM_ENQUIRY,
    icon: 'AI',
    category: 'personal',
  },
  {
    id: 'bounce-game',
    title: 'Bounce Game - React Edition',
    description:
      'Interactive browser game focused on learning hooks, animation logic, and frontend responsiveness.',
    techStack: ['React', 'HTML5', 'CSS3', 'JavaScript'],
    liveUrl: DM_PURCHASE,
    actionText: 'DM to purchase',
    sourceUrl: DM_ENQUIRY,
    icon: 'FUN',
    category: 'personal',
  },
  {
    id: 'snake-ladder',
    title: 'Snake and Ladder - Django Edition',
    description:
      'Single-player digital version of the classic board game with session tracking and server-rendered gameplay.',
    techStack: ['Django', 'HTML5', 'CSS3', 'JavaScript'],
    liveUrl: DM_PURCHASE,
    actionText: 'DM to purchase',
    sourceUrl: DM_ENQUIRY,
    icon: 'GAME',
    category: 'personal',
  },
  {
    id: 'sample-portfolio',
    title: 'Sample Portfolio Website',
    description:
      'Responsive personal website built to explore layout, component structure, and a clean frontend presentation.',
    techStack: ['React', 'HTML5', 'CSS3', 'JavaScript'],
    liveUrl: DM_PURCHASE,
    actionText: 'DM to purchase',
    sourceUrl: DM_ENQUIRY,
    icon: 'WEB',
    category: 'personal',
  },
  {
    id: 'screen-time-tracker',
    title: 'Screen Time Tracker App',
    description:
      'Productivity tool for tracking work sessions and durations with chart-based review and reporting.',
    techStack: ['Django', 'JavaScript', 'SQLite', 'Chart.js'],
    liveUrl: DM_PURCHASE,
    actionText: 'DM to purchase',
    sourceUrl: DM_ENQUIRY,
    icon: 'TIME',
    category: 'personal',
  },
];

export function getFeaturedProjects(): ProjectCaseStudy[] {
  return projects.filter((project) => project.category === 'featured');
}

export function getClientProjects(): ProjectCaseStudy[] {
  return projects.filter((project) => project.category === 'client');
}

export function getFeaturedClientProjects(): ProjectCaseStudy[] {
  return projects.filter((project) => project.clientBadge != null).slice(0, 3);
}

export function getAcademicProjects(): ProjectCaseStudy[] {
  return projects.filter((project) => project.category === 'academic');
}

export function getPersonalProjects(): ProjectCaseStudy[] {
  return projects.filter((project) => project.category === 'personal');
}

export function getProjectById(id: string): ProjectCaseStudy | undefined {
  return projects.find((project) => project.id === id);
}

const PROJECT_DETAIL_SLUGS = ['hexacv', 'hexabill', 'stress-detection'] as const;

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  if (!PROJECT_DETAIL_SLUGS.includes(slug as (typeof PROJECT_DETAIL_SLUGS)[number])) {
    return undefined;
  }
  return getProjectById(slug);
}
