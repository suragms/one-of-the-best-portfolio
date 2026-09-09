import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';
import { academicRoots, degrees } from '../data/education';

const EducationSection = () => {
  const [rootsOpen, setRootsOpen] = useState(false);

  return (
    <section id="education" className="relative overflow-hidden bg-portfolio-dark py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          className="mb-12 text-center md:mb-16"
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-portfolio-primary">Education</p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Degrees and <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">academic roots</span>
          </h2>
        </motion.div>

        <div className="mx-auto mb-10 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
          {degrees.map((degree, index) => (
            <motion.div
              key={degree.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ delay: index * 0.1 }}
              className="rounded-2xl border border-white/10 bg-portfolio-card p-6"
            >
              <h3 className="font-display text-lg font-bold text-white">{degree.degree}</h3>
              <p className="mt-1 text-sm font-medium text-slate-400">
                {degree.institution}
                {degree.university ? ` | ${degree.university}` : ''}
              </p>
              <p className="mt-2 text-xs font-bold uppercase tracking-wider text-portfolio-primary">{degree.period}</p>
              <p className="mt-2 text-sm text-slate-300">{degree.grade}</p>
              {degree.mainProject ? <p className="mt-2 text-xs text-slate-400">Main: {degree.mainProject}</p> : null}
              <p className="mt-2 text-sm text-slate-400">{degree.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl"
        >
          <Collapsible open={rootsOpen} onOpenChange={setRootsOpen}>
            <CollapsibleTrigger className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-portfolio-card px-5 py-4 font-semibold text-white transition-colors hover:bg-white/5">
              My Academic Roots
              <ChevronDown size={20} className={`transition-transform ${rootsOpen ? 'rotate-180' : ''}`} />
            </CollapsibleTrigger>
            <CollapsibleContent>
              <div className="mt-3 space-y-2">
                {academicRoots.map((root) => (
                  <div key={root.name} className="rounded-xl border border-white/10 bg-portfolio-card/80 px-5 py-3">
                    <div className="font-medium text-white">{root.name}</div>
                    <div className="text-xs uppercase tracking-wider text-portfolio-primary">{root.level}</div>
                    <p className="mt-1 text-sm text-slate-400">{root.description}</p>
                  </div>
                ))}
              </div>
            </CollapsibleContent>
          </Collapsible>
        </motion.div>
      </div>
    </section>
  );
};

export default EducationSection;
