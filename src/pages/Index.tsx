import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight, ArrowUpRight, BrainCircuit, Code2, Github, Sparkles,
  Layers, Smartphone, Bot, Search,
  Rocket, ChevronRight, Mail, Linkedin, Phone, RotateCcw,
} from 'lucide-react';
import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import ProjectCard from '../components/ProjectCard';
import Footer from '../components/Footer';
import Seo from '../components/Seo';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { getFeaturedProjects, searchProjects, projectCategories, type ProjectCategory } from '../data/projects';
import { skillGroups, aiLabAreas } from '../data/skills';
import { contact, github, meta, websiteStructuredData, personStructuredData, organizationStructuredData } from '../data/site';
import { learningJourney } from '../data/lifeStory';

/* ── Reusable animation config ──────────────────────────────────────── */

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

/* ── What I Build data ──────────────────────────────────────────────── */

const whatIBuild = [
  {
    icon: BrainCircuit,
    title: 'AI Applications',
    description: 'LLM-powered apps, RAG systems, intelligent interfaces, and practical AI solutions using modern frameworks.',
    tags: ['Gemini', 'LLMs', 'RAG'],
  },
  {
    icon: Bot,
    title: 'AI Automation',
    description: 'Automation workflows, API integrations, and intelligent task pipelines that reduce manual effort.',
    tags: ['Workflows', 'APIs', 'Pipelines'],
  },
  {
    icon: Layers,
    title: 'Full-Stack Systems',
    description: 'Modern frontend + backend systems with clean APIs, databases, and scalable architecture.',
    tags: ['React', 'Python', '.NET'],
  },
  {
    icon: Smartphone,
    title: 'Mobile Applications',
    description: 'Native Android apps with Kotlin, Jetpack Compose, MVVM architecture, and modern mobile patterns.',
    tags: ['Kotlin', 'Compose', 'MVVM'],
  },
  {
    icon: Code2,
    title: 'Machine Learning',
    description: 'ML classification, NLP, data preprocessing, and data-driven applications with scikit-learn.',
    tags: ['scikit-learn', 'NLP', 'Data'],
  },
];

/* ── Index Page ─────────────────────────────────────────────────────── */

