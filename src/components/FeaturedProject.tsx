import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

interface FeaturedProjectProps {
  id: string;
  title: string;
  description: string;
  logoUrl?: string;
  icon?: string;
  techStack: string[];
  liveUrl?: string;
  measurableImpact?: string;
  isLiveProduct?: boolean;
}

export function FeaturedProject({
  id,
  title,
  description,
  logoUrl,
  icon,
  techStack,
  liveUrl,
  measurableImpact,
  isLiveProduct,
}: FeaturedProjectProps) {
  return (
    <motion.div
      className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/70 group"
      whileHover={{ scale: 1.005 }}
      transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className="grid lg:grid-cols-2 gap-0">
        {/* Image Side */}
        <div className="relative h-64 lg:h-auto overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-slate-900/50 to-cyan-600/20" />

          <div className="relative w-full h-full flex items-center justify-center p-12">
            {logoUrl ? (
              <motion.img
                src={logoUrl}
                alt={title}
                className="max-w-full max-h-full object-contain transition-transform duration-700 group-hover:scale-105"
              />
            ) : icon ? (
              <span className="text-8xl">{icon}</span>
            ) : (
              <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center">
                <span className="text-4xl font-bold text-white/20">{title.charAt(0)}</span>
              </div>
            )}
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent lg:bg-gradient-to-r" /

          {isLiveProduct && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute top-6 left-6 flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/20 border border-green-500/30 backdrop-blur-sm"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs font-semibold text-green-300 uppercase tracking-wider">Live</span>
            </motion.div>
          )}

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" /
        </div>

        {/* Content Side */}
        <div className="p-8 lg:p-12 flex flex-col justify-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400 mb-4"
          >
            Featured Project
          </motion.p>

          <motion.h3
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl font-bold text-white mb-4"
          >
            {title}
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 leading-relaxed mb-6"
          >
            {description}
          </motion.p>

          {measurableImpact && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mb-6 p-4 rounded-xl bg-white/5 border border-white/10"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Impact</p>
              <p className="text-white font-medium">{measurableImpact}</p>
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap gap-2 mb-8"
          >
            {techStack.slice(0, 5).map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + index * 0.05 }}
                className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-slate-300 border border-white/10 hover:border-blue-500/30 hover:bg-blue-500/10 transition-colors duration-300"
              >
                {tech}
              </motion.span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap gap-4"
          >
            {liveUrl && (
              <motion.a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-500 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/30"
              >
                View Live
                <ExternalLink size={16} />
              </motion.a>
            )}
            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              <Link
                to={`/projects/${id}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/10 text-white font-medium hover:bg-white/5 transition-colors duration-300"
              >
                Case Study
                <ArrowUpRight size={16} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
