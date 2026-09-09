import { motion } from 'framer-motion';
import { experience } from '../data/experience';

const ExperienceSection = () => (
  <section id="experience" className="relative overflow-hidden bg-portfolio-card/50 py-16 md:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        className="mb-12 text-center md:mb-16"
      >
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-portfolio-primary">Experience</p>
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
          Work <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">timeline</span>
        </h2>
      </motion.div>

      <div className="relative mx-auto max-w-3xl">
        <div className="absolute bottom-0 left-5 top-0 w-px bg-white/10" />
        <div className="space-y-10">
          {experience.map((entry, index) => (
            <motion.div
              key={entry.company + entry.period}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="relative pl-14"
            >
              <div className="absolute left-0 top-1.5 h-3 w-3 rounded-full border-4 border-portfolio-dark bg-portfolio-primary" />
              <div className="rounded-2xl border border-white/10 bg-portfolio-dark p-6">
                <div className="mb-1 text-xs font-bold uppercase tracking-wider text-portfolio-primary">{entry.period}</div>
                <h3 className="font-display text-lg font-bold text-white">{entry.title}</h3>
                <p className="font-medium text-slate-400">
                  {entry.company} | {entry.location}
                </p>
                <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-slate-300">
                  {entry.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-2">
                  {entry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default ExperienceSection;
