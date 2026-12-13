/**
 * Site-wide copy and config: navigation, hero, contact, expertise, and metadata.
 */

export interface NavItem {
  name: string;
  href: string;
  anchor?: string;
}

export const navItems: NavItem[] = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Projects', href: '/projects' },
  { name: 'Experience', href: '/', anchor: 'experience' },
  { name: 'Skills', href: '/', anchor: 'skills' },
  { name: 'Contact', href: '/contact' },
];

export const contact = {
  email: 'officialsurag@gmail.com',
  phone: '+91 9400974150',
  whatsapp: 'https://wa.me/919400974150',
  linkedin: 'https://linkedin.com/in/suragsunil',
  github: 'https://github.com/suragms',
  youtube: 'https://youtube.com/@suragdevstudio',
  portfolioUrl: 'https://surag-portfolio.web.app',
  location: 'Thrissur, Kerala, India',
};

export const hero = {
  name: 'Surag M S',
  eyebrow: 'AI Engineer · Full-Stack Developer',
  headline: 'Building Intelligent Software. Engineering the Future with AI.',
  subhead:
    'AI Engineer and Full-Stack Developer with 3+ years of experience building AI-powered applications, SaaS platforms, automation systems and enterprise software, from Django and ASP.NET Core back ends to React front ends and LLM integrations.',
  ctaPrimary: { label: 'Explore Projects', href: '/projects' },
  ctaSecondary: { label: 'Download Resume', href: '/Resume Surag M S.pdf' },
  ctaContact: { label: "Let's Connect", href: '/contact' },
  cover: '/hero-cover.webp',
  coverAlt:
    'Surag M S, AI Engineer and Full-Stack Developer, working on a laptop',
  floatingLabels: ['AI', 'LLM', 'PYTHON', 'DJANGO', '.NET', 'REACT'],
};

export const github = {
  url: 'https://github.com/suragms',
  blurb: 'Open-source experiments, AI projects, and production-ready systems across multiple technology stacks.',
};

export const executiveSummary = [
  'AI Engineer and Full-Stack Developer based in Thrissur, Kerala, India, with 3+ years of hands-on development experience.',
  'Builds AI-powered applications, SaaS platforms, automation systems and enterprise software, combining AI engineering, backend engineering and full-stack product development.',
  'Core stack: Python, Django, FastAPI, ASP.NET Core, React, TypeScript, PostgreSQL, Gemini and Groq APIs, Docker and CI/CD.',
  'Practical delivery focus: systems that solve real problems, stay maintainable, and are honest about what they do and do not do.',
  'Open to fully remote AI engineering, backend and full-stack roles with international teams, startups and enterprises.',
];

export const meta = {
  siteName: 'Surag M S',
  title: 'Surag M S | AI Engineer & Full-Stack Developer (Python, Django, React, .NET)',
  description:
    'Surag M S is an AI Engineer and Full-Stack Developer in Kerala, India, building AI-powered applications, SaaS platforms and automation systems with Python, Django, ASP.NET Core, React and LLM APIs. Open to remote roles.',
  keywords: [
    // Personal Branding
    'Surag M S',
    'Surag MS',
    'Surag Sunil',
    // Primary Roles
    'Applied AI Engineer',
    'AI Engineer',
    'AI Engineer India',
    'AI Engineer Kerala',
    'Python Django Developer',
    'Full Stack Developer Kerala',
    'Backend Software Engineer',
    'Generative AI Developer',
    'Remote AI Engineer India',
    'Software Engineer',
    'Full Stack Developer',
    'Full-Stack Developer',
    'AI Automation Developer',
    'Machine Learning Developer',
    'NLP Developer',
    // Secondary Roles
    'Python Developer',
    'React Developer',
    'Django Developer',
    'Android Developer',
    'Kotlin Developer',
    // Core Technologies
    'React',
    'TypeScript',
    'Python',
    'Django',
    'ASP.NET Core',
    'Kotlin',
    'Jetpack Compose',
    'Node.js',
    'PostgreSQL',
    'Firebase',
    'Vercel',
    // AI & ML
    'Artificial Intelligence',
    'Machine Learning',
    'Generative AI',
    'LLM',
    'Large Language Models',
    'RAG',
    'AI Agents',
    'NLP',
    'Natural Language Processing',
    'Prompt Engineering',
    'AI Automation',
    // Projects
    'Trendora',
    'FORESIGHT',
    'HexaBill',
    'HexaCV',
    'Stress Detection',
    // Locations
    'Thrissur',
    'Kerala',
    'India',
    // Services
    'Hire AI Developer',
    'Hire Full Stack Developer',
    'Software Consulting',
    'Product Development',
    // Portfolio
    'Developer Portfolio',
    'AI Developer Portfolio',
    'Surag Dev Studio',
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
  jobTitle: 'AI Engineer | Full-Stack Developer',
  description: meta.description,
  email: `mailto:${contact.email}`,
  telephone: contact.phone,
  worksFor: { '@type': 'Organization', name: 'HexaStack Solutions' },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Thrissur',
    addressRegion: 'Kerala',
    addressCountry: 'IN',
  },
  sameAs: [contact.linkedin, contact.github],
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'University of Calicut',
  },
  knowsLanguage: ['en', 'ml'],
  knowsAbout: [
    'Artificial Intelligence',
    'Machine Learning',
    'Generative AI',
    'Large Language Models',
    'React',
    'Python',
    'Django',
    'ASP.NET Core',
    'Kotlin',
    'Jetpack Compose',
    'TypeScript',
    'PostgreSQL',
    'AI Automation',
    'Full-Stack Development',
  ],
};

export const organizationStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Surag Dev Studio',
  url: meta.siteUrl,
  logo: meta.ogImage,
  sameAs: [contact.linkedin, contact.github],
};

export const websiteStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: meta.siteName,
  url: meta.siteUrl,
  description: meta.description,
  inLanguage: 'en',
};
