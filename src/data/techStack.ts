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
    items: ['React 19', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    label: 'Backend',
    items: ['Django', 'ASP.NET Core', 'EF Core', 'REST APIs', 'Node.js'],
  },
  {
    label: 'AI / ML',
    items: [
      'Scikit-learn',
      'Random Forest',
      'Data preprocessing',
      'Model evaluation (Accuracy, Precision, Recall, F1)',
      'Rasa',
    ],
  },
  {
    label: 'Database',
    items: ['PostgreSQL', 'SQLite'],
  },
  {
    label: 'DevOps',
    items: ['Docker', 'Render', 'Netlify', 'Vercel', 'CI/CD'],
  },
];
