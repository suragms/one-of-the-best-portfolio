/**
 * Tech stack by category for portfolio Tech Stack section.
 */

export interface TechCategory {
  label: string;
  items: string[];
}

export const techStackCategories: TechCategory[] = [
  {
    label: 'Frontend',
    items: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'HTML5', 'CSS3'],
  },
  {
    label: 'Backend',
    items: ['Python', 'Django', 'ASP.NET Core', 'Node.js', 'FastAPI', 'REST APIs'],
  },
  {
    label: 'AI / ML',
    items: ['Gemini', 'scikit-learn', 'LLM Integration', 'NLP', 'Generative AI', 'Prompt Engineering'],
  },
  {
    label: 'Mobile',
    items: ['Kotlin', 'Jetpack Compose', 'Android', 'MVVM', 'Room', 'DataStore'],
  },
  {
    label: 'Database',
    items: ['PostgreSQL', 'SQLite', 'Firebase', 'Room'],
  },
  {
    label: 'DevOps',
    items: ['Docker', 'Git', 'GitHub Actions', 'Vercel', 'Firebase Hosting', 'Render'],
  },
];
