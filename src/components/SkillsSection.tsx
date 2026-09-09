import { motion } from 'framer-motion';
import { skillCategories } from '../data/skills';
import SkillBar from './SkillBar';

const SkillsSection = () => (
  <section id="skills" className="relative overflow-hidden bg-portfolio-dark py-16 md:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        className="mb-12 text-center md:mb-16"
      >
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-portfolio-primary">Skills</p>
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
          Proficiency by <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">domain</span>
        </h2>
      </motion.div>
      <div className="mx-auto max-w-3xl space-y-8">
        {skillCategories.map((category, index) => (
          <motion.div
            key={category.label}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
          >
            <SkillBar
              label={`${category.label} - ${category.percentage}%`}
              percentage={category.percentage}
              items={category.items}
            />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;
