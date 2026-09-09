/**
 * Skills organized by category for the portfolio.
 */

export interface SkillGroup {
  category: string;
  description: string;
  skills: SkillItem[];
}

export interface SkillItem {
  name: string;
  level?: 'advanced' | 'intermediate' | 'learning';
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'AI & Applied AI',
    description: 'Building intelligent systems with modern AI tools and techniques.',
    skills: [
      { name: 'Generative AI', level: 'intermediate' },
      { name: 'LLM Applications', level: 'intermediate' },
      { name: 'RAG', level: 'learning' },
      { name: 'AI Automation', level: 'intermediate' },
      { name: 'Prompt Engineering', level: 'intermediate' },
      { name: 'AI Agents', level: 'learning' },
      { name: 'NLP', level: 'intermediate' },
      { name: 'Machine Learning', level: 'intermediate' },
      { name: 'Data Science', level: 'intermediate' },
    ],
  },
  {
    category: 'Backend',
    description: 'Server-side engineering and API development.',
    skills: [
      { name: 'Python', level: 'advanced' },
      { name: 'Django', level: 'advanced' },
      { name: 'FastAPI', level: 'intermediate' },
      { name: 'ASP.NET Core', level: 'intermediate' },
      { name: 'Node.js', level: 'intermediate' },
      { name: 'REST APIs', level: 'advanced' },
    ],
  },
  {
    category: 'Frontend',
    description: 'Modern web interfaces and component architecture.',
    skills: [
      { name: 'React', level: 'advanced' },
      { name: 'TypeScript', level: 'advanced' },
      { name: 'JavaScript', level: 'advanced' },
      { name: 'HTML5', level: 'advanced' },
      { name: 'CSS3', level: 'advanced' },
      { name: 'Tailwind CSS', level: 'advanced' },
    ],
  },
  {
    category: 'Mobile',
    description: 'Native Android development with modern tooling.',
    skills: [
      { name: 'Kotlin', level: 'intermediate' },
      { name: 'Jetpack Compose', level: 'intermediate' },
      { name: 'Android', level: 'intermediate' },
      { name: 'MVVM', level: 'intermediate' },
    ],
  },
  {
    category: 'Data & ML',
    description: 'Data processing, storage, and machine learning.',
    skills: [
      { name: 'SQL', level: 'advanced' },
      { name: 'PostgreSQL', level: 'advanced' },
      { name: 'SQLite', level: 'intermediate' },
      { name: 'Room', level: 'intermediate' },
      { name: 'scikit-learn', level: 'intermediate' },
      { name: 'Data Preprocessing', level: 'intermediate' },
    ],
  },
  {
    category: 'Tools & Platforms',
    description: 'Development tooling and deployment infrastructure.',
    skills: [
      { name: 'Git', level: 'advanced' },
      { name: 'GitHub', level: 'advanced' },
      { name: 'VS Code', level: 'advanced' },
      { name: 'Vite', level: 'advanced' },
      { name: 'Firebase', level: 'intermediate' },
      { name: 'Vercel', level: 'intermediate' },
      { name: 'Docker', level: 'intermediate' },
      { name: 'Render', level: 'intermediate' },
    ],
  },
];

export const aiLabAreas = [
  {
    title: 'Generative AI',
    description: 'Building applications that leverage generative AI for content creation, analysis, and intelligent automation.',
    technologies: ['Gemini', 'GPT', 'LLMs'],
  },
  {
    title: 'RAG Systems',
    description: 'Implementing retrieval-augmented generation to ground AI responses in domain-specific knowledge.',
    technologies: ['Vector Search', 'Embeddings', 'LLMs'],
  },
  {
    title: 'AI Agents',
    description: 'Designing autonomous AI systems that can reason, plan, and execute multi-step tasks.',
    technologies: ['LangChain', 'Tool Use', 'Planning'],
  },
  {
    title: 'AI Automation',
    description: 'Creating intelligent automation workflows that reduce manual effort and improve consistency.',
    technologies: ['Workflow Design', 'API Integration', 'Scheduling'],
  },
  {
    title: 'NLP',
    description: 'Processing and understanding natural language for sentiment analysis, classification, and extraction.',
    technologies: ['Text Processing', 'Classification', 'Rasa'],
  },
  {
    title: 'Machine Learning',
    description: 'Building predictive models and classification systems with scikit-learn and evaluation pipelines.',
    technologies: ['Random Forest', 'Model Evaluation', 'Feature Engineering'],
  },
];
