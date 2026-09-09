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
  'I spent that phase learning far beyond the classroom: React, Django, ASP.NET Core, Docker, CI/CD, Rasa, and applied ML systems.',
  'Graduating with First Class and Distinction was important, but even more important was leaving with real shipped work, live products, and experience building for actual clients.',
];

export const aboutWhatIBuild = [
  'Today I work as an AI Engineer and Full-Stack Developer, building AI workflows, SaaS platforms, dashboards, billing systems, and business tools.',
  'I care about systems that are reliable, understandable, and useful in the day-to-day operations of a team or company.',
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
  { emoji: 'MCA', title: 'Education', value: 'First Class with Distinction' },
  { emoji: 'IND', title: 'Location', value: 'Thrissur, Kerala, India' },
  { emoji: 'AI', title: 'Role', value: 'AI Engineer and Full-Stack Developer' },
  { emoji: 'B2B', title: 'Delivery', value: 'India and Gulf client work' },
  { emoji: 'ML', title: 'Focus', value: 'Applied AI, SaaS, and product systems' },
  { emoji: '22+', title: 'Output', value: '22+ projects delivered and shipped' },
];
