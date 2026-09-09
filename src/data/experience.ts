/**
 * Work experience timeline (newest first).
 */

export interface ExperienceEntry {
  title: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
  tags: string[];
}

export const experience: ExperienceEntry[] = [
  {
    title: 'AI Engineer and Full-Stack Developer',
    company: 'HexaStack Solutions',
    location: 'Kerala, India',
    period: 'January 2025 - Present',
    bullets: [
      'Delivered a UAE POS and billing system in 20 days using React, ASP.NET Core, PostgreSQL, and bilingual invoice workflows.',
      'Built a medical lab system with automated report generation and delivery for a diagnostics workflow.',
      'Architected HexaBill as a multi-tenant SaaS platform with reconciliation logic, client onboarding, and production operations.',
      'Migrated 241 legacy invoices for a UAE client with validation and zero data loss.',
      'Built and launched HexaCV as a live ATS resume builder powered by dual AI providers.',
    ],
    tags: ['React', 'ASP.NET Core', 'Django', 'PostgreSQL', 'AI/ML', 'Docker'],
  },
  {
    title: 'Machine Learning Intern',
    company: 'Luminar Technolab',
    location: 'Kochi, India',
    period: 'December 2024 - May 2025',
    bullets: [
      'Worked on end-to-end ML pipelines including preprocessing, model training, evaluation, and API integration.',
      'Built stronger practical skills in feature engineering, experimentation, and model delivery workflows.',
    ],
    tags: ['Python', 'scikit-learn', 'TensorFlow', 'APIs'],
  },
  {
    title: 'Python Django Developer',
    company: 'S Technologies',
    location: 'Kochi, India',
    period: 'March 2023 - September 2023',
    bullets: [
      'Built Django-based business applications, REST APIs, and database-backed workflows for client requirements.',
      'Contributed to production-ready features and deployment-oriented delivery.',
    ],
    tags: ['Django', 'REST APIs', 'PostgreSQL', 'Python'],
  },
  {
    title: 'Python Advanced Trainee',
    company: 'ATEES Industrial Training',
    location: 'Thrissur, India',
    period: 'August 2022 - October 2022',
    bullets: [
      'Completed focused Python and Django training while building practical software fundamentals.',
    ],
    tags: ['Python', 'Django', 'Foundations'],
  },
];
