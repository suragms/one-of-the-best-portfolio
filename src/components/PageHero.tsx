import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';

interface HeroAction {
  href: string;
  label: string;
  variant?: 'primary' | 'secondary';
  external?: boolean;
  download?: boolean;
}

interface HeroStat {
  label: string;
  value: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  stats?: HeroStat[];
  actions?: HeroAction[];
  aside?: ReactNode;
}

const renderAction = (action: HeroAction) => {
  const className =
    action.variant === 'secondary'
      ? 'inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/10'
      : 'inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500';

  const content = (
    <>
      {action.label}
      <ArrowUpRight size={16} />
    </>
  );

  if (action.external || action.download) {
    return (
      <a
        key={action.href + action.label}
        href={action.href}
        className={className}
        target={action.external ? '_blank' : undefined}
        rel={action.external ? 'noopener noreferrer' : undefined}
        download={action.download}
      >
        {content}
      </a>
    );
  }

  return (
    <Link key={action.href + action.label} to={action.href} className={className}>
      {content}
    </Link>
  );
};

const PageHero = ({ eyebrow, title, description, image, stats = [], actions = [], aside }: PageHeroProps) => (
  <section className="relative overflow-hidden border-b border-white/5 bg-slate-950 pt-28 pb-16 sm:pt-32 sm:pb-20">
    <div className="absolute inset-0">
      <img src={image} alt="" aria-hidden="true" className="h-full w-full object-cover opacity-30" />
      <div className="absolute inset-0 bg-slate-950/80" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.18),transparent_32%),radial-gradient(circle_at_bottom_left,rgba(14,165,233,0.12),transparent_30%)]" />
      <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-slate-950 via-slate-950/70 to-transparent" />
    </div>

    <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className={`grid items-end gap-10 ${aside ? 'lg:grid-cols-[minmax(0,1fr)_340px]' : ''}`}>
        <div className="max-w-3xl space-y-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex rounded-full border border-blue-400/25 bg-blue-500/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-200"
          >
            {eyebrow}
          </motion.p>
          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl"
            >
              {title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-2xl text-base font-medium leading-8 text-slate-300 sm:text-lg"
            >
              {description}
            </motion.p>
          </div>

          {actions.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-3"
            >
              {actions.map(renderAction)}
            </motion.div>
          )}

          {stats.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="grid grid-cols-2 gap-4 pt-4 sm:grid-cols-4"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                  <p className="font-display text-2xl font-bold text-white">{stat.value}</p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          )}
        </div>

        {aside ? <div className="lg:justify-self-end">{aside}</div> : null}
      </div>
    </div>
  </section>
);

export default PageHero;
