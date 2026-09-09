/**
 * Structured copy for the About section.
 */

export const aboutOpening: [string, string] = [
  'I was born with a physical disability, but I never allowed that to define the scale of my ambition.',
  'My work is shaped by discipline, patience, and a strong belief that consistency changes outcomes.',
];

export const aboutMyJourney = [
  'I am Surag Sunil from Thrissur, Kerala. From an early age, I learned to approach challenges with focus instead of hesitation.',
  'My school years helped build confidence, structure, and an interest in computers that later became a serious path in software.',
  'During BCA, programming became more than a subject. It became the way I could build, express ideas, and solve practical problems.',
];

export const aboutTurningPoint = [
  'My MCA at CCSIT Thalikullam became the turning point. That is where I moved deeper into Artificial Intelligence, Machine Learning, and production-oriented software engineering.',
  'I spent that phase learning far beyond the classroom: React, Django, ASP.NET Core, Kotlin, Jetpack Compose, Docker, CI/CD, and applied AI systems.',
  'Graduating with First Class and Distinction was important, but even more important was leaving with real shipped work, live products, and experience building for actual clients.',
];

export const aboutWhatIBuild = [
  'Today I work as an Applied AI Engineer and Software Engineer, building AI-powered applications, automation systems, SaaS platforms, mobile apps, and intelligent products.',
  'I learn by building. Every project is an opportunity to experiment with new technologies, improve engineering skills, and ship something useful.',
];

export const aboutBeyondCode = [
  'Outside software, I enjoy travel and photography. Both help me slow down, observe patterns, and keep perspective.',
  'My approach is simple: hard work over excuses, clarity over noise, consistency over shortcuts, and growth over fear.',
];

export interface FactCard {
  emoji: string;
  title: string;
  value: string;
}

export const aboutFactCards: FactCard[] = [
  { emoji: 'AI', title: 'Primary Focus', value: 'Applied AI & Automation' },
  { emoji: 'IND', title: 'Location', value: 'Thrissur, Kerala, India' },
  { emoji: 'MCA', title: 'Education', value: 'First Class with Distinction' },
  { emoji: 'SHIP', title: 'Approach', value: 'Learn → Build → Ship → Repeat' },
  { emoji: 'STACK', title: 'Tech Stack', value: 'AI + Backend + Frontend + Mobile' },
  { emoji: 'OPEN', title: 'Status', value: 'Open to opportunities' },
];

export const learningJourney = [
  { phase: 'Learn', description: 'Explore new technologies, read documentation, study patterns' },
  { phase: 'Build', description: 'Apply knowledge through hands-on projects and experiments' },
  { phase: 'Test', description: 'Validate approaches, measure results, identify improvements' },
  { phase: 'Improve', description: 'Refine architecture, optimize performance, enhance UX' },
  { phase: 'Ship', description: 'Deploy to production, gather feedback, iterate' },
];
