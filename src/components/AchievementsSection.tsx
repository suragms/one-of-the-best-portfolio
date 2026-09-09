import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const STATS = [
  { value: 22, suffix: '+', label: 'Projects' },
  { value: 50, suffix: 'K+', label: 'Lines of Code' },
  { value: 4, suffix: '', label: 'UAE Clients' },
  { value: 3, suffix: '+', label: 'Years Experience' },
  { value: 2, suffix: '', label: 'Degrees' },
  { value: 6, suffix: '', label: 'Certs' },
];

function AnimatedCount({ value, suffix, inView }: { value: number; suffix: string; inView: boolean }) {
  return (
    <span>
      {inView ? value : 0}{suffix}
    </span>
  );
}

const AchievementsSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="py-16 md:py-24 bg-portfolio-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="text-center p-6 rounded-2xl bg-portfolio-card border border-white/10"
            >
              <div className="font-display text-3xl md:text-4xl font-bold text-white">
                <AnimatedCount value={stat.value} suffix={stat.suffix} inView={inView} />
              </div>
              <div className="text-xs font-medium text-slate-400 uppercase tracking-wider mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
