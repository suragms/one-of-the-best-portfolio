import { motion } from 'framer-motion';
import { getFeaturedClientProjects } from '../data/projects';
import { ExternalLink } from 'lucide-react';

const ClientProjectsSection = () => {
  const projects = getFeaturedClientProjects();

  return (
    <section id="client-projects" className="py-16 md:py-24 bg-portfolio-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-portfolio-primary/20 text-portfolio-primary text-xs font-bold uppercase tracking-wider mb-4">
            Client Work
          </span>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-portfolio-primary mb-3">Featured clients</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
            Enterprise & <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">B2B</span> delivery
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.a
              key={p.id}
              href={p.liveUrl && p.liveUrl !== 'coming-soon' ? p.liveUrl : p.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="block p-6 rounded-2xl bg-portfolio-card border border-white/10 hover:border-portfolio-primary/50 transition-all text-left group"
            >
              {p.clientBadge && (
                <span className="inline-block px-2.5 py-1 rounded-lg bg-portfolio-primary/20 text-portfolio-primary text-xs font-bold uppercase tracking-wider mb-3">
                  {p.clientBadge}
                </span>
              )}
              <h3 className="font-display text-lg font-bold text-white mb-1 group-hover:text-portfolio-primary transition-colors">
                {p.title}
              </h3>
              {p.headlineMetric && (
                <p className="text-sm font-semibold text-portfolio-primary mb-2">{p.headlineMetric}</p>
              )}
              <p className="text-sm text-slate-400 leading-relaxed mb-4">{p.description}</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {p.techStack.slice(0, 4).map((t) => (
                  <span key={t} className="px-2 py-0.5 rounded bg-white/5 text-xs text-slate-400 border border-white/10">
                    {t}
                  </span>
                ))}
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-portfolio-primary">
                View project <ExternalLink size={12} />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientProjectsSection;
