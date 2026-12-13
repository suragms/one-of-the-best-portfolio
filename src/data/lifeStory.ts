/**
 * Structured copy for the About section.
 */

export const aboutOpening: string[] = [
  "I'm Surag M S, an AI Engineer and Full-Stack Developer from Thrissur, Kerala, India.",
  'I am physically disabled: I cannot walk independently or write by hand. I build software with an on-screen keyboard, voice commands and voice assistants, alongside AI development tools such as ChatGPT, Cursor and Claude Code.',
];

export const aboutMyJourney = [
  'Programming became the way I could build, express ideas and solve practical problems. During my BCA (SNGC Nattika, 2019–2023) I moved from curiosity to real software, and I started working professionally in 2022.',
  'Over the following years I trained in Python, worked as a Django developer, and interned in machine learning before joining HexaStack Solutions to ship SaaS and enterprise products.',
];

export const aboutTurningPoint = [
  'My MCA at CCSIT Thalikkulam (University of Calicut, 2023–2025, CGPA 8.39, First Class with Distinction) is where AI and ML became central, alongside React, Django, ASP.NET Core, Docker and CI/CD.',
  'I left with shipped work: production billing platforms, a live AI resume builder, and ML projects built honestly, with their limits stated.',
];

export const aboutWhatIBuild = [
  'Today I build AI-powered applications, multi-tenant SaaS platforms, automation workflows and full-stack products, and I care as much about architecture and correctness as about features.',
  'My accessibility needs shaped how I work: I rely on tooling, automation and clear structure, which makes me deliberate about maintainable code, good documentation and workflows that do not depend on manual effort.',
];

export const aboutBeyondCode = [
  'I am looking for fully remote or work-from-home roles, where outcomes and communication matter most, and I collaborate comfortably across time zones.',
  "I'm also designing the AI Accessibility Super App, an accessibility-first product informed by my own daily experience with assistive technology.",
];

export interface FactCard {
  emoji: string;
  title: string;
  value: string;
}

export const aboutFactCards: FactCard[] = [
  { emoji: 'AI', title: 'Primary focus', value: 'Applied AI, backend and full-stack engineering' },
  { emoji: 'IN', title: 'Location', value: 'Thrissur, Kerala, India' },
  { emoji: 'MCA', title: 'Education', value: 'MCA, CGPA 8.39, First Class with Distinction' },
  { emoji: 'XP', title: 'Experience', value: '3+ years hands-on development' },
  { emoji: 'WFH', title: 'Work preference', value: 'Fully remote / work from home' },
  { emoji: 'A11Y', title: 'Workflow', value: 'Voice, on-screen keyboard and AI tools' },
];

export const learningJourney = [
  { phase: 'Learn', description: 'Study documentation, patterns and trade-offs' },
  { phase: 'Build', description: 'Apply it in real projects' },
  { phase: 'Test', description: 'Validate, measure and find weaknesses' },
  { phase: 'Improve', description: 'Refine architecture, performance and UX' },
  { phase: 'Ship', description: 'Deploy, gather feedback, iterate' },
];
