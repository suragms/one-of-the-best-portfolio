import type { ReactNode } from 'react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight, ExternalLink, Github,
  FileText, Database, BrainCircuit, Store, LayoutDashboard,
  FlaskConical, Cloud, ArrowRightLeft, DollarSign, Smartphone,
  Bot, Gamepad2, Globe, Clock, Newspaper, Compass, Box, Hexagon, Instagram,
} from 'lucide-react';

export interface ProjectCardProps {
  title: string;
  slug?: string;
  description: string;
  image?: string;
  logoUrl?: string;
  icon?: ReactNode;
  technologies: string[];
  liveUrl?: string;
  sourceUrl?: string;
  variant?: 'light' | 'dark';
  isLiveProduct?: boolean;
  isPlanned?: boolean;
  clientBadge?: string;
  headlineMetric?: string;
  actionText?: string;
}

const iconMap: Record<string, ReactNode> = {
  CV: <FileText className="h-9 w-9 text-blue-400" />,
  ERP: <Database className="h-9 w-9 text-blue-400" />,
  ML: <BrainCircuit className="h-9 w-9 text-blue-400" />,
  POS: <Store className="h-9 w-9 text-blue-400" />,
  OPS: <LayoutDashboard className="h-9 w-9 text-blue-400" />,
  LAB: <FlaskConical className="h-9 w-9 text-blue-400" />,
  SaaS: <Cloud className="h-9 w-9 text-blue-400" />,
  MIG: <ArrowRightLeft className="h-9 w-9 text-blue-400" />,
  FIN: <DollarSign className="h-9 w-9 text-blue-400" />,
  APP: <Smartphone className="h-9 w-9 text-blue-400" />,
  AI: <Bot className="h-9 w-9 text-blue-400" />,
  FUN: <Gamepad2 className="h-9 w-9 text-blue-400" />,
  GAME: <Gamepad2 className="h-9 w-9 text-blue-400" />,
  WEB: <Globe className="h-9 w-9 text-blue-400" />,
  TIME: <Clock className="h-9 w-9 text-blue-400" />,
  NEWS: <Newspaper className="h-9 w-9 text-blue-400" />,
  FORESIGHT: <Compass className="h-9 w-9 text-blue-400" />,
  VERSE: <Box className="h-9 w-9 text-blue-400" />,
  HEXA: <Hexagon className="h-9 w-9 text-blue-400" />,
};

const IconDisplay = ({ icon }: { icon?: ReactNode; title: string }) => {
  if (icon) {
    if (typeof icon === 'string') {
      const mapped = iconMap[icon];
      return (
        <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-slate-800 to-slate-900">
          {mapped ?? <span className="text-sm font-bold uppercase text-white">{icon}</span>}
        </div>
      );
    }
    return <div className="text-4xl">{icon}</div>;
  }
  return null;
};