const Index = () => {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedLab, setExpandedLab] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const featuredProjects = getFeaturedProjects();
  const filteredProjects = searchQuery
    ? searchProjects(searchQuery)
    : activeFilter === 'all'
      ? featuredProjects
      : featuredProjects.filter((p) => p.category === activeFilter);

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-blue-500/30 selection:text-white">
      <Seo
        path="/"
        title="Surag M S | Applied AI Engineer • Software Engineer"
        description="Surag M S is an Applied AI Engineer and Software Engineer building AI-powered applications, automation systems, full-stack products, and intelligent digital experiences."
        keywords={[...meta.keywords]}
        jsonLd={[
          websiteStructuredData,
          personStructuredData,
          organizationStructuredData,
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Surag M S — Applied AI Engineer & Software Engineer Portfolio',
            url: meta.siteUrl,
            description: 'Portfolio of Surag M S featuring AI-powered applications, automation systems, full-stack products, and intelligent digital experiences.',
          },
        ]}
      />

      <Navigation />
      <Hero />

      {/* ─── What I Build ─────────────────────────────────────────────── */}
      <section id="expertise" className="relative border-t border-slate-800/50 py-24 lg:py-32" aria-labelledby="build-heading">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div {...fadeUp} className="mb-16 max-w-2xl">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-700/50 bg-slate-800/50 px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider text-slate-300">
              What I Build
            </span>
            <h2 id="build-heading" className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Engineering intelligent systems.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              From AI-powered applications to full-stack products and native mobile apps — I build software that solves real problems.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {whatIBuild.map((item) => (
              <motion.div
                key={item.title}
                variants={staggerItem}
                className="group rounded-2xl border border-slate-800/50 bg-slate-900/30 p-6 transition-all duration-300 hover:border-slate-700 hover:bg-slate-900/60"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition-colors group-hover:bg-blue-500/15">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span key={tag} className="rounded-md bg-slate-800/80 px-2 py-0.5 text-[11px] font-medium text-slate-500">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── Skills Matrix ────────────────────────────────────────────── */}
      <section id="skills" className="relative border-y border-slate-800/50 bg-slate-900/20 py-24 lg:py-32" aria-labelledby="skills-heading">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div {...fadeUp} className="mb-16 max-w-2xl">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-700/50 bg-slate-800/50 px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider text-slate-300">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Skills
            </span>
            <h2 id="skills-heading" className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Technical depth.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Technologies I use to build production systems, experiments, and everything in between.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {skillGroups.map((group) => (
              <motion.div
                key={group.category}
                variants={staggerItem}
                className="rounded-2xl border border-slate-800/50 bg-slate-900/30 p-6"
              >
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">{group.category}</h3>
                <p className="mt-1 text-sm text-slate-400">{group.description}</p>
                <div className="mt-4 space-y-2">
                  {group.skills.map((skill) => (
                    <div key={skill.name} className="flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-300">{skill.name}</span>
                      {skill.level && (
                        <span className={`text-[10px] font-medium uppercase tracking-wider ${
                          skill.level === 'advanced' ? 'text-blue-400' :
                          skill.level === 'intermediate' ? 'text-slate-500' :
                          'text-slate-600'
                        }`}>
                          {skill.level}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── Featured Work ────────────────────────────────────────────── */}
      <section id="projects" className="relative py-24 lg:py-32" aria-labelledby="projects-heading">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div {...fadeUp} className="mb-12">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-700/50 bg-slate-800/50 px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider text-slate-300">
                  <Rocket className="h-3.5 w-3.5" aria-hidden="true" />
                  Selected Work
                </span>
                <h2 id="projects-heading" className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  Things I&apos;ve built.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-400">
                  Things I&apos;ve built, experimented with, and learned from.
                </p>
              </div>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors shrink-0"
              >
                View all projects
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          {/* Filter */}
          <motion.div {...fadeUp} className="mb-10 flex flex-wrap gap-2">
            {projectCategories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => { setActiveFilter(cat.value); setSearchQuery(''); }}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                  activeFilter === cat.value
                    ? 'bg-blue-600 text-white'
                    : 'border border-slate-700/50 bg-slate-900/30 text-slate-400 hover:border-slate-600 hover:text-white'
                }`}
                aria-pressed={activeFilter === cat.value}
              >
                {cat.label}
              </button>
            ))}
            <div className="relative hidden sm:block sm:ml-auto">
              <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" aria-hidden="true" />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-48 rounded-full border border-slate-700/50 bg-slate-900/30 py-1.5 pl-9 pr-3 text-xs text-slate-300 placeholder:text-slate-600 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500/30"
                aria-label="Search projects"
              />
            </div>
          </motion.div>

          {/* Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredProjects.map((project) => (
              <motion.div key={project.id} variants={staggerItem}>
                <ProjectCard
                  title={project.title}
                  slug={project.id}
                  description={project.description}
                  technologies={project.techStack}
                  liveUrl={project.liveUrl}
                  sourceUrl={project.sourceUrl}
                  icon={project.icon}
                  logoUrl={project.logoUrl}
                  isLiveProduct={project.isLiveProduct}
                  isPlanned={project.isPlanned}
                  clientBadge={project.clientBadge}
                  headlineMetric={project.headlineMetric}
                  actionText={project.actionText}
                />
              </motion.div>
            ))}
          </motion.div>

          {filteredProjects.length === 0 && (
            <div className="py-16 text-center text-slate-500">
              <p className="text-base">No projects found matching your search.</p>
              <button
                onClick={() => { setActiveFilter('all'); setSearchQuery(''); }}
                className="mt-3 text-sm font-medium text-blue-400 hover:text-blue-300"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ─── AI Engineering Lab ───────────────────────────────────────── */}
      <section id="ai-lab" className="relative border-y border-slate-800/50 bg-slate-900/20 py-24 lg:py-32" aria-labelledby="ai-lab-heading">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div {...fadeUp} className="mb-16 max-w-2xl">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/10 px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider text-purple-400">
              <BrainCircuit className="h-3.5 w-3.5" aria-hidden="true" />
              AI Engineering Lab
            </span>
            <h2 id="ai-lab-heading" className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Exploring the frontier.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Actively exploring and building with modern AI technologies. Click to learn more.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
          >
            {aiLabAreas.map((area) => (
              <motion.div
                key={area.title}
                variants={staggerItem}
                className="group cursor-pointer rounded-2xl border border-slate-800/50 bg-slate-900/30 p-5 transition-all duration-300 hover:border-purple-500/20 hover:bg-slate-900/60"
                onClick={() => setExpandedLab(expandedLab === area.title ? null : area.title)}
                role="button"
                tabIndex={0}
                aria-expanded={expandedLab === area.title}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setExpandedLab(expandedLab === area.title ? null : area.title); } }}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-white">{area.title}</h3>
                  <ChevronRight
                    className={`h-4 w-4 text-slate-600 transition-transform duration-200 ${expandedLab === area.title ? 'rotate-90' : ''}`}
                    aria-hidden="true"
                  />
                </div>
                <AnimatePresence initial={false}>
                  {expandedLab === area.title && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="mt-3 overflow-hidden"
                    >
                      <p className="text-sm leading-relaxed text-slate-400">{area.description}</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {area.technologies.map((tech) => (
                          <span key={tech} className="rounded-md bg-slate-800/80 px-2 py-0.5 text-[11px] font-medium text-slate-500">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── Building in Public ───────────────────────────────────────── */}
      <section className="relative py-24 lg:py-32" aria-labelledby="building-heading">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div {...fadeUp} className="mb-16 max-w-2xl">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-700/50 bg-slate-800/50 px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider text-slate-300">
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Building in Public
            </span>
            <h2 id="building-heading" className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Every project teaches something new.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Every project is an experiment. Every experiment teaches something. Every lesson improves the next build.
            </p>
          </motion.div>

          {/* Learning Journey Flow */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {learningJourney.map((step, index) => (
              <motion.div
                key={step.phase}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="flex items-center gap-3"
              >
                <div className="rounded-xl border border-slate-800/50 bg-slate-900/30 px-5 py-3 text-center transition-all hover:border-blue-500/20">
                  <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">{step.phase}</span>
                  <p className="mt-1 max-w-[140px] text-[11px] leading-snug text-slate-500">{step.description}</p>
                </div>
                {index < learningJourney.length - 1 && (
                  <ArrowRight className="hidden h-4 w-4 text-slate-700 sm:block" aria-hidden="true" />
                )}
              </motion.div>
            ))}
          </div>

          {/* Currently Building */}
          <motion.div {...fadeUp} className="mt-16">
            <h3 className="mb-6 text-xs font-semibold uppercase tracking-wider text-slate-500">Currently Building</h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { label: 'Applied AI', desc: 'AI-powered applications and automation' },
                { label: 'RAG Systems', desc: 'Retrieval-augmented generation architectures' },
                { label: 'AI Agents', desc: 'Autonomous AI systems with tool use' },
                { label: 'Android Apps', desc: 'Modern mobile experiences with Kotlin' },
                { label: 'Full-Stack Products', desc: 'End-to-end product development' },
                { label: 'Developer Tooling', desc: 'Tools that improve workflows' },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-3 rounded-xl border border-slate-800/50 bg-slate-900/20 p-4">
                  <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green-500" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-white">{item.label}</p>
                    <p className="mt-0.5 text-xs text-slate-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── GitHub CTA ───────────────────────────────────────────────── */}
      <section className="relative border-y border-slate-800/50 bg-slate-900/20 py-20" aria-labelledby="github-heading">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <motion.div {...fadeUp}>
            <Github className="mx-auto h-10 w-10 text-slate-600" aria-hidden="true" />
            <h2 id="github-heading" className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Code. Build. Repeat.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-slate-400">
              {github.blurb}
            </p>
            <motion.a
              href={github.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-slate-700/50 bg-slate-900/50 px-6 py-3 text-sm font-semibold text-white transition-all hover:border-slate-600 hover:bg-slate-800"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              Visit GitHub
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* ─── Resume CTA ───────────────────────────────────────────────── */}
      <section className="relative py-20" aria-labelledby="resume-heading">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <motion.div {...fadeUp}>
            <h2 id="resume-heading" className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Want the full story?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-slate-400">
              Download my resume for the complete overview of experience, education, and certifications.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <a
                href="/Resume Surag M S.pdf"
                download
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20"
              >
                Download Resume
              </a>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full border border-slate-700/50 px-6 py-3 text-sm font-semibold text-slate-300 transition-all hover:border-slate-600 hover:text-white"
              >
                View About
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── Final Contact CTA ────────────────────────────────────────── */}
      <section className="relative border-t border-slate-800/50 py-24 lg:py-32" aria-labelledby="contact-heading">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <motion.div {...fadeUp}>
            <h2 id="contact-heading" className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Let&apos;s build something{' '}
              <span className="text-gradient">intelligent.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-400">
              Have an idea, project, or opportunity? I&apos;d be happy to connect.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-emerald-500 hover:shadow-lg hover:shadow-emerald-500/20"
              >
                <WhatsAppIcon size={16} aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-700/50 bg-slate-900/60 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-slate-600 hover:bg-slate-800"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call: +91 9400974150
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-700/50 bg-slate-900/60 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-slate-600 hover:bg-slate-800"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email Me
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-700/50 px-6 py-3.5 text-sm font-semibold text-slate-300 transition-all hover:border-slate-600 hover:text-white"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-700/50 px-6 py-3.5 text-sm font-semibold text-slate-300 transition-all hover:border-slate-600 hover:text-white"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
