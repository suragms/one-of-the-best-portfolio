/**
 * Skills grouped by area. Deliberately no percentage bars: groups and the AI-lab notes
 * communicate breadth without inventing numbers.
 */

export interface SkillGroup {
  category: string;
  description: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Programming',
    description: 'Languages I write production code in.',
    skills: ['Python', 'JavaScript', 'TypeScript', 'C#', 'SQL'],
  },
  {
    category: 'Backend',
    description: 'APIs, services and server-side architecture.',
    skills: ['Django', 'Django REST Framework', 'FastAPI', 'ASP.NET Core', 'Node.js', 'Express'],
  },
  {
    category: 'Frontend',
    description: 'Accessible, responsive interfaces.',
    skills: ['React', 'Vite', 'Tailwind CSS', 'HTML5', 'CSS3'],
  },
  {
    category: 'AI & ML',
    description: 'Applied machine learning and LLM integration.',
    skills: ['Scikit-learn', 'TensorFlow', 'Keras', 'NLP', 'Rasa', 'Gemini API', 'Groq API', 'LLMs', 'RAG'],
  },
  {
    category: 'Databases',
    description: 'Relational and document stores.',
    skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'SQLite', 'Firebase'],
  },
  {
    category: 'DevOps & Deployment',
    description: 'Shipping and running software.',
    skills: ['Docker', 'GitHub Actions', 'CI/CD', 'Render', 'Vercel', 'Firebase Hosting', 'Netlify'],
  },
  {
    category: 'Tools & AI-assisted workflow',
    description: 'The toolchain behind my daily development.',
    skills: ['Git', 'GitHub', 'Postman', 'Cursor', 'Claude Code', 'ChatGPT'],
  },
];

export const aiLabAreas = [
  {
    title: 'Generative AI & LLM apps',
    description: 'Gemini and Groq integrations, provider fallback chains and server-side proxies so API keys never reach the browser (HexaCV, Onam Connect, Dynamic AI Chatbot).',
    technologies: ['Gemini API', 'Groq API', 'Prompt design'],
  },
  {
    title: 'RAG & agents',
    description: 'Semantic memory with pgvector and LangGraph-orchestrated agents that attach provenance to every insight (Personalized AI Agent).',
    technologies: ['pgvector', 'LangGraph', 'Embeddings'],
  },
  {
    title: 'NLP & conversational AI',
    description: 'Intent classification, entity recognition, sentiment analysis and Rasa dialogue systems.',
    technologies: ['NLTK', 'spaCy', 'Rasa'],
  },
  {
    title: 'Machine learning',
    description: 'Forecasting, calibrated classification and honest evaluation: backtests, class-imbalance handling and leakage-safe features.',
    technologies: ['Scikit-learn', 'TensorFlow', 'Keras'],
  },
  {
    title: 'AI automation',
    description: 'Make.com workflows that connect Google Sheets, an LLM and LinkedIn for automated content publishing.',
    technologies: ['Make.com', 'Webhooks', 'API integration'],
  },
  {
    title: 'Computer vision',
    description: 'Face verification with liveness checks, hand-gesture recognition and real-time webcam pipelines.',
    technologies: ['OpenCV', 'DeepFace', 'MediaPipe'],
  },
];
