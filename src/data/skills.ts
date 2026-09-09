/**
 * Skills with proficiency percentages for SkillBar components.
 */

export interface SkillCategory {
  label: string;
  percentage: number;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    label: 'Frontend',
    percentage: 90,
    items: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vite', 'Shadcn/UI'],
  },
  {
    label: 'Backend Python',
    percentage: 88,
    items: ['Django', 'Flask', 'DRF'],
  },
  {
    label: 'Backend .NET',
    percentage: 75,
    items: ['ASP.NET Core 9', 'EF Core', 'C#'],
  },
  {
    label: 'Backend JS',
    percentage: 80,
    items: ['Node.js', 'Express.js'],
  },
  {
    label: 'AI/ML',
    percentage: 82,
    items: ['scikit-learn', 'TensorFlow', 'Rasa NLU', 'Gemini', 'Groq'],
  },
  {
    label: 'Databases',
    percentage: 85,
    items: ['PostgreSQL', 'MongoDB', 'Firebase', 'Supabase', 'Redis'],
  },
  {
    label: 'DevOps',
    percentage: 70,
    items: ['Docker', 'GitHub Actions', 'Render', 'Vercel', 'Netlify'],
  },
];
