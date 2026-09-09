/**
 * Site-wide copy and config: navigation, hero, contact, expertise, and metadata.
 */

export interface NavItem {
  name: string;
  href: string;
}

export const navItems: NavItem[] = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Projects', href: '/projects' },
  { name: 'Resources', href: '/resources' },
  { name: 'Contact', href: '/contact' },
];

export const contact = {
  email: 'officialsurag@gmail.com',
  phone: '+91 7012714150',
  linkedin: 'https://linkedin.com/in/suragsunil',
  github: 'https://github.com/suragms',
  youtube: 'https://youtube.com/@suragdevstudio',
  companyUrl: 'https://hexastacksolutions.com',
  portfolioUrl: 'https://surag-portfolio.web.app',
  liveProductUrl: 'https://hexacv.online',
  instagram: 'https://instagram.com/surag_sunil',
  threads: 'https://threads.net/@surag_sunil',
  twitter: 'https://twitter.com/surag_sunil',
  facebook: 'https://facebook.com/suraagms',
  clubhouse: 'https://www.clubhouse.com/@clubsura',
  location: 'Thrissur, Kerala, India',
};

export const hero = {
  name: 'Surag M S',
  typewriterRoles: ['AI Engineer', 'Full-Stack Developer', 'ML Systems Builder', 'SaaS Architect'],
  subhead:
    'I design and ship production-ready AI systems, SaaS platforms, and business software for teams across India and the Gulf.',
  ctaPrimary: { label: 'Explore Projects', href: '/projects' },
  ctaSecondary: { label: 'Download Resume', href: '/Resume Surag M S.pdf' },
  stats: [
    { value: '22+', label: 'Projects delivered' },
    { value: '3+', label: 'Years building' },
    { value: '4', label: 'B2B clients' },
    { value: '2', label: 'Live products' },
  ],
  eyebrow: 'Thrissur, Kerala, India',
  valueProps: ['AI / ML', 'Full-Stack', 'SaaS', 'Production'],
  roleTags: [
    { label: 'AI Engineer' },
    { label: 'Full-Stack Developer' },
    { label: 'ML Systems Builder' },
    { label: 'SaaS Architect' },
  ],
  ctaResume: { label: 'Resume', href: '/Resume Surag M S.pdf' },
};

export const coreExpertise = [
  {
    title: 'AI and ML systems',
    description:
      'Designing applied machine learning workflows, evaluation pipelines, and AI-powered product experiences with clear business outcomes.',
  },
  {
    title: 'Full-stack architecture',
    description:
      'Building reliable web products with React, Django, ASP.NET Core, and PostgreSQL across frontend, backend, and deployment.',
  },
  {
    title: 'SaaS and operations platforms',
    description:
      'Creating multi-tenant systems with access control, billing logic, reporting, and workflows tailored to real operating teams.',
  },
  {
    title: 'Delivery and deployment',
    description:
      'Shipping production software with Docker, CI/CD, cloud hosting, and iterative improvements that stay maintainable over time.',
  },
];

export const systemArchitectureHighlights = [
  {
    title: 'Multi-tenant isolation',
    project: 'HexaBill',
    detail: 'Tenant-aware billing architecture with scoped data access, reconciliation logic, and role-based operations.',
  },
  {
    title: 'ATS scoring workflow',
    project: 'HexaCV',
    detail: 'Resume analysis flow with dual AI provider fallback and a custom scoring system focused on real hiring workflows.',
  },
  {
    title: 'Applied ML pipeline',
    project: 'Stress Detection',
    detail: 'End-to-end classification workflow with preprocessing, evaluation, backend integration, and guided user interaction.',
  },
];

export interface Certification {
  name: string;
  date: string;
  category: 'Meta' | 'Other';
}

export const certifications: Certification[] = [
  { name: 'HTML and CSS in Depth', date: 'Nov 2025', category: 'Meta' },
  { name: 'Programming with JavaScript', date: 'Oct 2025', category: 'Meta' },
  { name: 'Version Control', date: 'Oct 2025', category: 'Meta' },
  { name: 'Introduction to Front-End Development', date: 'Sep 2025', category: 'Meta' },
  { name: 'Introduction to Business Analytics - Tableau', date: 'Jul 2025', category: 'Other' },
  { name: 'Getting Started with Microsoft Excel - Coursera', date: 'Aug 2025', category: 'Other' },
];

export const achievements = [
  'Built 22+ client and personal projects across AI, SaaS, business software, and developer tools.',
  'Delivered production systems for India and UAE-based teams, including billing, ATS, and diagnostics workflows.',
  'Self-taught across React, Django, ASP.NET Core, machine learning, and cloud deployment while completing MCA studies.',
  'Focused on turning technical complexity into systems that are easier to operate, scale, and maintain.',
  'Open to high-impact product, platform, and AI engineering opportunities.',
];

export const github = {
  url: 'https://github.com/suragms',
  blurb: 'Selected public work, experiments, and product ideas across AI, SaaS, and frontend engineering.',
};

