/**
 * Single source of truth for portfolio projects.
 */

export type ProjectCategory = 'ai' | 'web' | 'mobile' | 'data' | 'automation' | 'academic';

export interface ProjectCaseStudy {
  id: string;
  slug?: string;
  title: string;
  description: string;
  valueProposition: string;
  problemStatement?: string;
  solution?: string;
  architectureOverview?: string;
  techStack: string[];
  keyFeatures?: string[];
  keyDecisions?: string[];
  challengesSolved?: string[];
  whatILearned?: string;
  futureImprovements?: string[];
  measurableImpact?: string;
  screenshotPlaceholder?: string;
  liveUrl?: string;
  sourceUrl?: string;
  apkUrl?: string;
  icon?: string;
  logoUrl?: string;
  category: ProjectCategory;
  tags: string[];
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
    id: 'trendora',
    title: 'Trendora',
    valueProposition: 'AI-powered trending news experience for Android',
    description:
      'Android AI-powered trending and news application with intelligent aggregation, AI-assisted trend discovery, caching, and modern mobile architecture.',
    problemStatement:
      'Staying on top of trending topics and news requires juggling multiple apps and sources. Users need a single, intelligent experience that aggregates trends and provides AI-powered insights without requiring login or registration.',
    solution:
      'Built Trendora as a native Android application using Kotlin and Jetpack Compose with MVVM architecture. The app aggregates news from GNews API, uses Gemini AI for trend analysis and insights, and provides offline caching with Room and DataStore. No login required — the experience is immediately accessible.',
    architectureOverview:
      'MVVM architecture with Room for local caching, DataStore for preferences, Retrofit for API calls, and Gemini integration for AI-powered trend insights. Modular design separates concerns across data, domain, and presentation layers.',
    keyFeatures: [
      'Home feed with curated trending news',
      'Explore section for topic discovery',
      'AI Trends powered by Gemini for intelligent insights',
      'Saved articles with offline access',
      'Settings with personalized preferences',
      'No login or registration required',
    ],
    techStack: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Room', 'DataStore', 'GNews API', 'Gemini AI', 'Retrofit', 'Material 3'],
    keyDecisions: [
      'Chose Kotlin + Jetpack Compose for modern Android development',
      'Integrated Gemini AI for trend analysis instead of simple aggregation',
      'Implemented Room caching for offline-first experience',
      'No authentication barrier to reduce friction',
    ],
    challengesSolved: [
      'Unified multiple news sources into a coherent feed',
      'Added AI-powered trend insights using Gemini',
      'Built offline caching with Room for seamless experience',
      'Designed clean MVVM architecture for maintainability',
    ],
    whatILearned: 'Deepened understanding of modern Android architecture with Kotlin and Jetpack Compose. Learned to integrate AI capabilities (Gemini) into native mobile apps while maintaining performance and user experience.',
    futureImprovements: [
      'Personalized AI-powered news recommendations',
      'Push notifications for trending topics',
      'Widget support for home screen',
      'More granular topic filtering',
    ],
    measurableImpact: 'A complete AI-powered news aggregation app with modern Android architecture and offline capabilities.',
    sourceUrl: 'https://github.com/suragms/trendora',
    icon: 'NEWS',
    category: 'mobile',
    tags: ['AI', 'Mobile', 'Kotlin', 'Jetpack Compose'],
    isLiveProduct: false,
  },
  {
    id: 'project-foresight',
    title: 'Project-Foresight',
    valueProposition: 'AI-powered project analysis and foresight engine',
    description:
      'An AI-powered platform that analyzes project data and provides predictive insights, risk assessment, and intelligent recommendations for better project outcomes.',
    problemStatement:
      'Project managers and teams struggle to predict risks, estimate timelines accurately, and make data-driven decisions early in the project lifecycle.',
    solution:
      'Built Project-Foresight as an intelligent analysis engine that processes project parameters and uses AI to generate foresight reports, identify potential risks, and suggest actionable recommendations.',
    architectureOverview:
      'Full-stack application with a React frontend for interactive visualization, a Python backend for AI processing, and integration with LLM APIs for intelligent analysis.',
    keyFeatures: [
      'AI-driven project risk analysis',
      'Predictive timeline estimation',
      'Intelligent recommendation engine',
      'Visual dashboard for project insights',
      'Risk factor identification and scoring',
    ],
    techStack: ['React', 'Python', 'FastAPI', 'LLM Integration', 'TypeScript', 'PostgreSQL'],
    keyDecisions: [
      'Used LLM integration for nuanced project analysis',
      'Built interactive dashboard for real-time insights',
      'Designed modular architecture for extensibility',
    ],
    challengesSolved: [
      'Translating complex AI analysis into actionable insights',
      'Building reliable prediction models for project metrics',
      'Creating intuitive visualization of risk factors',
    ],
    whatILearned: 'Gained deep experience integrating LLM capabilities into practical product features. Learned to balance AI sophistication with user-friendly interfaces.',
    futureImprovements: [
      'Historical project data learning',
      'Team collaboration features',
      'Integration with project management tools',
    ],
    sourceUrl: 'https://github.com/suragms',
    icon: 'FORESIGHT',
    category: 'ai',
    tags: ['AI', 'Web', 'Python', 'LLM'],
  },
  {
    id: 'suragverse',
    title: 'SuragVerse',
    valueProposition: 'Interactive web experience and product showcase',
    description:
      'A modern, interactive web experience showcasing creative product thinking, frontend engineering, and modern web architecture with smooth animations and responsive design.',
    problemStatement:
      'A static portfolio or product page doesn\'t communicate the depth of engineering and design thinking behind a brand. The experience needs to be interactive, performant, and memorable.',
    solution:
      'Built SuragVerse as a premium interactive web experience with Framer Motion animations, responsive layouts, and modern frontend architecture. The project demonstrates advanced UI/UX thinking and technical execution.',
    architectureOverview:
      'React-based SPA with Framer Motion for animations, Tailwind CSS for styling, and component-driven architecture for maintainability and reusability.',
    keyFeatures: [
      'Smooth page transitions and animations',
      'Interactive UI elements',
      'Responsive design across all devices',
      'Performance-optimized rendering',
      'Modern component architecture',
    ],
    techStack: ['React', 'TypeScript', 'Framer Motion', 'Tailwind CSS', 'Vite'],
    keyDecisions: [
      'Focused on animation quality and performance balance',
      'Used component-driven architecture for scalability',
      'Prioritized mobile experience alongside desktop',
    ],
    challengesSolved: [
      'Achieved smooth animations without sacrificing performance',
      'Created cohesive visual language across multiple sections',
      'Built responsive layouts that feel native on every device',
    ],
    whatILearned: 'Strengthened skills in premium frontend engineering, animation systems, and creating memorable user experiences through thoughtful design and technical execution.',
    sourceUrl: 'https://github.com/suragms/suragverse.git',
    icon: 'VERSE',
    category: 'web',
    tags: ['Web', 'React', 'Animation', 'Frontend'],
  },
  {
    id: 'hexabil',
    title: 'Hexabil',
    valueProposition: 'AI-powered software experimentation and product building',
    description:
      'An engineering initiative exploring AI and software capabilities through practical product development, experimentation, and continuous learning.',
    problemStatement:
      'Building AI products requires continuous experimentation with new technologies, APIs, and approaches to find what works in practice.',
    solution:
      'Hexabil serves as a testing ground for AI integration, product thinking, and rapid prototyping. Each iteration explores new capabilities and refines the approach based on practical outcomes.',
    keyFeatures: [
      'AI integration experiments',
      'Rapid prototyping workflow',
      'Continuous learning approach',
      'Practical engineering iteration',
    ],
    techStack: ['Python', 'React', 'AI/ML', 'API Integration'],
    keyDecisions: [
      'Focused on learning and iteration over premature optimization',
      'Used the project to explore new AI capabilities',
    ],
    whatILearned: 'Continuously learning through practical experimentation. Each iteration teaches something new about AI integration, product design, and engineering decision-making.',
    sourceUrl: 'https://github.com/suragms',
    icon: 'HEXA',
    category: 'ai',
    tags: ['AI', 'Experimentation', 'Product Building'],
  },
  {
    id: 'hexacv',
    title: 'HexaCV',
    valueProposition: 'ATS resume builder with dual AI providers',
    description:
      'Live ATS resume builder with dual AI providers, custom scoring logic, PDF generation, and production deployment on Vercel.',
    problemStatement:
      'Job seekers need resumes that both match ATS systems and remain readable, tailored, and fast to produce.',
    solution:
      'Built a React application with provider fallback, scoring workflows, client-side PDF generation, and deployment-ready frontend architecture.',
    architectureOverview:
      'React application with dual AI provider fallback (Groq + Gemini), transparent scoring logic, client-side PDF generation with jsPDF, and Vercel deployment.',
    keyFeatures: [
      'Dual AI provider system for reliability',
      'Real-time ATS scoring feedback',
      'Client-side PDF generation',
      'Production-ready on hexacv.online',
    ],
    techStack: ['React', 'TypeScript', 'Groq', 'Gemini', 'ATS Scoring', 'jsPDF', 'Vercel'],
    keyDecisions: ['Use dual AI providers for reliability', 'Keep scoring logic transparent', 'Generate PDF exports client-side for speed'],
    challengesSolved: ['Unified multiple AI workflows', 'Added real-time scoring feedback', 'Shipped a clean production-ready resume flow'],
    measurableImpact: 'Live product at hexacv.online with a polished candidate workflow.',
    liveUrl: 'https://hexacv.online',
    sourceUrl: DM_ENQUIRY,
    icon: 'CV',
    logoUrl: '/hexastack_logo_clean_1770277354478.png',
    category: 'ai',
    tags: ['AI', 'Web', 'React', 'LLM'],
    isLiveProduct: true,
  },
  {
    id: 'hexabill',
    title: 'HexaBill',
    valueProposition: 'Multi-tenant billing SaaS platform',
    description:
      'Business billing platform with tenant isolation, reporting, reconciliation logic, and a production-focused stack for high-volume teams.',
    problemStatement:
      'Trading and distribution teams need reliable billing, secure role-based access, and clear financial workflows across business units.',
    solution:
      'Designed an ASP.NET Core and PostgreSQL architecture with tenant-aware business logic, operational modules, and deployment-ready services.',
    architectureOverview:
      'ASP.NET Core backend with Entity Framework Core, PostgreSQL, Docker containerization, RBAC access control, and CI/CD deployment.',
    keyFeatures: [
      'Multi-tenant data isolation',
      'Invoice and reconciliation workflows',
      'Role-based access control',
      'Financial reporting',
      'Docker-based deployment',
    ],
    techStack: ['ASP.NET Core', 'EF Core', 'PostgreSQL', 'Docker', 'RBAC', 'CI/CD'],
    keyDecisions: ['Treat tenant isolation as a core architectural rule', 'Design for financial accuracy first', 'Package deployment with Docker'],
    challengesSolved: ['Separated client data safely', 'Handled invoice and reconciliation workflows', 'Built a maintainable SaaS foundation'],
    measurableImpact: 'Production-ready platform supporting real B2B billing workflows.',
    liveUrl: 'https://billingapp.hexa-stack.com',
    sourceUrl: DM_ENQUIRY,
    icon: 'ERP',
    category: 'web',
    tags: ['Web', 'Backend', 'SaaS', 'ASP.NET Core'],
  },
  {
    id: 'stress-detection',
    title: 'Stress Detection for IT Professionals',
    valueProposition: 'ML-powered stress classification system',
    description:
      'Applied ML project for stress classification using behavioral and physiological features, integrated with a Django application and Rasa chatbot.',
    problemStatement:
      'IT professionals face significant stress that often goes unmonitored. Teams need better visibility into stress indicators without creating manual analysis overhead.',
    solution:
      'Built an end-to-end ML classification system with preprocessing, evaluation, and a conversational interface for guided interaction.',
    architectureOverview:
      'Django-based application with preprocessing pipelines, Random Forest classification, evaluation metrics (Accuracy, Precision, Recall, F1), Rasa chatbot integration, and PostgreSQL deployment on Render.',
    keyFeatures: [
      'ML-based stress classification',
      'Behavioral and physiological feature analysis',
      'Rasa chatbot for conversational guidance',
      'Django web interface for results visualization',
      'Deployed on Render',
    ],
    techStack: ['Django', 'scikit-learn', 'Random Forest', 'Rasa', 'SQLite', 'PostgreSQL', 'Render'],
    keyDecisions: ['Use interpretable features', 'Prioritize evaluation quality', 'Pair ML output with conversational guidance'],
    challengesSolved: ['Built the feature pipeline', 'Integrated ML into a usable product flow', 'Deployed the system with a supporting chatbot'],
    whatILearned: 'Gained end-to-end ML engineering experience: from data preprocessing through model evaluation to production deployment and user-facing interfaces.',
    measurableImpact: 'Complete end-to-end academic ML system with live deployment.',
    liveUrl: 'https://stress-detection-for-it-professionals.onrender.com',
    sourceUrl: DM_ENQUIRY,
    icon: 'ML',
    category: 'data',
    tags: ['Machine Learning', 'Data Science', 'Python', 'NLP'],
  },
  {
    id: 'billing-pos',
    title: 'Billing App (POS)',
    valueProposition: 'Enterprise POS billing system',
    description:
      'Enterprise POS billing system for StarPlus Foodstuff Trading with bilingual invoicing, inventory management, and deployment-ready operations.',
    problemStatement: 'The client needed a stable billing workflow that supported day-to-day operations without manual workarounds.',
    solution: 'Built a bilingual POS system with inventory management, receipt printing, and production deployment.',
    techStack: ['React', '.NET', 'PostgreSQL', 'PWA'],
    liveUrl: 'https://billingapp.hexa-stack.com',
    sourceUrl: DM_ENQUIRY,
    icon: 'POS',
    category: 'web',
    tags: ['Web', 'Backend', 'Client Work'],
    clientBadge: 'Client delivery',
  },
  {
    id: 'billing-app-client',
    title: 'StarPlus UAE POS Billing',
    valueProposition: 'UAE enterprise billing and inventory system',
    description:
      'Client delivery for a UAE business with bilingual billing, inventory flows, VAT support, and production deployment.',
    techStack: ['React', 'ASP.NET Core', 'PostgreSQL', 'Docker', 'GitHub Actions', 'QuestPDF'],
    liveUrl: 'https://www.hexastacksolutions.com',
    sourceUrl: DM_ENQUIRY,
    icon: 'POS',
    category: 'web',
    tags: ['Web', 'Backend', 'Client Work'],
    clientBadge: 'UAE enterprise delivery',
    headlineMetric: 'Delivered in 20 days',
  },
  {
    id: 'medical-lab',
    title: 'HEALit Medical Lab System',
    valueProposition: 'Diagnostic workflow platform',
    description:
      'Diagnostic workflow platform with structured medical profiles, automated reports, and multi-channel report delivery.',
    techStack: ['React', 'Node.js', 'MongoDB', 'Firestore', 'Zustand', 'jsPDF'],
    liveUrl: 'https://www.hexastacksolutions.com',
    sourceUrl: DM_ENQUIRY,
    icon: 'LAB',
    category: 'web',
    tags: ['Web', 'Healthcare', 'Client Work'],
    clientBadge: 'Medical platform',
    headlineMetric: '30+ test profiles',
  },
  {
    id: 'sura-ai',
    title: 'Sura AI',
    valueProposition: 'AI assistant with Gemini integration',
    description:
      'AI assistant interface built with React and Gemini integrations, focused on a fast, responsive frontend experience.',
    techStack: ['React', 'TypeScript', 'Gemini API', 'Tailwind CSS', 'Vite'],
    sourceUrl: DM_ENQUIRY,
    icon: 'AI',
    category: 'ai',
    tags: ['AI', 'Web', 'Gemini'],
  },
  {
    id: 'heyauto',
    title: 'HeyAuto',
    valueProposition: 'Auto-rickshaw booking application',
    description:
      'Local auto-rickshaw booking application with route-aware features and an admin-friendly delivery approach.',
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Leaflet'],
    sourceUrl: DM_ENQUIRY,
    icon: 'APP',
    category: 'mobile',
    tags: ['Mobile', 'Web', 'Maps'],
  },
];

export function getFeaturedProjects(): ProjectCaseStudy[] {
  return projects.filter((project) => ['trendora', 'project-foresight', 'suragverse', 'hexabil', 'hexacv', 'hexabill'].includes(project.id));
}

export function getProjectsByCategory(category: ProjectCategory): ProjectCaseStudy[] {
  return projects.filter((project) => project.category === category);
}

export function getProjectById(id: string): ProjectCaseStudy | undefined {
  return projects.find((project) => project.id === id);
}

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return projects.find((project) => project.id === slug || project.slug === slug);
}

export function searchProjects(query: string): ProjectCaseStudy[] {
  const lower = query.toLowerCase();
  return projects.filter(
    (project) =>
      project.title.toLowerCase().includes(lower) ||
      project.description.toLowerCase().includes(lower) ||
      project.tags.some((tag) => tag.toLowerCase().includes(lower)) ||
      project.techStack.some((tech) => tech.toLowerCase().includes(lower))
  );
}

export const projectCategories: { label: string; value: ProjectCategory | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'AI', value: 'ai' },
  { label: 'Web', value: 'web' },
  { label: 'Mobile', value: 'mobile' },
  { label: 'Data & ML', value: 'data' },
];
