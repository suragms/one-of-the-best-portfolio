import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface SkillBarProps {
  label: string;
  percentage: number;
  items?: string[];
}

const SkillBar = ({ label, percentage, items = [] }: SkillBarProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between items-baseline">
        <span className="font-semibold text-white">{label}</span>
        {items.length > 0 && (
          <span className="text-xs text-slate-400">{items.join(' · ')}</span>
        )}
      </div>
      <div className="h-2 rounded-full bg-portfolio-card overflow-hidden border border-white/10">
        <motion.div
          className="h-full rounded-full bg-portfolio-primary"
          initial={{ width: 0 }}
          animate={{ width: inView ? `${percentage}%` : 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
};

export default SkillBar;
