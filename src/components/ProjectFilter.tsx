import { motion } from 'framer-motion';

export type ProjectCategory = 'client' | 'academic' | 'personal' | 'all';

interface ProjectFilterProps {
  categories: { id: ProjectCategory; label: string }[];
  activeCategory: ProjectCategory;
  onCategoryChange: (category: ProjectCategory) => void;
}

export function ProjectFilter({ categories, activeCategory, onCategoryChange }: ProjectFilterProps) {
  return (
    <div className="flex flex-wrap justify-center gap-2 p-1.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onCategoryChange(category.id)}
          className="relative px-5 py-2.5 rounded-xl text-sm font-medium transition-colors duration-300"
        >
          {activeCategory === category.id && (
            <motion.div
              layoutId="activeFilter"
              className="absolute inset-0 bg-blue-600 rounded-xl"
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}
          <span className={`relative z-10 transition-colors duration-300 ${
            activeCategory === category.id ? 'text-white' : 'text-slate-400 hover:text-white'
          }`}>
            {category.label}
          </span>
        </button>
      ))}
    </div>
  );
}