const ProjectCard = ({
  title,
  slug,
  description,
  image,
  logoUrl,
  icon,
  technologies,
  liveUrl,
  sourceUrl,
  isLiveProduct,
  isPlanned,
  clientBadge,
  headlineMetric,
  actionText,
  variant = 'dark',
}: ProjectCardProps) => {
  const isDark = variant === 'dark';
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const caseStudyHref = slug ? `/projects/${slug}` : undefined;

  return (
    <article
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      className={`group relative flex h-full flex-col overflow-hidden rounded-xl border transition-all duration-300 ${
        isDark
          ? 'border-slate-800/60 bg-slate-900/40 hover:border-slate-600/80 hover:bg-slate-800/50'
          : 'border-slate-200 bg-white hover:border-slate-300'
      }`}
    >
      {/* Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: isHovered
            ? `radial-gradient(500px circle at ${mousePos.x}px ${mousePos.y}px, rgba(59,130,246,0.08), transparent 40%)`
            : 'none',
        }}
      />

      {/* Image / Icon area */}
      <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-slate-900 to-slate-950">
        {/* Subtle gradient */}
        <div
          className="absolute inset-0 opacity-40 transition-opacity duration-500 group-hover:opacity-60"
          style={{
            background:
              'radial-gradient(circle at 30% 30%, rgba(59,130,246,0.15), transparent 50%), radial-gradient(circle at 70% 70%, rgba(139,92,246,0.1), transparent 50%)',
          }}
        />

        <div className="relative flex h-full w-full items-center justify-center p-8">
          {logoUrl ? (
            <img
              src={logoUrl}
              alt={title}
              className="max-h-16 w-auto object-contain transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          ) : image ? (
            <img
              src={image}
              alt={title}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <IconDisplay icon={icon} title={title} />
          )}
        </div>

        {/* Gradient fade */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />

        {/* Badges */}
        {(isLiveProduct || isPlanned || clientBadge) && (
          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            {isLiveProduct && (
              <span className="inline-flex items-center gap-1 rounded-full bg-green-500/15 px-2.5 py-1 text-[11px] font-medium text-green-400 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
                Live
              </span>
            )}
            {isPlanned && (
              <span className="rounded-full bg-amber-500/15 px-2.5 py-1 text-[11px] font-medium text-amber-400 backdrop-blur-sm">
                Planned
              </span>
            )}
            {clientBadge && (
              <span className="rounded-full bg-blue-500/15 px-2.5 py-1 text-[11px] font-medium text-blue-400 backdrop-blur-sm">
                {clientBadge}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Content */}
      <div className={`relative z-10 flex flex-1 flex-col p-5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
        {/* Title row */}
        <div className="flex items-start justify-between gap-3">
          <h3 className={`font-display text-lg font-bold leading-snug ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {title}
          </h3>
          <ArrowUpRight
            className={`mt-0.5 h-4 w-4 shrink-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-400 ${
              isDark ? 'text-slate-600' : 'text-slate-400'
            }`}
          />
        </div>

        {/* Description */}
        <p className={`mt-2 line-clamp-2 text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
          {description}
        </p>

        {/* Headline metric */}
        {headlineMetric && (
          <div className={`mt-3 inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium ${
            isDark ? 'bg-slate-800/60 text-slate-300' : 'bg-slate-100 text-slate-700'
          }`}>
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
            {headlineMetric}
          </div>
        )}

        {/* Tech tags */}
        <div className="mt-auto pt-4">
          <div className="flex flex-wrap gap-1.5">
            {technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${
                  isDark ? 'bg-slate-800/80 text-slate-400' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {tech}
              </span>
            ))}
            {technologies.length > 4 && (
              <span className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${
                isDark ? 'text-slate-600' : 'text-slate-400'
              }`}>
                +{technologies.length - 4}
              </span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 pt-4 mt-3 border-t border-slate-800/40">
          {caseStudyHref && (
            <Link
              to={caseStudyHref}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-blue-500 hover:shadow-md hover:shadow-blue-500/20"
            >
              {actionText || 'Case Study'}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
          {liveUrl && liveUrl !== 'coming-soon' && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-all ${
                isDark
                  ? 'border-slate-700 text-slate-400 hover:border-slate-500 hover:text-white'
                  : 'border-slate-200 text-slate-600 hover:border-slate-400 hover:text-slate-900'
              }`}
            >
              Live <ExternalLink className="h-3 w-3" />
            </a>
          )}
          {sourceUrl && (
            <a
              href={sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={sourceUrl.includes('instagram.com') ? 'Contact about this project on Instagram' : `${title} source code`}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-all ${
                isDark
                  ? 'border-slate-700 text-slate-400 hover:border-slate-500 hover:text-white'
                  : 'border-slate-200 text-slate-600 hover:border-slate-400 hover:text-slate-900'
              }`}
            >
              {sourceUrl.includes('instagram.com') ? (
                <>
                  <Instagram className="h-3 w-3" />
                  Contact
                </>
              ) : (
                <>
                  <Github className="h-3 w-3" />
                  Code
                </>
              )}
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
