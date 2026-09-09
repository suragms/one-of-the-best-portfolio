import type { ReactNode } from 'react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowUpRight, ExternalLink, Github, Sparkles,
  FileText, Database, BrainCircuit, Store, LayoutDashboard,
  FlaskConical, Cloud, ArrowRightLeft, DollarSign, Smartphone,
  Bot, Gamepad2, Globe, Clock 
} from 'lucide-react';
import Cover3D from './Cover3D';

export interface ProjectCardProps {
  title: string;
  description: string;
  image?: string;
  logoUrl?: string;
  icon?: ReactNode;
  technologies: string[];
  liveUrl?: string;
  sourceUrl?: string;
  problemStatement?: string;
  architectureOverview?: string;
  keyDecisions?: string[];
  challengesSolved?: string[];
  measurableImpact?: string;
  screenshotPlaceholder?: string;
  variant?: 'light' | 'dark';
  isLiveProduct?: boolean;
  isPlanned?: boolean;
  clientBadge?: string;
  headlineMetric?: string;
  actionText?: string;
}

const isExternalUrl = (value?: string) => Boolean(value && value !== 'coming-soon');

const iconMap: Record<string, ReactNode> = {
  CV: <FileText className="h-10 w-10 text-blue-400" />,
  ERP: <Database className="h-10 w-10 text-blue-400" />,
  ML: <BrainCircuit className="h-10 w-10 text-blue-400" />,
  POS: <Store className="h-10 w-10 text-blue-400" />,
  OPS: <LayoutDashboard className="h-10 w-10 text-blue-400" />,
  LAB: <FlaskConical className="h-10 w-10 text-blue-400" />,
  SaaS: <Cloud className="h-10 w-10 text-blue-400" />,
  MIG: <ArrowRightLeft className="h-10 w-10 text-blue-400" />,
  FIN: <DollarSign className="h-10 w-10 text-blue-400" />,
  APP: <Smartphone className="h-10 w-10 text-blue-400" />,
  AI: <Bot className="h-10 w-10 text-blue-400" />,
  FUN: <Gamepad2 className="h-10 w-10 text-blue-400" />,
  GAME: <Gamepad2 className="h-10 w-10 text-blue-400" />,
  WEB: <Globe className="h-10 w-10 text-blue-400" />,
  TIME: <Clock className="h-10 w-10 text-blue-400" />,
};

const IconDisplay = ({ icon, title }: { icon?: ReactNode; title: string }) => {
  if (icon) {
    if (typeof icon === 'string') {
      const mappedIcon = iconMap[icon];
      return (
        <div className={`flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br from-slate-800 to-slate-900 shadow-lg ${!mappedIcon ? 'text-center font-display text-2xl font-bold uppercase tracking-wider text-white' : ''}`}>
          {mappedIcon ? mappedIcon : icon}
        </div>
      );
    }
    return <div className="relative z-10 text-5xl">{icon}</div>;
  }
  return (
    <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20">
      <Sparkles className="h-8 w-8 text-blue-400" />
    </div>
  );
};