export const executiveSummary = [
  'Surag M S is an AI Engineer and Full-Stack Developer based in Kerala, India.',
  'He builds production-ready systems including AI workflows, multi-tenant SaaS products, ATS tooling, and business platforms.',
  'Recent work includes HexaCV, enterprise billing software, and an ML-driven stress detection platform.',
  'His engineering focus is clarity, reliability, and practical delivery for real teams and real operations.',
  'He is open to product engineering, AI engineering, and startup collaboration opportunities.',
];

export const meta = {
  siteName: 'Surag M S',
  title: 'Surag M S | AI Engineer and Full-Stack Developer',
  description:
    'Professional portfolio of Surag M S, an AI Engineer and Full-Stack Developer building production-ready SaaS platforms, ML systems, and business software.',
  keywords: [
    // Personal Branding
    'Surag M S',
    'Surag MS',
    'Surag Sunil',
    // Roles & Titles
    'AI Engineer',
    'AI Engineer India',
    'AI Engineer Kerala',
    'AI Engineer Thrissur',
    'Full Stack Developer',
    'Full Stack Developer India',
    'Full Stack Developer Kerala',
    'Full-Stack Developer',
    'Full Stack Engineer',
    'Software Engineer',
    'Software Developer',
    'Web Developer',
    'Application Developer',
    'Product Engineer',
    'SaaS Architect',
    'ML Engineer',
    'Machine Learning Engineer',
    'Machine Learning Engineer India',
    'AI/ML Developer',
    'React Developer',
    'React Developer India',
    'React Developer Kerala',
    'TypeScript Developer',
    'JavaScript Developer',
    'Frontend Developer',
    'Backend Developer',
    'Python Developer',
    'Django Developer',
    'ASP.NET Core Developer',
    'C# Developer',
    '.NET Developer',
    'PostgreSQL Developer',
    'Database Developer',
    // Technologies
    'React',
    'React.js',
    'Next.js',
    'TypeScript',
    'JavaScript',
    'Python',
    'Django',
    'ASP.NET Core',
    '.NET Core',
    'Node.js',
    'PostgreSQL',
    'MongoDB',
    'Firebase',
    'Tailwind CSS',
    'Vite',
    'Docker',
    'Git',
    'GitHub',
    'CI/CD',
    'REST API',
    'GraphQL',
    'Machine Learning',
    'Deep Learning',
    'AI',
    'ML',
    'Natural Language Processing',
    'NLP',
    'Computer Vision',
    'TensorFlow',
    'PyTorch',
    'scikit-learn',
    'OpenAI',
    'LLM',
    'Large Language Models',
    // Specializations
    'SaaS Development',
    'SaaS Architecture',
    'Multi-tenant Architecture',
    'Cloud Architecture',
    'System Design',
    'API Design',
    'Database Design',
    'UI/UX Development',
    'Responsive Design',
    'Progressive Web Apps',
    'PWA',
    'Web Applications',
    'Enterprise Software',
    'Business Software',
    'Billing Software',
    'ATS Software',
    'Resume Builder',
    'AI Tools',
    'AI Products',
    'Chatbot Development',
    // Projects
    'HexaCV',
    'HexaBill',
    'HexaStack',
    'HexaStack Solutions',
    'Stress Detection',
    'ML Classification',
    'ATS Resume Builder',
    'Resume Parser',
    'B2B SaaS',
    'POS System',
    'Billing System',
    // Locations
    'Thrissur',
    'Kerala',
    'India',
    'Kochi Developer',
    'Bangalore Developer',
    'Remote Developer India',
    'Indian Developer',
    'Developer in Kerala',
    // Services
    'Freelance Developer',
    'Contract Developer',
    'Hire Developer',
    'Development Services',
    'Software Consulting',
    'Technical Consultant',
    'Startup Developer',
    'Product Development',
    'MVP Development',
    // Industry Terms
    'Portfolio',
    'Developer Portfolio',
    'Software Engineer Portfolio',
    'Personal Website',
    'GitHub Portfolio',
    'Tech Portfolio',
  ],
  ogImage: 'https://surag-portfolio.web.app/preview.png',
  siteUrl: 'https://surag-portfolio.web.app',
  locale: 'en_IN',
  twitterHandle: '@surag_sunil',
};

export const personStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Surag M S',
  url: meta.siteUrl,
  image: meta.ogImage,
  jobTitle: 'AI Engineer and Full-Stack Developer',
  description: meta.description,
  email: `mailto:${contact.email}`,
  telephone: contact.phone,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Thrissur',
    addressRegion: 'Kerala',
    addressCountry: 'IN',
  },
  sameAs: [contact.linkedin, contact.github, contact.youtube, contact.instagram],
  worksFor: {
    '@type': 'Organization',
    name: 'HexaStack Solutions',
    url: contact.companyUrl,
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'University of Calicut',
  },
  knowsAbout: [
    'Artificial Intelligence',
    'Machine Learning',
    'React',
    'Django',
    'ASP.NET Core',
    'TypeScript',
    'Python',
    'PostgreSQL',
    'SaaS Architecture',
  ],
};

export const organizationStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Surag Dev Studio',
  url: meta.siteUrl,
  logo: meta.ogImage,
  sameAs: [contact.linkedin, contact.github, contact.youtube],
};

export const websiteStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: meta.siteName,
  url: meta.siteUrl,
  description: meta.description,
  inLanguage: 'en',
};
