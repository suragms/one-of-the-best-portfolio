/**
 * Work history, kept in four separate groups so internships and training are never
 * presented as employment. Source: resume (Resume Surag M S.pdf). Newest first.
 */

export type ExperienceKind = 'employment' | 'internship' | 'training';

export interface ExperienceEntry {
  kind: ExperienceKind;
  title: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
  tags: string[];
  /** Project ids (see projects.ts) delivered in this role. */
  projectIds?: string[];
}

export const experience: ExperienceEntry[] = [
  {
    kind: 'employment',
    title: 'AI & Full-Stack Systems Engineer',
    company: 'HexaStack Solutions',
    location: 'Kerala, India (remote)',
    period: 'Dec 2024 – Present',
    bullets: [
      'Architected HexaBill, a multi-tenant SaaS billing platform (ASP.NET Core 9, EF Core, PostgreSQL, React) with financial reconciliation and strict RBAC tenant isolation.',
      'Delivered the StarPlus UAE POS billing system: bilingual EN/AR invoices, UAE VAT, inventory and customer ledger, deployed with Docker and GitHub Actions.',
      'Migrated 241 live invoices for a UAE client from a legacy billing system using an automated CSV/JSON pipeline, followed by full financial reconciliation.',
      'Built HexaCV, a live AI ATS resume builder with Groq/Gemini fallback, custom ATS scoring and PDF export.',
      'Built the HEALit medical lab management system and the Hexa-enquiry serverless CRM.',
      'Designed Make.com automations connecting Google Sheets, Gemini and LinkedIn for AI-assisted content publishing.',
    ],
    tags: ['ASP.NET Core', 'React', 'PostgreSQL', 'Docker', 'LLM integrations', 'Make.com'],
    projectIds: ['hexabill', 'starplus-pos', 'hexacv', 'healit-medical-lab', 'hexa-enquiry'],
  },
  {
    kind: 'employment',
    title: 'Python Django Developer',
    company: 'S Technologies',
    location: 'Kochi, India',
    period: 'Mar 2023 – Sep 2023',
    bullets: [
      'Designed, developed, tested and debugged dynamic Django web applications.',
      'Integrated Java web services with databases for cross-platform communication.',
      'Applied change-control practices to reduce disruption during production enhancements.',
    ],
    tags: ['Python', 'Django', 'REST APIs', 'SQL'],
  },
  {
    kind: 'internship',
    title: 'Software Engineer / AI & Data Science Intern',
    company: 'Zidio Development',
    location: 'Remote',
    period: 'Aug 2026 – Present',
    bullets: [
      'Building real-world software and data projects in a remote internship, applying Python, ML, SQL and web development.',
      'Delivered FORESIGHT (demand and inventory forecasting), Financial Fraud Detection and the Dynamic AI Chatbot (Team 17 final project, built individually).',
      'Feature implementation, debugging, testing and technical documentation using Git/GitHub, APIs, databases and deployment workflows.',
    ],
    tags: ['Python', 'ML', 'FastAPI', 'Flask', 'Data Science'],
    projectIds: ['foresight', 'financial-fraud-detection', 'dynamic-ai-chatbot'],
  },
  {
    kind: 'internship',
    title: 'Machine Learning Intern',
    company: 'Luminar Technolab',
    location: 'Kochi, India',
    period: 'Dec 2024 – May 2025',
    bullets: [
      'Built end-to-end ML solutions covering preprocessing, feature engineering, model training and evaluation.',
      'Integrated models behind backend APIs and a front-end UI, working with Scikit-learn, TensorFlow and Django REST Framework.',
    ],
    tags: ['Scikit-learn', 'TensorFlow', 'Django REST Framework'],
  },
  {
    kind: 'training',
    title: 'Python Advanced Trainee',
    company: 'ATEES Pvt Ltd',
    location: 'Thrissur, India',
    period: 'Oct 2022 – Mar 2023',
    bullets: ['Structured advanced Python training: designing, coding, testing and debugging Python applications for varied business requirements.'],
    tags: ['Python', 'Training'],
  },
];

export const experienceGroups: { kind: ExperienceKind; heading: string; blurb: string }[] = [
  { kind: 'employment', heading: 'Professional experience', blurb: 'Paid engineering roles.' },
  { kind: 'internship', heading: 'Internships', blurb: 'Learning-focused placements with delivered projects.' },
  { kind: 'training', heading: 'Technical training', blurb: 'Structured courses, not employment.' },
];

export const getExperienceByKind = (kind: ExperienceKind): ExperienceEntry[] =>
  experience.filter((entry) => entry.kind === kind);