const ProjectCard = ({
  title,
  description,
  image,
  logoUrl,
  icon,
  technologies,
  liveUrl,
  sourceUrl,
  problemStatement,
  architectureOverview,
  measurableImpact,
  isLiveProduct,
  isPlanned,
  clientBadge,
  headlineMetric,
  actionText,
  variant = 'dark',
}: ProjectCardProps) => {
  const isDark = variant === 'dark';
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <Cover3D maxTilt={6} hoverScale={1.01}>
      <article
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-500 ${
          isDark
            ? 'border-slate-800 bg-slate-900/50 hover:border-slate-600 hover:bg-slate-800/50'
            : 'border-slate-200 bg-white hover:border-slate-300'
        }`}
      >
        {/* Spotlight effect */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: isHovered
              ? `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(59,130,246,0.15), transparent 40%)`
              : 'none',
          }}
        />

        {/* Image container */}
        <div className="relative aspect-video overflow-hidden bg-slate-950">
          {/* Animated gradient background */}
          <div
            className="absolute inset-0 opacity-50 transition-opacity duration-500 group-hover:opacity-70"
            style={{
              background:
                'radial-gradient(circle at top left, rgba(59,130,246,0.2), transparent 50%), radial-gradient(circle at bottom right, rgba(139,92,246,0.15), transparent 50%)',
            }}
          />

          {/* Content */}
          <div className="relative flex h-full w-full items-center justify-center p-8">
            {logoUrl ? (
              <motion.img
                src={logoUrl}
                alt={title}
                className="max-h-20 w-auto object-contain transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
            ) : image ? (
              <img
                src={`https://images.unsplash.com/${image}`}
                alt={title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
            ) : (
              <IconDisplay icon={icon} title={title} />
            )}
          </div>

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />

          {/* Badges */}
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            {isLiveProduct && (
              <span className="flex items-center gap-1.5 rounded-full bg-green-500/20 px-3 py-1 text-xs font-medium text-green-400 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-400" />
                Live
              </span>
            )}
            {isPlanned && (
              <span className="rounded-full bg-amber-500/20 px-3 py-1 text-xs font-medium text-amber-400 backdrop-blur-sm">
                Planned
              </span>
            )}
            {clientBadge && (
              <span className="rounded-full bg-blue-500/20 px-3 py-1 text-xs font-medium text-blue-400 backdrop-blur-sm">
                {clientBadge}
              </span>
            )}
          </div>

          {/* Hover overlay with actions */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 flex items-center justify-center gap-4 bg-slate-900/70 backdrop-blur-sm"
          >
            {isExternalUrl(liveUrl) && (
              <motion.a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-slate-900 shadow-lg transition-shadow hover:shadow-xl"
              >
                <ExternalLink className="h-5 w-5" />
              </motion.a>
            )}
            {sourceUrl && (
              <motion.a
                href={sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm"
              >
                <Github className="h-5 w-5" />
              </motion.a>
            )}
          </motion.div>
        </div>

        {/* Content */}
        <div className={`relative flex flex-1 flex-col p-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>
          {/* Title and arrow */}
          <div className="mb-3 flex items-start justify-between">
            <h3
              className={`font-display text-xl font-bold transition-colors duration-300 group-hover:text-blue-400 ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}
            >
              {title}
            </h3>
            <ArrowUpRight
              className={`h-5 w-5 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-400 ${
                isDark ? 'text-slate-500' : 'text-slate-400'
              }`}
            />
          </div>

          {/* Description */}
          <p className={`mb-4 line-clamp-2 text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            {description}
          </p>

          {/* Case study highlights */}
          {(problemStatement || architectureOverview || measurableImpact) && (
            <div className={`mb-4 space-y-2 border-t pt-4 ${isDark ? 'border-slate-800' : 'border-slate-100'}`}>
              {problemStatement && (
                <p className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>
                  <span className="font-semibold">Challenge:</span>{' '}
                  <span className={isDark ? 'text-slate-400' : 'text-slate-600'}>{problemStatement.slice(0, 80)}...</span>
                </p>
              )}
              {measurableImpact && (
                <p className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>
                  <span className="font-semibold text-green-400">Impact:</span>{' '}
                  <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>{measurableImpact}</span>
                </p>
              )}
            </div>
          )}

          {/* Headline metric */}
          {headlineMetric && (
            <div
              className={`mb-4 flex items-center gap-2 rounded-lg px-3 py-2 ${
                isDark ? 'bg-slate-800/50' : 'bg-slate-50'
              }`}
            >
              <div className="h-2 w-2 rounded-full bg-blue-400" />
              <span className={`text-sm font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                {headlineMetric}
              </span>
            </div>
          )}

          {/* Tech stack */}
          <div className="mt-auto flex flex-wrap gap-2">
            {technologies.slice(0, 4).map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  isDark
                    ? 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-300'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {tech}
              </motion.span>
            ))}
            {technologies.length > 4 && (
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  isDark ? 'bg-slate-800 text-slate-500' : 'bg-slate-100 text-slate-500'
                }`}
              >
                +{technologies.length - 4}
              </span>
            )}
          </div>

          {/* Action buttons */}
          <div className={`mt-5 flex gap-3 border-t pt-5 ${isDark ? 'border-slate-800' : 'border-slate-100'}`}>
            {isExternalUrl(liveUrl) ? (
              <motion.a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/25"
              >
                {actionText || 'View Project'}
                <ExternalLink className="h-4 w-4" />
              </motion.a>
            ) : (
              <span
                className={`inline-flex flex-1 items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold ${
                  isDark ? 'bg-slate-800 text-slate-500' : 'bg-slate-100 text-slate-500'
                }`}
              >
                Coming soon
              </span>
            )}
          </div>
        </div>
      </article>
    </Cover3D>
  );
};

export default ProjectCard;
