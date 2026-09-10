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
  { name: 'Skills', href: '/', anchor: 'skills' },
  { name: 'Projects', href: '/', anchor: 'projects' },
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
  eyebrow: 'Applied AI Engineer',
  headline: 'I build intelligent software for real-world problems.',
  subhead:
    'Applied AI Engineer and Full-Stack Developer building AI-powered applications, automation systems, intelligent products, and scalable web/mobile experiences.',
  ctaPrimary: { label: 'Explore My Work', href: '/projects' },
  ctaSecondary: { label: 'Download Resume', href: '/Resume Surag M S.pdf' },
  ctaContact: { label: "Let's Connect", href: '/contact' },
  cover: '/hero-cover.webp',
  coverAlt:
    'Surag M S working on his laptop — Applied AI Engineer and Full-Stack Developer',
  floatingLabels: ['AI', 'AUTOMATION', 'PYTHON', 'FULL STACK', 'RAG', 'ANDROID'],
};

export const github = {
  url: 'https://github.com/suragms',
  blurb: 'Open-source experiments, AI projects, and production-ready systems across multiple technology stacks.',
};

export const executiveSummary = [
  'Surag M S is an Applied AI Engineer and Software Engineer based in Kerala, India.',
  'He builds AI-powered applications, automation systems, full-stack products, and intelligent digital experiences.',
  'His work spans applied AI, backend engineering, frontend development, mobile applications, and data-driven systems.',
  'His engineering focus is practical delivery: systems that solve real problems, stay maintainable, and deliver measurable outcomes.',
  'He is open to AI engineering, software engineering, and full-stack product opportunities.',
];

export const meta = {
  siteName: 'Surag M S',
  title: 'Surag M S | Applied AI Engineer • Software Engineer • Full-Stack Developer',
  description:
    'Surag M S is an Applied AI Engineer and Software Engineer building AI-powered applications, automation systems, full-stack products, and intelligent digital experiences.',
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
    'Project-Foresight',
    'Hexabil Enterprises',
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
  jobTitle: 'Applied AI Engineer | Software Engineer | Full-Stack Developer',
  description: meta.description,
  email: `mailto:${contact.email}`,
  telephone: contact.phone,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Thrissur',
    addressRegion: 'Kerala',
    addressCountry: 'IN',
  },
  sameAs: [contact.linkedin, contact.github, contact.youtube],
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'University of Calicut',
  },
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
